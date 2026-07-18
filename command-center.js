/**
 * ArenaFlow 2026 - Stadium Command Center Logic
 * Manages the interactive operational map, incident dispatch console,
 * Chart.js analytics, and operations AI assistant.
 */

let waitTimeChart = null;
let animationFrameId = null;
let particles = [];
let activeMapLayer = 'density'; // 'density', 'incidents', 'volunteers'

function initCommandCenter() {
  const stadium = DATA_STORE.stadiums[DATA_STORE.activeStadium];
  
  // Render components
  renderIncidentTable();
  initAnalyticsChart(stadium);
  initMapCanvas(stadium);
  setupOpsChat();
  setupIncidentModal();
}

/**
 * Render incidents inside table
 */
function renderIncidentTable() {
  const tbody = document.getElementById('incidentTableBody');
  tbody.innerHTML = '';

  DATA_STORE.incidents.forEach(incident => {
    const tr = document.createElement('tr');
    
    // Severity Class
    const sevClass = `severity-${incident.severity.toLowerCase()}`;
    
    // Status Badge
    let statusBadge = '';
    if (incident.status === 'Active') {
      statusBadge = `<span class="badge badge-danger pulse">${incident.status}</span>`;
    } else if (incident.status === 'Acknowledged') {
      statusBadge = `<span class="badge badge-warning">${incident.status}</span>`;
    } else {
      statusBadge = `<span class="badge badge-online">${incident.status}</span>`;
    }

    // Action button
    let actionBtn = '';
    if (incident.status === 'Active') {
      actionBtn = `<button class="btn btn-sm btn-accent" onclick="dispatchIncident('${incident.id}')">AI Dispatch</button>`;
    } else if (incident.status === 'Acknowledged') {
      actionBtn = `<button class="btn btn-sm btn-primary" onclick="resolveIncident('${incident.id}')">Resolve</button>`;
    } else {
      actionBtn = `<span class="text-green font-bold"><i data-lucide="check"></i> Fixed</span>`;
    }

    tr.innerHTML = `
      <td class="font-bold">${incident.id}</td>
      <td>${incident.type}</td>
      <td>${incident.location}</td>
      <td><span class="severity-pill ${sevClass}">${incident.severity}</span></td>
      <td>${incident.timeElapsed}</td>
      <td><div class="dispatch-advice">${incident.suggestedDispatch}</div></td>
      <td>${statusBadge}</td>
      <td>${actionBtn}</td>
    `;
    tbody.appendChild(tr);
  });
  
  // Rerender lucide icons inside dynamically added rows
  lucide.createIcons();
}

// Global scope functions for incident actions
window.dispatchIncident = function(id) {
  const incident = DATA_STORE.incidents.find(i => i.id === id);
  if (incident) {
    incident.status = 'Acknowledged';
    incident.timeElapsed = '0m (Dispatched)';
    addOpsChatMessage("Gemini Dispatcher", `Acknowledged incident **${id}**. Dispatched emergency support team to **${incident.location}**. Expected response time: 2.5 minutes.`, true);
    renderIncidentTable();
  }
};

window.resolveIncident = function(id) {
  const incident = DATA_STORE.incidents.find(i => i.id === id);
  if (incident) {
    incident.status = 'Resolved';
    addOpsChatMessage("Gemini Dispatcher", `Incident **${id}** has been confirmed RESOLVED at **${incident.location}**. Standby units returned to post.`, true);
    renderIncidentTable();
  }
};

/**
 * Setup Operational Advisor Chat
 */
