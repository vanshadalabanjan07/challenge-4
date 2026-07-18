/**
 * ArenaFlow 2026 - Fan Concierge Hub Logic
 * Manages multilingual chat concierge, seating wayfinder path-renderer,
 * concessions optimizer lists, and the gamified sustainability recycling scanner.
 */

let activeLanguage = 'en';

function initFanConcierge() {
  const stadium = DATA_STORE.stadiums[DATA_STORE.activeStadium];

  // Initialize Sub-components
  initFanChat();
  initWayfinder(stadium);
  renderConcessions(stadium);
  initSustainabilityUploader();
}

/**
 * Multilingual Chat Concierge
 */
function initFanChat() {
  const chatInput = document.getElementById('fanChatInput');
  const sendBtn = document.getElementById('fanChatSendBtn');
  const chatMessages = document.getElementById('fanChatMessages');
  const langSelect = document.getElementById('fanLangSelect');
  const voiceBtn = document.getElementById('fanVoiceBtn');
  const voiceWave = document.getElementById('voiceWaveContainer');

  // Load language preference
  activeLanguage = langSelect.value;

  // Render initial welcome message
  chatMessages.innerHTML = '';
  appendFanMessage('ai', DATA_STORE.fanResponses[activeLanguage].welcome);

  // Language selector changed
  langSelect.onchange = () => {
    activeLanguage = langSelect.value;
    chatMessages.innerHTML = '';
    appendFanMessage('ai', DATA_STORE.fanResponses[activeLanguage].welcome);
  };

  // Click quick suggestion chips
  const chips = document.querySelectorAll('.fan-chat-quickchips .fan-chip');
  chips.forEach(chip => {
    chip.onclick = () => {
      chatInput.value = chip.getAttribute('data-prompt');
      handleFanSend();
    };
  });

  // Handle Send Button
  function handleFanSend() {
    const text = chatInput.value.trim();
    if (!text) return;

    appendFanMessage('user', text);
    chatInput.value = '';

    // Show simulated typing indicator
    const typingId = appendFanTyping();
    
    setTimeout(() => {
      typingId.remove();
      const response = generateFanAIResponse(text, activeLanguage);
      appendFanMessage('ai', response);
    }, 1000);
  }

  // Remove existing listeners
  const newSendBtn = sendBtn.cloneNode(true);
  sendBtn.parentNode.replaceChild(newSendBtn, sendBtn);
  newSendBtn.addEventListener('click', handleFanSend);

  chatInput.onkeydown = (e) => {
    if (e.key === 'Enter') handleFanSend();
  };

  // Voice recognition simulation
  const newVoiceBtn = voiceBtn.cloneNode(true);
  voiceBtn.parentNode.replaceChild(newVoiceBtn, voiceBtn);
  
  newVoiceBtn.onclick = () => {
    newVoiceBtn.classList.toggle('active');
    voiceWave.classList.toggle('hidden');

    if (newVoiceBtn.classList.contains('active')) {
      setTimeout(() => {
        newVoiceBtn.classList.remove('active');
        voiceWave.classList.add('hidden');
        
        // Input speech text based on language
        const speechPrompts = {
          en: "Find step-free accessibility route to Section 112",
          es: "Encontrar ruta accesible para silla de ruedas a la Sección 112",
          fr: "Itinéraire accessible en fauteuil roulant vers la section 112",
          de: "Rollstuhlweg zu Sektor 112 finden",
          ar: "مسار الكراسي المتحركة إلى القسم 112",
          ja: "セクション112への車いすルートを検索"
        };
        chatInput.value = speechPrompts[activeLanguage] || speechPrompts.en;
        handleFanSend();
      }, 3000);
    }
  };
}

function appendFanMessage(sender, text) {
  const container = document.getElementById('fanChatMessages');
  const msg = document.createElement('div');
  msg.className = `message ${sender}`;
  
  const senderName = sender === 'ai' ? 'FIFA AI Assist' : 'You';
  const senderIcon = sender === 'ai' ? 'sparkles' : 'user';

  msg.innerHTML = `
    <div class="message-sender">
      <i data-lucide="${senderIcon}" class="chat-ai-icon"></i>
      <span>${senderName}</span>
    </div>
    <div class="message-text">${text}</div>
    <div class="message-time">Just now</div>
  `;
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;
  lucide.createIcons();
}

