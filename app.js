// ============================================================
// EcoLoop — shared front-end logic
// Demo-only auth: any email/password is accepted and stored
// locally in this browser so the dashboard has "who's signed in".
// ============================================================

const ECOLOOP_SESSION_KEY = 'ecoloop_session';

function getSession(){
  try{
    const raw = localStorage.getItem(ECOLOOP_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  }catch(e){ return null; }
}

function setSession(email){
  localStorage.setItem(ECOLOOP_SESSION_KEY, JSON.stringify({ email, since: Date.now() }));
}

function clearSession(){
  localStorage.removeItem(ECOLOOP_SESSION_KEY);
}

// ---------- login.html ----------
const loginForm = document.getElementById('loginForm');
if (loginForm){
  loginForm.addEventListener('submit', function(e){
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('formMsg');
    if (!email){
      msg.textContent = 'Please enter an email or vehicle ID.';
      return;
    }
    msg.style.color = 'var(--green)';
    msg.textContent = 'Signed in — loading dashboard…';
    setSession(email);
    setTimeout(() => { window.location.href = 'dashboard.html'; }, 500);
  });
}

// ---------- dashboard.html ----------
const isDashboard = !!document.querySelector('.app-shell');
if (isDashboard){
  const session = getSession();
  // Soft guard: if nobody has "signed in" yet, send them to login.
  if (!session){
    window.location.href = 'login.html';
  } else {
    const emailEl = document.getElementById('userEmail');
    const initialEl = document.getElementById('userInitial');
    if (emailEl) emailEl.textContent = session.email;
    if (initialEl) initialEl.textContent = session.email.charAt(0).toUpperCase();
  }

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn){
    logoutBtn.addEventListener('click', function(e){
      e.preventDefault();
      clearSession();
      window.location.href = 'index.html';
    });
  }

  // sync time ticker
  const syncEl = document.getElementById('syncTime');
  let seconds = 0;
  setInterval(() => {
    seconds += 4;
    if (syncEl) syncEl.textContent = seconds < 60 ? `${seconds}s ago` : `${Math.floor(seconds/60)}m ago`;
  }, 4000);

  // gentle live-number wobble for the KPI cards
  function wobble(id, base, spread, decimals, suffixEl){
    const el = document.getElementById(id);
    if (!el) return;
    setInterval(() => {
      const val = (base + (Math.random()-0.5)*spread).toFixed(decimals);
      el.childNodes[0].nodeValue = val;
    }, 3500);
  }
  wobble('kpiCo2', 412, 24, 0);
  wobble('kpiCo', 6.4, 1.2, 1);
  wobble('kpiTemp', 184, 6, 0);
  wobble('kpiPress', 1.8, 0.15, 2);

  // sidebar active-link tracking on scroll
  const links = document.querySelectorAll('.side-link[href^="#"]');
  const sections = Array.from(links).map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
  function onScroll(){
    let current = sections[0];
    const scrollPos = window.scrollY + 140;
    sections.forEach(sec => { if (sec.offsetTop <= scrollPos) current = sec; });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current.id));
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  // charts
  if (window.Chart){
    const teal = '#35E1C9', green = '#6BE07E', grid = 'rgba(255,255,255,0.06)', text = '#8CA0B8';
    Chart.defaults.color = text;
    Chart.defaults.font.family = "'IBM Plex Mono', monospace";

    const co2Ctx = document.getElementById('co2Chart');
    if (co2Ctx){
      new Chart(co2Ctx, {
        type: 'line',
        data: {
          labels: ['00:00','02:00','04:00','06:00','08:00','10:00','12:00'],
          datasets: [{
            label: 'CO₂ captured (kg)',
            data: [1.2, 1.0, 0.8, 1.6, 2.4, 2.1, 2.9],
            borderColor: teal,
            backgroundColor: 'rgba(53,225,201,0.12)',
            fill: true, tension: 0.4, pointRadius: 0, borderWidth: 2
          }]
        },
        options: {
          plugins:{ legend:{ display:false } },
          scales:{ x:{ grid:{ color:grid } }, y:{ grid:{ color:grid } } },
          maintainAspectRatio:false
        }
      });
    }

    const predictCtx = document.getElementById('predictChart');
    if (predictCtx){
      new Chart(predictCtx, {
        type: 'bar',
        data: {
          labels: ['+1h','+2h','+3h','+4h','+5h','+6h'],
          datasets: [{
            label: 'Predicted CO₂ (ppm)',
            data: [420, 435, 460, 448, 402, 388],
            backgroundColor: green,
            borderRadius: 6,
            maxBarThickness: 28
          }]
        },
        options:{
          plugins:{ legend:{ display:false } },
          scales:{ x:{ grid:{ display:false } }, y:{ grid:{ color:grid } } },
          maintainAspectRatio:false
        }
      });
    }
  }
}
