/**
 * ArenaFlow 2026 - Main Shell Controller
 * Manages view routing, dropdown bindings, and global systems.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  lucide.createIcons();

  // Navigation Routing System
  const navItems = document.querySelectorAll('.nav-menu .nav-item');
  const viewPanels = document.querySelectorAll('.view-panel');
  const viewTitle = document.getElementById('viewTitle');
  const viewSubtitle = document.getElementById('viewSubtitle');

  const views = {
    command: {
      title: "Stadium Command Center",
      subtitle: "Real-time crowd predictions and incident dispatch dashboard."
    },
    fan: {
      title: "Fan Concierge Hub",
      subtitle: "Multilingual AI support, accessibility guidance, and sustainability goals."
    }
  };

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const selectedView = item.getAttribute('data-view');

      // Toggle Active Nav Item
      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');

      // Swap Visible Panels
      viewPanels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.id === `${selectedView}View`) {
          panel.classList.add('active');
        }
      });

      // Update Header Text
      viewTitle.textContent = views[selectedView].title;
      viewSubtitle.textContent = views[selectedView].subtitle;

      // Handle Component Redraws on View Activation
      if (selectedView === 'command') {
        initCommandCenter();
      } else if (selectedView === 'fan') {
        initFanConcierge();
      }
    });
  });

  // Venue Status / Stadium Selector
  const stadiumSelect = document.getElementById('stadiumSelect');
  const matchdayVal = document.getElementById('matchdayVal');
  const weatherVal = document.getElementById('weatherVal');
  const attendanceVal = document.getElementById('attendanceVal');
  const gateSummary = document.getElementById('gateSummary');

  function updateVenueStatus() {
    const activeKey = stadiumSelect.value;
    DATA_STORE.activeStadium = activeKey;
    const stadium = DATA_STORE.stadiums[activeKey];

    matchdayVal.textContent = stadium.matchday;
    weatherVal.textContent = stadium.weather;
    
    // Format Attendance number
    attendanceVal.textContent = stadium.capacity.toLocaleString();

    // Check gate status summary
    const congestedGates = stadium.gates.filter(g => g.status === 'Congested');
    const closedGates = stadium.gates.filter(g => g.status === 'Closed');

    if (closedGates.length > 0) {
      gateSummary.textContent = `${closedGates.length} Gate Closed`;
      gateSummary.className = "stat-val text-red";
    } else if (congestedGates.length > 0) {
      gateSummary.textContent = `${congestedGates.length} Gate Alert`;
      gateSummary.className = "stat-val text-gold";
    } else {
      gateSummary.textContent = "All Open";
      gateSummary.className = "stat-val text-green";
    }

    // Refresh active view to load new data
    const activeNav = document.querySelector('.nav-menu .nav-item.active');
    const currentView = activeNav.getAttribute('data-view');
    if (currentView === 'command') {
      initCommandCenter();
    } else {
      initFanConcierge();
    }

    // Update broadcast ticker
    const tickerContent = document.getElementById('tickerContent');
    if (closedGates.length > 0) {
      tickerContent.textContent = `ALERT: ${closedGates[0].name} has been closed by Command AI. Directing fans to nearby check-ins.`;
      tickerContent.parentElement.style.borderColor = "var(--red)";
      tickerContent.parentElement.style.background = "rgba(255, 23, 68, 0.08)";
    } else if (congestedGates.length > 0) {
      tickerContent.textContent = `WARNING: High crowd congestion at ${congestedGates[0].name}. Expect 25+ min delay.`;
      tickerContent.parentElement.style.borderColor = "var(--secondary)";
      tickerContent.parentElement.style.background = "rgba(255, 214, 0, 0.08)";
    } else {
      tickerContent.textContent = `No active warnings. Gate capacity flow operating within optimal limits (84%).`;
      tickerContent.parentElement.style.borderColor = "rgba(255, 23, 68, 0.15)";
      tickerContent.parentElement.style.background = "rgba(255, 23, 68, 0.05)";
    }
  }

  stadiumSelect.addEventListener('change', updateVenueStatus);

  // Initialize view modules
  updateVenueStatus(); // Initial status trigger
});