function appendFanTyping() {
  const container = document.getElementById('fanChatMessages');
  const msg = document.createElement('div');
  msg.className = 'message ai typing-indicator-wrapper';
  msg.innerHTML = `
    <div class="message-sender">
      <i data-lucide="sparkles" class="chat-ai-icon"></i>
      <span>AI is translating/typing...</span>
    </div>
    <div class="message-text">...</div>
  `;
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;
  lucide.createIcons();
  return msg;
}

/**
 * 2.5D Wayfinder Canvas
 */
function initWayfinder(stadium) {
  const canvas = document.getElementById('wayfinderCanvas');
  const ctx = canvas.getContext('2d');
  const startSelect = document.getElementById('startPointSelect');
  const endSelect = document.getElementById('endSectionSelect');
  const chkAccessibility = document.getElementById('chkAccessibility');
  const stepsList = document.getElementById('routeSteps');

  // Coordinates mapping on wayfinder screen (fixed 500x220 canvas space)
  canvas.width = canvas.parentElement.clientWidth;
  canvas.height = 220;

  const positions = {
    // Entries
    entryA: { name: 'Gate A', x: canvas.width / 2, y: 30, color: '#ff1744' },
    entryB: { name: 'Gate B', x: canvas.width - 60, y: 110, color: '#ffd600' },
    entryC: { name: 'Gate C', x: canvas.width / 2 + 100, y: 190, color: '#00e676' },
    entryD: { name: 'Gate D', x: 60, y: 110, color: '#2979ff' },
    // Sections
    sec101: { name: 'Sec 101', x: canvas.width / 2 - 20, y: 100 },
    sec112: { name: 'Sec 112 (ADA)', x: canvas.width / 2 - 80, y: 120 },
    sec220: { name: 'Sec 220', x: canvas.width / 2 + 60, y: 80 },
    sec305: { name: 'Sec 305', x: canvas.width / 2 + 80, y: 150 }
  };

  let animationOffset = 0;

  function drawRoute() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw simplified stadium oval outlines on wayfinder canvas
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 2;
    ctx.strokeRect(40, 20, canvas.width - 80, 180); // Border boundary

    // Draw field (central reference)
    ctx.fillStyle = 'rgba(0, 230, 118, 0.02)';
    ctx.fillRect(canvas.width / 2 - 50, 90, 100, 40);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.strokeRect(canvas.width / 2 - 50, 90, 100, 40);

    const startKey = startSelect.value;
    const endKey = endSelect.value;
    const startNode = positions[startKey];
    const endNode = positions[endKey];
    const isADA = chkAccessibility.checked;

    // Draw lines between nodes
    ctx.lineWidth = 4;
    ctx.strokeStyle = isADA ? '#2979ff' : '#00e676';
    ctx.lineCap = 'round';
    
    // Animated dotted/dashed line representing route movement
    ctx.setLineDash([8, 6]);
    ctx.lineDashOffset = -animationOffset;
    
    // Reroute path geometry based on accessibility
    ctx.beginPath();
    ctx.moveTo(startNode.x, startNode.y);
    
    if (isADA) {
      // Direct routing through elevators or ramps
      const pivotX = startNode.x < endNode.x ? startNode.x + 30 : startNode.x - 30;
      ctx.lineTo(pivotX, endNode.y);
    } else {
      // Normal routing via stairs
      ctx.lineTo(canvas.width / 2, startNode.y);
      ctx.lineTo(canvas.width / 2, endNode.y);
    }
    
    ctx.lineTo(endNode.x, endNode.y);
    ctx.stroke();
    
    // Restore dashed defaults
    ctx.setLineDash([]);

    // Draw Entry node
    ctx.fillStyle = startNode.color;
    ctx.beginPath();
    ctx.arc(startNode.x, startNode.y, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Draw End node
    ctx.fillStyle = isADA ? '#2979ff' : '#ffd600';
    ctx.beginPath();
    ctx.arc(endNode.x, endNode.y, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Label Nodes
    ctx.fillStyle = '#ffffff';
    ctx.font = '10px Outfit';
    ctx.textAlign = 'center';
    ctx.fillText(startNode.name, startNode.x, startNode.y - 14);
    ctx.fillText(endNode.name, endNode.x, endNode.y + 16);

    animationOffset = (animationOffset + 0.3) % 14;
  }

  // Update directions list
  function updateStepsText() {
    const startKey = startSelect.value;
    const endKey = endSelect.value;
    const isADA = chkAccessibility.checked;
    
    const route = stadium.routes[startKey] && stadium.routes[startKey][endKey];
    stepsList.innerHTML = '';

    if (route) {
      route.forEach((step, idx) => {
        // Accessibility specific prefix modification
        let displayStep = step;
        if (isADA) {
          displayStep = displayStep.replace("Stairs", "Elevator Corridor").replace("escalator", "ADA lift");
        }

        const li = document.createElement('div');
        li.className = 'step-item';
        
        let iconName = 'navigation';
        if (displayStep.toLowerCase().includes('elevator') || displayStep.toLowerCase().includes('ada')) iconName = 'accessibility';
        if (displayStep.toLowerCase().includes('escalator')) iconName = 'chevrons-up';

        li.innerHTML = `
          <i data-lucide="${iconName}" class="text-blue"></i>
          <span>${idx + 1}. ${displayStep}</span>
        `;
        stepsList.appendChild(li);
      });
      lucide.createIcons();
    }
  }

  startSelect.onchange = () => { drawRoute(); updateStepsText(); };
  endSelect.onchange = () => { drawRoute(); updateStepsText(); };
  chkAccessibility.onchange = () => { drawRoute(); updateStepsText(); };

  // Setup loop animation
  setInterval(drawRoute, 40);
  updateStepsText();
}

/**
 * Smart Concessions wait list renderer
 */
function renderConcessions(stadium) {
  const container = document.getElementById('concessionsList');
  container.innerHTML = '';

  stadium.concessions.forEach(item => {
    const el = document.createElement('div');
    el.className = 'concession-item';

    let waitClass = 'time-low';
    if (item.waitTime >= 10) waitClass = 'time-medium';
    if (item.waitTime >= 20) waitClass = 'time-high';

    el.innerHTML = `
      <div class="concession-info">
        <span class="concession-name">${item.name}</span>
        <span class="concession-meta">${item.type} • Dist: <strong>${item.distance}</strong></span>
        <span class="concession-meta text-gold">★ ${item.rating} • Popular: <em>${item.popular}</em></span>
      </div>
      <div class="concession-status">
        <span class="wait-time ${waitClass}">${item.waitTime}m</span>
        <span class="concession-meta">Wait Time</span>
      </div>
    `;
    container.appendChild(el);
  });
}

/**
 * Sustainability Eco-Challenge Photo Uploader Simulation
 */
function initSustainabilityUploader() {
  const dropZone = document.getElementById('sustainabilityDropZone');
  const fileInput = document.getElementById('ecoFileInput');
  const scanner = document.getElementById('ecoScanner');
  const successAlert = document.getElementById('ecoSuccessAlert');
  const pointsVal = document.getElementById('ecoPointsVal');

  dropZone.onclick = () => fileInput.click();

  fileInput.onchange = () => {
    if (fileInput.files.length > 0) {
      handleUpload();
    }
  };

  // Drag and drop event listeners
  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.style.borderColor = "var(--primary)";
    dropZone.style.background = "rgba(0, 230, 118, 0.05)";
  });

  dropZone.addEventListener('dragleave', () => {
    dropZone.style.borderColor = "rgba(0, 230, 118, 0.3)";
    dropZone.style.background = "rgba(0, 230, 118, 0.02)";
  });

  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    if (e.dataTransfer.files.length > 0) {
      fileInput.files = e.dataTransfer.files;
      handleUpload();
    }
  });

  function handleUpload() {
    dropZone.classList.add('hidden');
    scanner.classList.remove('hidden');

    simulateEcoScan((result) => {
      scanner.classList.add('hidden');
      if (result.success) {
        successAlert.classList.remove('hidden');
        
        // Award points
        DATA_STORE.ecoPoints += result.pointsEarned;
        pointsVal.textContent = DATA_STORE.ecoPoints;

        // Reset state after 5 seconds to allow another scan
        setTimeout(() => {
          successAlert.classList.add('hidden');
          dropZone.classList.remove('hidden');
          dropZone.style.borderColor = "rgba(0, 230, 118, 0.3)";
          dropZone.style.background = "rgba(0, 230, 118, 0.02)";
        }, 5000);
      }
    });
  }
}