function setupOpsChat() {
  const input = document.getElementById('opsChatInput');
  const btn = document.getElementById('opsChatSendBtn');
  const messages = document.getElementById('opsChatMessages');
  const suggestions = document.querySelectorAll('.chat-quick-suggestions .chip-btn');

  // Remove existing listener to avoid duplicates
  const newBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(newBtn, btn);

  function handleSend() {
    const text = input.value.trim();
    if (!text) return;
    
    // Append user message
    appendChatMessage('user', 'Lead Supervisor', text);
    input.value = '';

    // Simulate AI response
    appendTypingIndicator();

    setTimeout(() => {
      removeTypingIndicator();
      const response = generateOpsAIResponse(text, {
        onGateStatusChange: (gateId, status, waitTime) => {
          const stadium = DATA_STORE.stadiums[DATA_STORE.activeStadium];
          const gate = stadium.gates.find(g => g.id === gateId);
          if (gate) {
            gate.status = status;
            gate.waitTime = waitTime;
            // update charts and fields
            initAnalyticsChart(stadium);
            // Update gate summary in sidebar
            const gateSummary = document.getElementById('gateSummary');
            gateSummary.textContent = `1 Closed / 1 Alert`;
            gateSummary.className = "stat-val text-red";
            document.getElementById('tickerContent').textContent = `ALERT: ${gate.name} has been closed by Command AI. Directing fans to nearby gates.`;
          }
        },
        onVolunteersReallocate: () => {
          // Re-allocate coordinate points for animation
          DATA_STORE.volunteers[0].x = 650; // Sophia closer to Gate B
          DATA_STORE.volunteers[4].x = 670; // Yuki closer to Gate B
          DATA_STORE.volunteers[0].location = "Gate B (Reallocated)";
          DATA_STORE.volunteers[4].location = "Gate B (Reallocated)";
        }
      });
      appendChatMessage('ai', 'Gemini Core', response);
    }, 1200);
  }

  newBtn.addEventListener('click', handleSend);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSend();
  });

  suggestions.forEach(chip => {
    chip.onclick = () => {
      input.value = chip.getAttribute('data-query');
      handleSend();
    };
  });
}

function appendChatMessage(sender, name, text) {
  const container = document.getElementById('opsChatMessages');
  const msg = document.createElement('div');
  msg.className = `message ${sender}`;
  
  const senderHtml = sender === 'ai' 
    ? `<i data-lucide="sparkles" class="chat-ai-icon"></i>` 
    : `<i data-lucide="user" class="chat-ai-icon"></i>`;

  // Parse custom markdown to HTML links or bold
  const formattedText = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/### (.*?)\n/g, '<h4>$1</h4>')
    .replace(/\* (.*?)\n/g, '• $1<br/>')
    .replace(/`(.*?)`/g, '<code class="chat-code">$1</code>');

  msg.innerHTML = `
    <div class="message-sender">
      ${senderHtml}
      <span>${name}</span>
    </div>
    <div class="message-text">${formattedText}</div>
    <div class="message-time">Just now</div>
  `;
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;
  lucide.createIcons();
}

function addOpsChatMessage(senderName, msgText, isSystem) {
  appendChatMessage(isSystem ? 'ai' : 'user', senderName, msgText);
}

function appendTypingIndicator() {
  const container = document.getElementById('opsChatMessages');
  const indicator = document.createElement('div');
  indicator.id = 'opsTypingIndicator';
  indicator.className = 'message ai typing';
  indicator.innerHTML = `
    <div class="message-sender">
      <i data-lucide="sparkles" class="chat-ai-icon"></i>
      <span>Gemini reasoning...</span>
    </div>
    <div class="message-text">Analyzing live crowd feeds & weather grids...</div>
  `;
  container.appendChild(indicator);
  container.scrollTop = container.scrollHeight;
  lucide.createIcons();
}

function removeTypingIndicator() {
  const indicator = document.getElementById('opsTypingIndicator');
  if (indicator) indicator.remove();
}

/**
 * Setup Incident Reporting Modal
 */
function setupIncidentModal() {
  const modal = document.getElementById('incidentModal');
  const btnReport = document.getElementById('btnReportIncident');
  const btnClose = document.getElementById('btnCloseIncidentModal');
  const btnCancel = document.getElementById('btnCancelIncidentModal');
  const form = document.getElementById('incidentForm');

  btnReport.onclick = () => modal.classList.add('open');
  btnClose.onclick = () => modal.classList.remove('open');
  btnCancel.onclick = () => modal.classList.remove('open');
  
  form.onsubmit = (e) => {
    e.preventDefault();
    const type = document.getElementById('modalIncidentType').value;
    const location = document.getElementById('modalIncidentLocation').value;
    const severity = document.getElementById('modalIncidentSeverity').value;
    const desc = document.getElementById('modalIncidentDesc').value;

    const newId = `INC-${Math.floor(1000 + Math.random() * 9000)}`;
    const newIncident = {
      id: newId,
      type,
      location,
      severity,
      timeElapsed: '1m',
      description: desc || 'Logged by operator.',
      suggestedDispatch: `Dispatch response unit immediately to ${location}. Verify with nearest volunteer.`,
      status: 'Active'
    };

    DATA_STORE.incidents.unshift(newIncident);
    
    // Spawn pin on canvas map (randomized location for simulation)
    const activeStadium = DATA_STORE.stadiums[DATA_STORE.activeStadium];
    activeStadium.gates.push({
      id: newId,
      name: `${type} Alert`,
      waitTime: 0,
      status: 'Incident',
      x: 150 + Math.random() * 500,
      y: 100 + Math.random() * 280
    });

    renderIncidentTable();
    modal.classList.remove('open');
    form.reset();

    addOpsChatMessage("Gemini Core", `### ⚠️ New Incident Logged: ${newId}
Incident type: **${type}** reported at **${location}**. 
Severity: **${severity}**. Action recommendation created.`, true);
  };
}

/**
 * Chart.js Analytics initialization
 */
function initAnalyticsChart(stadium) {
  const ctx = document.getElementById('gatesWaitTimeChart').getContext('2d');
  
  const labels = stadium.gates.map(g => g.name.split(' (')[0]);
  const data = stadium.gates.map(g => g.waitTime);
  const colors = stadium.gates.map(g => {
    if (g.status === 'Closed') return '#ff1744';
    if (g.status === 'Congested') return '#ffd600';
    return '#00e676';
  });

  if (waitTimeChart) {
    waitTimeChart.destroy();
  }

  waitTimeChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Wait Time (Minutes)',
        data: data,
        backgroundColor: colors,
        borderColor: colors.map(c => c + 'AA'),
        borderWidth: 1,
        borderRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          ticks: { color: '#8a99ad', font: { family: 'Outfit' } }
        },
        x: {
          grid: { display: false },
          ticks: { color: '#8a99ad', font: { family: 'Outfit' } }
        }
      }
    }
  });
}

/**
 * Interactive Live Map Canvas rendering
 */
function initMapCanvas(stadium) {
  const canvas = document.getElementById('stadiumCanvas');
  const ctx = canvas.getContext('2d');
  
  // Set internal resolution
  canvas.width = canvas.parentElement.clientWidth;
  canvas.height = canvas.parentElement.clientHeight;

  // Initialize animated flow particles if empty
  if (particles.length === 0) {
    for (let i = 0; i < 200; i++) {
      particles.push(createParticle(canvas));
    }
  }

  // Setup layer toggles
  const layerButtons = document.querySelectorAll('.map-controls .map-btn');
  layerButtons.forEach(btn => {
    btn.onclick = (e) => {
      layerButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeMapLayer = btn.getAttribute('data-map-layer');
    };
  });

  // Reset simulation button
  document.getElementById('btnResetSimulation').onclick = () => {
    particles = [];
    for (let i = 0; i < 200; i++) {
      particles.push(createParticle(canvas));
    }
    // Restore Gate B wait time
    const gateB = stadium.gates.find(g => g.id === 'gateB');
    if (gateB) {
      gateB.status = 'Congested';
      gateB.waitTime = 25;
    }
    initAnalyticsChart(stadium);
    addOpsChatMessage("System", "Stadium crowd simulation particles reset.", true);
  };

  // Click on map interactions
  canvas.onclick = (e) => {
    const rect = canvas.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const clickY = ((e.clientY - rect.top) / rect.height) * canvas.height;

    // Check if clicked close to a gate
    stadium.gates.forEach(gate => {
      const dist = Math.hypot(gate.x - clickX, gate.y - clickY);
      if (dist < 22) {
        addOpsChatMessage("Gemini Telemetry", `### Telemetry Node: ${gate.name}
- Wait time: **${gate.waitTime}m**
- Status rating: **${gate.status}**
- Suggested optimization: Ask AI: *"simulate gate closure"* to redirect flow.`, true);
      }
    });
  };

  // Start animation loop
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw Stadium base blueprint
    drawStadiumBlueprint(ctx, canvas);
    
    // Draw particles (crowd flow) if active layer is 'density' or general
    if (activeMapLayer === 'density') {
      updateAndDrawParticles(ctx, canvas, stadium);
    }
    
    // Draw Gates & Incident pins
    drawGatesAndIncidents(ctx, stadium);

    // Draw Volunteer indicators
    if (activeMapLayer === 'volunteers') {
      drawVolunteers(ctx);
    }

    animationFrameId = requestAnimationFrame(draw);
  }
  
  draw();
}

function createParticle(canvas) {
  // Spawn particles circling around stadium concourse
  const angle = Math.random() * Math.PI * 2;
  const radiusX = 220 + Math.random() * 80;
  const radiusY = 130 + Math.random() * 50;
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;

  return {
    angle: angle,
    speed: 0.002 + Math.random() * 0.004,
    radiusX: radiusX,
    radiusY: radiusY,
    size: 1.5 + Math.random() * 2,
    color: '#00e676',
    centerX: centerX,
    centerY: centerY
  };
}

function drawStadiumBlueprint(ctx, canvas) {
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  
  // Outer stadium walls
  ctx.strokeStyle = 'rgba(41, 121, 255, 0.15)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(cx, cy, 300, 180, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Concourse rings
  ctx.strokeStyle = 'rgba(41, 121, 255, 0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(cx, cy, 250, 150, 0, 0, Math.PI * 2);
  ctx.stroke();
  
  ctx.beginPath();
  ctx.ellipse(cx, cy, 180, 100, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Central pitch (Field)
  ctx.fillStyle = 'rgba(0, 230, 118, 0.04)';
  ctx.strokeStyle = 'rgba(0, 230, 118, 0.2)';
  ctx.lineWidth = 2;
  ctx.fillRect(cx - 70, cy - 40, 140, 80);
  ctx.strokeRect(cx - 70, cy - 40, 140, 80);

  // Pitch centerline
  ctx.beginPath();
  ctx.moveTo(cx, cy - 40);
  ctx.lineTo(cx, cy + 40);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, 20, 0, Math.PI * 2);
  ctx.stroke();
}

function updateAndDrawParticles(ctx, canvas, stadium) {
  particles.forEach(p => {
    p.angle += p.speed;
    
    // Coordinate position
    const x = p.centerX + Math.cos(p.angle) * p.radiusX;
    const y = p.centerY + Math.sin(p.angle) * p.radiusY;

    // Check distance to Gate B (which is congested)
    // Gate B coords: (680, 220). Let's cluster particles near it if Gate B is congested
    const gateB = stadium.gates.find(g => g.id === 'gateB');
    let color = '#00e676';
    
    if (gateB && gateB.status !== 'Optimal') {
      const distToGateB = Math.hypot(x - gateB.x, y - gateB.y);
      if (distToGateB < 80) {
        // Slow down and color orange/red
        p.speed = 0.0005; 
        color = gateB.status === 'Closed' ? '#ff1744' : '#ffd600';
      } else {
        p.speed = 0.002 + Math.random() * 0.002;
        color = '#00e676';
      }
    }

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, p.size, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawGatesAndIncidents(ctx, stadium) {
  stadium.gates.forEach(gate => {
    let pinColor = '#2979ff'; // Blue for normal gates
    if (gate.status === 'Congested') pinColor = '#ffd600';
    if (gate.status === 'Closed') pinColor = '#ff1744';
    if (gate.status === 'Incident') pinColor = '#ff1744';

    // Outer glow ring
    ctx.fillStyle = pinColor + '22';
    ctx.beginPath();
    ctx.arc(gate.x, gate.y, 16, 0, Math.PI * 2);
    ctx.fill();

    // Center pin
    ctx.fillStyle = pinColor;
    ctx.beginPath();
    ctx.arc(gate.x, gate.y, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Text Label
    ctx.fillStyle = '#f5f6fa';
    ctx.font = 'bold 10px Outfit';
    ctx.textAlign = 'center';
    
    // Label offset depends on position
    const labelY = gate.y < 200 ? gate.y - 12 : gate.y + 18;
    ctx.fillText(gate.name.split(' (')[0], gate.x, labelY);
  });

  // Render Incident Indicators directly from incidents store
  DATA_STORE.incidents.forEach(inc => {
    if (inc.status === 'Active') {
      let x = 320, y = 140; // Section 122 row K
      if (inc.id === 'INC-2041') { x = 680; y = 260; } // Gate B plaza
      if (inc.id === 'INC-2043') { x = 580; y = 380; } // Gate C escalator

      // Pulsing alert ring
      const pulseSize = 14 + Math.sin(Date.now() / 150) * 4;
      ctx.fillStyle = 'rgba(255, 23, 68, 0.15)';
      ctx.beginPath();
      ctx.arc(x, y, pulseSize, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ff1744';
      ctx.beginPath();
      ctx.arc(x, y, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw exclamation mark '!'
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 10px Outfit';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('!', x, y);
    }
  });
}

function drawVolunteers(ctx) {
  DATA_STORE.volunteers.forEach(v => {
    // Outer glow
    ctx.fillStyle = 'rgba(41, 121, 255, 0.15)';
    ctx.beginPath();
    ctx.arc(v.x, v.y, 12, 0, Math.PI * 2);
    ctx.fill();

    // Dot
    ctx.fillStyle = '#2979ff';
    ctx.beginPath();
    ctx.arc(v.x, v.y, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Initials
    ctx.fillStyle = '#8a99ad';
    ctx.font = '9px Outfit';
    ctx.textAlign = 'center';
    ctx.fillText(v.name.split(' ')[0], v.x, v.y - 12);
  });
}
