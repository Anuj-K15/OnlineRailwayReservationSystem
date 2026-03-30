// ============================================================
// DATA
// ============================================================
const STATIONS = [
  { code: 'NDLS', name: 'New Delhi', city: 'Delhi' },
  { code: 'BCT', name: 'Mumbai Central', city: 'Mumbai' },
  { code: 'MAS', name: 'Chennai Central', city: 'Chennai' },
  { code: 'HWH', name: 'Howrah Jn', city: 'Kolkata' },
  { code: 'SBC', name: 'Bengaluru City', city: 'Bengaluru' },
  { code: 'HYB', name: 'Hyderabad Deccan', city: 'Hyderabad' },
  { code: 'JP', name: 'Jaipur Jn', city: 'Jaipur' },
  { code: 'LKO', name: 'Lucknow Charbagh', city: 'Lucknow' },
  { code: 'PUNE', name: 'Pune Jn', city: 'Pune' },
  { code: 'ADI', name: 'Ahmedabad Jn', city: 'Ahmedabad' },
  { code: 'BPL', name: 'Bhopal Jn', city: 'Bhopal' },
  { code: 'CSTM', name: 'Mumbai CST', city: 'Mumbai' },
  { code: 'CDG', name: 'Chandigarh', city: 'Chandigarh' },
  { code: 'GHY', name: 'Guwahati', city: 'Guwahati' },
  { code: 'AMD', name: 'Amritsar Jn', city: 'Amritsar' },
];

const TRAINS_DB = [
  {
    id: 'T001', number: '12951', name: 'Mumbai Rajdhani',
    from: 'NDLS', to: 'BCT',
    depart: '16:55', arrive: '08:15', durationMin: 920,
    days: ['Daily'],
    type: 'Rajdhani',
    classes: [
      { code: '1A', label: 'First AC', fare: 4350, total: 80, booked: [3,7,12,15] },
      { code: '2A', label: 'Second AC', fare: 2560, total: 96, booked: [2,5,8,14,18,22,30,31] },
      { code: '3A', label: 'Third AC', fare: 1780, total: 144, booked: [1,4,6,9,11,16,20,25,28,33,40,42,55,60,70,80] },
    ]
  },
  {
    id: 'T002', number: '12627', name: 'Karnataka Express',
    from: 'NDLS', to: 'SBC',
    depart: '20:30', arrive: '06:45', durationMin: 1815,
    days: ['Daily'],
    type: 'Express',
    classes: [
      { code: '1A', label: 'First AC', fare: 5200, total: 60, booked: [1,5,10] },
      { code: '2A', label: 'Second AC', fare: 3100, total: 96, booked: [2,8,14,20] },
      { code: '3A', label: 'Third AC', fare: 2100, total: 144, booked: [3,7,11,19,22,30] },
      { code: 'SL', label: 'Sleeper', fare: 780, total: 288, booked: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20] },
    ]
  },
  {
    id: 'T003', number: '12301', name: 'Howrah Rajdhani',
    from: 'NDLS', to: 'HWH',
    depart: '16:55', arrive: '10:00', durationMin: 1025,
    days: ['Daily'],
    type: 'Rajdhani',
    classes: [
      { code: '1A', label: 'First AC', fare: 4800, total: 72, booked: [5,12] },
      { code: '2A', label: 'Second AC', fare: 2850, total: 96, booked: [3,9,15,22] },
      { code: '3A', label: 'Third AC', fare: 1950, total: 144, booked: [2,6,10,14,18,24] },
    ]
  },
  {
    id: 'T004', number: '12123', name: 'Deccan Queen',
    from: 'CSTM', to: 'PUNE',
    depart: '07:15', arrive: '10:25', durationMin: 190,
    days: ['Daily'],
    type: 'Express',
    classes: [
      { code: 'CC', label: 'Chair Car', fare: 350, total: 200, booked: [5,15,22,30,40] },
      { code: 'FC', label: 'First Class', fare: 1200, total: 48, booked: [2,7] },
    ]
  },
  {
    id: 'T005', number: '12009', name: 'Shatabdi Express',
    from: 'NDLS', to: 'CDG',
    depart: '07:40', arrive: '11:10', durationMin: 210,
    days: ['Daily'],
    type: 'Shatabdi',
    classes: [
      { code: 'CC', label: 'Chair Car', fare: 550, total: 200, booked: [1,2,3,5,8,13] },
      { code: 'EC', label: 'Exec. Chair Car', fare: 1100, total: 56, booked: [4,9] },
    ]
  },
  {
    id: 'T006', number: '22691', name: 'Rajdhani Express',
    from: 'NDLS', to: 'SBC',
    depart: '20:00', arrive: '09:40', durationMin: 820,
    days: ['Mon','Wed','Fri','Sat'],
    type: 'Rajdhani',
    classes: [
      { code: '1A', label: 'First AC', fare: 5500, total: 24, booked: [1,3,5,7,9,11,13,15,17,19,21,23] },
      { code: '2A', label: 'Second AC', fare: 3200, total: 96, booked: [2,8,14] },
      { code: '3A', label: 'Third AC', fare: 2200, total: 144, booked: [4,10,16,22,28] },
    ]
  },
  {
    id: 'T007', number: '12237', name: 'Begampura Express',
    from: 'LKO', to: 'NDLS',
    depart: '23:00', arrive: '06:45', durationMin: 465,
    days: ['Daily'],
    type: 'Express',
    classes: [
      { code: '2A', label: 'Second AC', fare: 1550, total: 96, booked: [5,10] },
      { code: '3A', label: 'Third AC', fare: 1050, total: 144, booked: [8,12,20] },
      { code: 'SL', label: 'Sleeper', fare: 390, total: 360, booked: [1,2,5,9,15,22] },
    ]
  },
  {
    id: 'T008', number: '12556', name: 'Gorakhdham Express',
    from: 'BCT', to: 'CSTM',
    depart: '19:55', arrive: '10:40', durationMin: 885,
    days: ['Daily'],
    type: 'Express',
    classes: [
      { code: '3A', label: 'Third AC', fare: 1650, total: 144, booked: [] },
      { code: 'SL', label: 'Sleeper', fare: 650, total: 360, booked: [1] },
    ]
  },
  {
    id: 'T009', number: '12434', name: 'Hazrat Nizamuddin SF',
    from: 'HYB', to: 'NDLS',
    depart: '18:30', arrive: '10:45', durationMin: 975,
    days: ['Daily'],
    type: 'Superfast',
    classes: [
      { code: '2A', label: 'Second AC', fare: 2750, total: 96, booked: [3,7,11] },
      { code: '3A', label: 'Third AC', fare: 1850, total: 144, booked: [5,9,15,21] },
      { code: 'SL', label: 'Sleeper', fare: 720, total: 288, booked: [2,4,6,8] },
    ]
  },
  {
    id: 'T010', number: '12015', name: 'Ajmer Shatabdi',
    from: 'NDLS', to: 'JP',
    depart: '06:05', arrive: '10:50', durationMin: 285,
    days: ['Daily'],
    type: 'Shatabdi',
    classes: [
      { code: 'CC', label: 'Chair Car', fare: 590, total: 200, booked: [3,7,12] },
      { code: 'EC', label: 'Exec. Chair Car', fare: 1150, total: 56, booked: [2] },
    ]
  },
  {
    id: 'T011', number: '12029', name: 'Swarna Shatabdi',
    from: 'CDG', to: 'AMD',
    depart: '06:00', arrive: '12:30', durationMin: 390,
    days: ['Tue','Thu','Sat'],
    type: 'Shatabdi',
    classes: [
      { code: 'CC', label: 'Chair Car', fare: 870, total: 200, booked: [] },
      { code: 'EC', label: 'Exec. Chair Car', fare: 1680, total: 56, booked: [] },
    ]
  },
  {
    id: 'T012', number: '12213', name: 'Yesvantpur Garib Rath',
    from: 'PUNE', to: 'SBC',
    depart: '22:45', arrive: '07:15', durationMin: 510,
    days: ['Wed','Fri','Sun'],
    type: 'Garib Rath',
    classes: [
      { code: '3A', label: 'Third AC', fare: 820, total: 312, booked: [1,2,3,4] },
    ]
  },
];

// ============================================================
// APP STATE
// ============================================================
let state = {
  currentUser: null,
  bookings: [],
  searchResult: [],
  currentBooking: null,
  currentStep: 1,
  selectedSeats: [],
  passengers: [],
  selectedPayment: 'upi',
  journeyType: 'one-way',
  cancelTargetPNR: null,
};

// ============================================================
// INIT
// ============================================================
function init() {
  // Populate selects
  const selects = [document.getElementById('search-from'), document.getElementById('search-to')];
  selects.forEach(sel => {
    STATIONS.forEach(s => {
      const opt = document.createElement('option');
      opt.value = s.code;
      opt.textContent = `${s.city} (${s.code})`;
      sel.appendChild(opt);
    });
  });

  // Default date = today
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth()+1).padStart(2,'0');
  const dd = String(today.getDate()).padStart(2,'0');
  document.getElementById('search-date').value = `${yyyy}-${mm}-${dd}`;
  document.getElementById('search-date').min = `${yyyy}-${mm}-${dd}`;

  // Load from localStorage
  const saved = localStorage.getItem('rw_bookings');
  if (saved) state.bookings = JSON.parse(saved);

  const savedUser = localStorage.getItem('rw_user');
  if (savedUser) {
    state.currentUser = JSON.parse(savedUser);
    updateAuthUI();
  }
}

// ============================================================
// VIEWS
// ============================================================
function showView(name) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById(`view-${name}`).classList.add('active');
  if (name === 'bookings') renderBookings();
  window.scrollTo(0,0);
}

// ============================================================
// AUTH
// ============================================================
function showLoginModal() {
  openModal('login-modal');
}

function doLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pwd = document.getElementById('login-password').value;
  if (!email || !pwd) { showToast('Please enter email and password', 'error'); return; }
  if (!email.includes('@')) { showToast('Invalid email address', 'error'); return; }
  const name = email.split('@')[0];
  state.currentUser = { email, name: name.charAt(0).toUpperCase() + name.slice(1) };
  localStorage.setItem('rw_user', JSON.stringify(state.currentUser));
  updateAuthUI();
  closeModal('login-modal');
  showToast(`Welcome, ${state.currentUser.name}!`, 'success');
}

function logout() {
  state.currentUser = null;
  localStorage.removeItem('rw_user');
  updateAuthUI();
  showView('home');
  showToast('You have been signed out.', 'info');
}

function updateAuthUI() {
  const loginBtn = document.getElementById('login-nav-btn');
  const userBtn = document.getElementById('user-nav-btn');
  if (state.currentUser) {
    loginBtn.style.display = 'none';
    userBtn.style.display = 'flex';
    userBtn.textContent = `Hi, ${state.currentUser.name} · Sign Out`;
  } else {
    loginBtn.style.display = 'flex';
    userBtn.style.display = 'none';
  }
}

function switchToRegister() {
  showToast('Registration flow coming soon!', 'info');
}

// ============================================================
// SEARCH
// ============================================================
function setJourneyType(type) {
  state.journeyType = type;
  document.getElementById('tab-one-way').classList.toggle('active', type === 'one-way');
  document.getElementById('tab-round-trip').classList.toggle('active', type === 'round-trip');
}

function swapStations() {
  const fromSel = document.getElementById('search-from');
  const toSel = document.getElementById('search-to');
  const tmp = fromSel.value;
  fromSel.value = toSel.value;
  toSel.value = tmp;
}

function searchTrains() {
  const from = document.getElementById('search-from').value;
  const to = document.getElementById('search-to').value;
  const date = document.getElementById('search-date').value;
  const pax = parseInt(document.getElementById('search-pax').value);

  if (!from) { showToast('Please select origin station', 'error'); return; }
  if (!to) { showToast('Please select destination station', 'error'); return; }
  if (from === to) { showToast('Origin and destination cannot be the same', 'error'); return; }
  if (!date) { showToast('Please select a journey date', 'error'); return; }

  const fromStation = STATIONS.find(s => s.code === from);
  const toStation = STATIONS.find(s => s.code === to);

  document.getElementById('results-section').style.display = 'block';
  document.getElementById('searching-state').style.display = 'block';
  document.getElementById('trains-list').innerHTML = '';
  document.getElementById('no-trains').style.display = 'none';

  // Simulate API delay
  setTimeout(() => {
    document.getElementById('searching-state').style.display = 'none';

    // Filter trains
    let results = TRAINS_DB.filter(t => t.from === from && t.to === to);

    // For demo purposes, if no exact match found, show some trains
    if (results.length === 0) {
      results = TRAINS_DB.slice(0, 4).map(t => ({
        ...t,
        from: from,
        to: to,
      }));
    }

    state.searchResult = results;

    const dateObj = new Date(date + 'T00:00:00');
    const dateStr = dateObj.toLocaleDateString('en-IN', { weekday:'short', day:'numeric', month:'short', year:'numeric' });

    document.getElementById('results-title').textContent = `${fromStation.city} → ${toStation.city}`;
    document.getElementById('results-subtitle').textContent = dateStr;
    document.getElementById('pax-chip').innerHTML = `👤 ${pax} Passenger${pax>1?'s':''}`;

    if (results.length === 0) {
      document.getElementById('no-trains').style.display = 'block';
    } else {
      renderTrains(results, pax, from, to);
    }

    document.getElementById('results-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 1200);
}

function formatDuration(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h}h ${m}m`;
}

function renderTrains(trains, pax, from, to) {
  const container = document.getElementById('trains-list');
  container.innerHTML = '';

  trains.forEach(train => {
    const card = document.createElement('div');
    card.className = 'train-card';
    card.innerHTML = buildTrainCard(train, pax, from, to);
    container.appendChild(card);
  });
}

function buildTrainCard(train, pax, from, to) {
  const fromStation = STATIONS.find(s => s.code === (from || train.from));
  const toStation = STATIONS.find(s => s.code === (to || train.to));

  const typeEmoji = { 'Rajdhani':'🔴', 'Shatabdi':'🟠', 'Garib Rath':'🟢', 'Superfast':'🔵', 'Express':'⚪' };
  const typeBadge = { 'Rajdhani':'badge-fast', 'Shatabdi':'badge-fast', 'Superfast':'badge-daily', 'Express':'badge-daily', 'Garib Rath':'badge-daily' };

  const daysStr = train.days.length === 1 && train.days[0] === 'Daily' ? 'Runs Daily' : `Runs: ${train.days.join(', ')}`;

  const classChips = train.classes.map(cls => {
    const avail = cls.total - cls.booked.length;
    const availClass = avail === 0 ? 'avail-none' : avail < 10 ? 'avail-low' : 'avail-ok';
    const availText = avail === 0 ? 'Sold Out' : avail < 10 ? `${avail} left` : `Avail ${avail}`;
    const soldOut = avail === 0 ? 'sold-out' : '';
    return `<div class="class-chip ${soldOut}" onclick="selectClass('${train.id}','${cls.code}',this)">
      <div class="class-name">${cls.code}</div>
      <div class="class-fare">₹${cls.fare.toLocaleString('en-IN')}</div>
      <div class="class-avail ${availClass}">${availText}</div>
    </div>`;
  }).join('');

  return `
    <div class="train-card-header">
      <div class="train-name-num">
        <div class="train-icon">${typeEmoji[train.type] || '🚂'}</div>
        <div>
          <div class="train-name">${train.name}</div>
          <div class="train-num">#${train.number} · ${daysStr}</div>
        </div>
      </div>
      <div class="train-badges">
        <span class="badge ${typeBadge[train.type] || 'badge-daily'}">${train.type}</span>
      </div>
    </div>
    <div class="train-route">
      <div class="route-station">
        <div class="station-time">${train.depart}</div>
        <div class="station-name">${fromStation ? fromStation.city : train.from}</div>
        <div class="station-code">${train.from}</div>
      </div>
      <div class="route-middle" style="flex:2">
        <div class="route-line">
          <div class="route-dash"></div>
          <div class="route-arrow">🚆</div>
          <div class="route-dash"></div>
        </div>
        <div class="route-duration">${formatDuration(train.durationMin)}</div>
      </div>
      <div class="route-station">
        <div class="station-time">${train.arrive}</div>
        <div class="station-name">${toStation ? toStation.city : train.to}</div>
        <div class="station-code">${train.to}</div>
      </div>
    </div>
    <div class="train-card-footer">
      <div class="train-classes" id="classes-${train.id}">
        <span class="filter-label" style="margin-right:4px">Class:</span>
        ${classChips}
      </div>
      <div class="book-btn-wrap">
        <button class="book-btn" id="book-btn-${train.id}" disabled onclick="openBookingModal('${train.id}')">Book Now</button>
      </div>
    </div>
  `;
}

function selectClass(trainId, classCode, el) {
  const allChips = document.querySelectorAll(`#classes-${trainId} .class-chip`);
  allChips.forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');

  const bookBtn = document.getElementById(`book-btn-${trainId}`);
  bookBtn.disabled = false;
  bookBtn.dataset.trainId = trainId;
  bookBtn.dataset.classCode = classCode;

  bookBtn.onclick = () => openBookingModal(trainId, classCode);
}

function sortTrains(by, btn) {
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');

  const pax = parseInt(document.getElementById('search-pax').value);
  let sorted = [...state.searchResult];

  if (by === 'departure') sorted.sort((a,b) => a.depart.localeCompare(b.depart));
  else if (by === 'duration') sorted.sort((a,b) => a.durationMin - b.durationMin);
  else if (by === 'price') sorted.sort((a,b) => {
    const minA = Math.min(...a.classes.map(c => c.fare));
    const minB = Math.min(...b.classes.map(c => c.fare));
    return minA - minB;
  });
  else if (by === 'arrival') sorted.sort((a,b) => a.arrive.localeCompare(b.arrive));

  const from = document.getElementById('search-from').value;
  const to = document.getElementById('search-to').value;
  renderTrains(sorted, pax, from, to);
}

// ============================================================
// BOOKING FLOW
// ============================================================
function openBookingModal(trainId, classCode) {
  if (!state.currentUser) {
    showToast('Please sign in to book tickets', 'info');
    openModal('login-modal');
    return;
  }

  const train = TRAINS_DB.find(t => t.id === trainId);
  if (!train) return;

  const cls = train.classes.find(c => c.code === classCode) || train.classes[0];
  const pax = parseInt(document.getElementById('search-pax').value);
  const date = document.getElementById('search-date').value;
  const from = document.getElementById('search-from').value || train.from;
  const to = document.getElementById('search-to').value || train.to;

  state.currentBooking = { train, cls, pax, date, from, to };
  state.currentStep = 1;
  state.selectedSeats = [];
  state.passengers = Array.from({ length: pax }, () => ({ name:'', age:'', gender:'M', berth:'' }));

  document.getElementById('modal-title').textContent = `${train.name} · ${cls.label}`;
  setModalStep(1);
  renderBookingSummary();
  updateModalTotal();

  openModal('booking-modal');
}

function renderBookingSummary() {
  const { train, cls, pax, date, from, to } = state.currentBooking;
  const fromSt = STATIONS.find(s => s.code === from);
  const toSt = STATIONS.find(s => s.code === to);
  const dateObj = new Date(date + 'T00:00:00');
  const dateStr = dateObj.toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });

  document.getElementById('booking-summary-grid').innerHTML = `
    <div>
      <div class="summary-item-label">Train</div>
      <div class="summary-item-value">${train.name}</div>
    </div>
    <div>
      <div class="summary-item-label">Route</div>
      <div class="summary-item-value">${fromSt?.city || from} → ${toSt?.city || to}</div>
    </div>
    <div>
      <div class="summary-item-label">Departure</div>
      <div class="summary-item-value">${train.depart} · ${dateStr}</div>
    </div>
    <div>
      <div class="summary-item-label">Class</div>
      <div class="summary-item-value">${cls.label} (${cls.code})</div>
    </div>
    <div>
      <div class="summary-item-label">Passengers</div>
      <div class="summary-item-value">${pax} Passenger${pax>1?'s':''}</div>
    </div>
    <div>
      <div class="summary-item-label">Duration</div>
      <div class="summary-item-value">${formatDuration(train.durationMin)}</div>
    </div>
  `;
}

function setModalStep(step) {
  state.currentStep = step;

  for (let i = 1; i <= 4; i++) {
    const stepEl = document.getElementById(`step-${i}`);
    const contentEl = document.getElementById(`step-content-${i}`);
    stepEl.className = 'step' + (i < step ? ' done' : i === step ? ' active' : '');
    if (i < step) stepEl.querySelector('.step-num').textContent = '✓';
    else stepEl.querySelector('.step-num').textContent = i;
    contentEl.style.display = i === step ? 'block' : 'none';
  }

  const btnBack = document.getElementById('btn-back');
  const btnNext = document.getElementById('btn-next');

  btnBack.style.display = step > 1 && step < 4 ? 'inline-flex' : 'none';

  if (step === 1) {
    btnNext.innerHTML = 'Select Seats <span>→</span>';
    renderSeatMap();
  } else if (step === 2) {
    btnNext.innerHTML = 'Continue to Payment <span>→</span>';
    renderPassengerForm();
  } else if (step === 3) {
    btnNext.innerHTML = 'Confirm & Pay <span>→</span>';
    renderPayment();
  } else if (step === 4) {
    btnBack.style.display = 'none';
    btnNext.innerHTML = '✓ Done';
    btnNext.onclick = () => { closeModal('booking-modal'); showView('bookings'); };
    renderConfirmation();
  }
}

function nextStep() {
  if (state.currentStep === 4) { closeModal('booking-modal'); showView('bookings'); return; }

  if (state.currentStep === 1) {
    if (state.selectedSeats.length < state.currentBooking.pax) {
      showToast(`Please select ${state.currentBooking.pax} seat(s)`, 'error');
      return;
    }
  }

  if (state.currentStep === 2) {
    if (!validatePassengers()) return;
  }

  if (state.currentStep === 3) {
    processPayment();
    return;
  }

  setModalStep(state.currentStep + 1);
}

function prevStep() {
  if (state.currentStep > 1) setModalStep(state.currentStep - 1);
}

// ============================================================
// SEAT MAP
// ============================================================
function renderSeatMap() {
  const { cls } = state.currentBooking;
  const totalSeats = cls.total;
  const bookedSeats = cls.booked;

  const cols = cls.code === '1A' ? 2 : cls.code === '2A' ? 4 : 6;
  const seatsPerCompartment = cls.code === 'SL' || cls.code === '3A' ? 8 : 4;

  let html = `
    <div class="seat-map-container">
      <div class="seat-map-header">
        <div class="form-label" style="font-size:13px">Select ${state.currentBooking.pax} Seat(s) · ${cls.label}</div>
        <div class="seat-legend">
          <div class="legend-item"><div class="legend-dot" style="background:var(--green-light);border:1.5px solid #A5D6A7"></div> Available</div>
          <div class="legend-item"><div class="legend-dot" style="background:var(--accent)"></div> Selected</div>
          <div class="legend-item"><div class="legend-dot" style="background:var(--surface-2);border:1.5px solid var(--border)"></div> Booked</div>
        </div>
      </div>
      <div class="seat-grid-wrap">
        <div class="coach-label">Coach A1 · ${cls.label}</div>
  `;

  const rows = Math.ceil(totalSeats / cols);
  const halfCols = Math.floor(cols / 2);

  for (let r = 1; r <= Math.min(rows, 20); r++) {
    html += `<div class="seat-row"><div class="seat-row-num">${r}</div>`;
    for (let c = 1; c <= cols; c++) {
      const seatNum = (r - 1) * cols + c;
      if (seatNum > totalSeats) break;
      const isBooked = bookedSeats.includes(seatNum);
      const isSelected = state.selectedSeats.includes(seatNum);
      const cls2 = isBooked ? 'booked' : isSelected ? 'selected' : 'available';
      const seatLabel = ['A','B','C','D','E','F'][c-1] || c;

      if (c === halfCols + 1) {
        html += `<div class="seat aisle"></div>`;
      }

      html += `<div class="seat ${cls2}" id="seat-${seatNum}" onclick="toggleSeat(${seatNum})">${seatLabel}</div>`;
    }
    html += `</div>`;
  }

  html += `</div></div>`;

  const selText = state.selectedSeats.length > 0
    ? `Selected: Seat(s) ${state.selectedSeats.join(', ')}`
    : `Please select ${state.currentBooking.pax} seat(s)`;

  html += `<div style="margin-top:12px;font-size:13px;color:var(--text-2);font-weight:500" id="selected-seats-text">${selText}</div>`;

  document.getElementById('step-content-1').innerHTML = html;
}

function toggleSeat(seatNum) {
  const { cls, pax } = state.currentBooking;
  if (cls.booked.includes(seatNum)) return;

  const idx = state.selectedSeats.indexOf(seatNum);
  if (idx > -1) {
    state.selectedSeats.splice(idx, 1);
    document.getElementById(`seat-${seatNum}`).className = 'seat available';
  } else {
    if (state.selectedSeats.length >= pax) {
      showToast(`You can only select ${pax} seat(s)`, 'info');
      return;
    }
    state.selectedSeats.push(seatNum);
    document.getElementById(`seat-${seatNum}`).className = 'seat selected';
  }

  const selText = state.selectedSeats.length > 0
    ? `Selected: Seat(s) ${state.selectedSeats.join(', ')}`
    : `Please select ${pax} seat(s)`;
  const el = document.getElementById('selected-seats-text');
  if (el) el.textContent = selText;

  updateModalTotal();
}

// ============================================================
// PASSENGER FORM
// ============================================================
function renderPassengerForm() {
  const { pax } = state.currentBooking;
  let html = `<div class="passengers-section">`;

  for (let i = 0; i < pax; i++) {
    const p = state.passengers[i];
    html += `
      <div class="passenger-card">
        <div class="passenger-header">
          <div class="passenger-icon">👤</div>
          <div class="passenger-title">Passenger ${i+1}</div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Full Name *</label>
            <input class="form-input" type="text" id="p-name-${i}" value="${p.name}" placeholder="As on ID proof" oninput="updatePassenger(${i},'name',this.value)">
          </div>
          <div class="form-group">
            <label class="form-label">Age *</label>
            <input class="form-input" type="number" id="p-age-${i}" value="${p.age}" placeholder="Age" min="1" max="120" oninput="updatePassenger(${i},'age',this.value)">
          </div>
        </div>
        <div class="form-row form-row-3">
          <div class="form-group">
            <label class="form-label">Gender *</label>
            <select class="form-input" id="p-gender-${i}" onchange="updatePassenger(${i},'gender',this.value)">
              <option value="M" ${p.gender==='M'?'selected':''}>Male</option>
              <option value="F" ${p.gender==='F'?'selected':''}>Female</option>
              <option value="O" ${p.gender==='O'?'selected':''}>Other</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Berth Preference</label>
            <select class="form-input" id="p-berth-${i}" onchange="updatePassenger(${i},'berth',this.value)">
              <option value="">No Preference</option>
              <option value="LB">Lower Berth</option>
              <option value="MB">Middle Berth</option>
              <option value="UB">Upper Berth</option>
              <option value="SL">Side Lower</option>
              <option value="SU">Side Upper</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">ID Type</label>
            <select class="form-input">
              <option>Aadhaar</option>
              <option>PAN Card</option>
              <option>Passport</option>
              <option>Driving Licence</option>
            </select>
          </div>
        </div>
      </div>
    `;
  }

  html += `</div>`;
  html += `
    <div class="contact-section">
      <div class="contact-title">📞 Contact Details</div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Mobile Number *</label>
          <input class="form-input" type="tel" id="contact-mobile" placeholder="10-digit mobile number" maxlength="10">
        </div>
        <div class="form-group">
          <label class="form-label">Email Address *</label>
          <input class="form-input" type="email" id="contact-email" value="${state.currentUser?.email || ''}" placeholder="your@email.com">
        </div>
      </div>
    </div>
  `;

  document.getElementById('step-content-2').innerHTML = html;
}

function updatePassenger(idx, field, value) {
  state.passengers[idx][field] = value;
}

function validatePassengers() {
  for (let i = 0; i < state.currentBooking.pax; i++) {
    const name = document.getElementById(`p-name-${i}`)?.value.trim();
    const age = document.getElementById(`p-age-${i}`)?.value;
    if (!name) { showToast(`Enter name for Passenger ${i+1}`, 'error'); return false; }
    if (!age || age < 1 || age > 120) { showToast(`Enter valid age for Passenger ${i+1}`, 'error'); return false; }
    state.passengers[i].name = name;
    state.passengers[i].age = age;
  }
  const mobile = document.getElementById('contact-mobile')?.value;
  if (!mobile || mobile.length !== 10 || isNaN(mobile)) {
    showToast('Enter a valid 10-digit mobile number', 'error');
    return false;
  }
  const email = document.getElementById('contact-email')?.value;
  if (!email || !email.includes('@')) {
    showToast('Enter a valid email address', 'error');
    return false;
  }
  state.contactMobile = mobile;
  state.contactEmail = email;
  return true;
}

// ============================================================
// PAYMENT
// ============================================================
function renderPayment() {
  const total = calculateTotal();

  document.getElementById('step-content-3').innerHTML = `
    <div class="fare-table" style="margin-bottom:20px">
      <div class="fare-row">
        <span class="fare-label">Base Fare (${state.currentBooking.cls.fare.toLocaleString('en-IN')} × ${state.currentBooking.pax})</span>
        <span class="fare-amount">₹${(state.currentBooking.cls.fare * state.currentBooking.pax).toLocaleString('en-IN')}</span>
      </div>
      <div class="fare-row">
        <span class="fare-label">Reservation Charge</span>
        <span class="fare-amount">₹${(30 * state.currentBooking.pax).toLocaleString('en-IN')}</span>
      </div>
      <div class="fare-row">
        <span class="fare-label">Superfast Surcharge</span>
        <span class="fare-amount">₹${(45 * state.currentBooking.pax).toLocaleString('en-IN')}</span>
      </div>
      <div class="fare-row">
        <span class="fare-label">GST (5%)</span>
        <span class="fare-amount">₹${Math.round(state.currentBooking.cls.fare * state.currentBooking.pax * 0.05).toLocaleString('en-IN')}</span>
      </div>
      <div class="fare-row total">
        <span class="fare-label">Total Amount</span>
        <span class="fare-amount">₹${total.toLocaleString('en-IN')}</span>
      </div>
    </div>

    <div class="form-label" style="font-size:13px;margin-bottom:12px">Payment Method</div>
    <div class="payment-options">
      <div class="payment-option selected" id="pay-upi" onclick="selectPayment('upi')">
        <div class="payment-option-icon">📱</div>
        <div class="payment-option-text">UPI / GPay / PhonePe</div>
      </div>
      <div class="payment-option" id="pay-card" onclick="selectPayment('card')">
        <div class="payment-option-icon">💳</div>
        <div class="payment-option-text">Credit / Debit Card</div>
      </div>
      <div class="payment-option" id="pay-nb" onclick="selectPayment('nb')">
        <div class="payment-option-icon">🏦</div>
        <div class="payment-option-text">Net Banking</div>
      </div>
      <div class="payment-option" id="pay-wallet" onclick="selectPayment('wallet')">
        <div class="payment-option-icon">👜</div>
        <div class="payment-option-text">Paytm Wallet</div>
      </div>
    </div>

    <div id="payment-detail-area">
      <div style="background:var(--bg);border:1.5px solid var(--border);border-radius:var(--radius);padding:16px;font-size:14px;color:var(--text-2)">
        <div style="font-weight:600;margin-bottom:8px">UPI Payment</div>
        <div>Enter your UPI ID or scan QR code</div>
        <input class="form-input" style="margin-top:10px" placeholder="yourname@upi" id="upi-id-input">
      </div>
    </div>

    <div style="margin-top:16px;padding:12px 14px;background:var(--green-light);border-radius:var(--radius-sm);border:1px solid #A5D6A7;font-size:13px;color:var(--green)">
      🔒 Your payment is secured with 256-bit SSL encryption
    </div>
  `;

  state.selectedPayment = 'upi';
}

function selectPayment(method) {
  state.selectedPayment = method;
  document.querySelectorAll('.payment-option').forEach(el => el.classList.remove('selected'));
  document.getElementById(`pay-${method}`).classList.add('selected');

  const area = document.getElementById('payment-detail-area');
  const details = {
    upi: `<div style="background:var(--bg);border:1.5px solid var(--border);border-radius:var(--radius);padding:16px;font-size:14px;color:var(--text-2)">
      <div style="font-weight:600;margin-bottom:8px">UPI Payment</div>
      <input class="form-input" style="margin-top:4px" placeholder="yourname@upi" id="upi-id-input">
    </div>`,
    card: `<div style="background:var(--bg);border:1.5px solid var(--border);border-radius:var(--radius);padding:16px">
      <div class="form-group" style="margin-bottom:12px"><label class="form-label">Card Number</label><input class="form-input" placeholder="•••• •••• •••• ••••" maxlength="19"></div>
      <div class="form-row"><div class="form-group"><label class="form-label">Expiry</label><input class="form-input" placeholder="MM/YY"></div><div class="form-group"><label class="form-label">CVV</label><input class="form-input" placeholder="•••" maxlength="3"></div></div>
      <div class="form-group"><label class="form-label">Name on Card</label><input class="form-input" placeholder="Full name"></div>
    </div>`,
    nb: `<div style="background:var(--bg);border:1.5px solid var(--border);border-radius:var(--radius);padding:16px">
      <div class="form-group"><label class="form-label">Select Bank</label>
      <select class="form-input"><option>State Bank of India</option><option>HDFC Bank</option><option>ICICI Bank</option><option>Axis Bank</option><option>Kotak Mahindra</option><option>Punjab National Bank</option></select></div>
    </div>`,
    wallet: `<div style="background:var(--bg);border:1.5px solid var(--border);border-radius:var(--radius);padding:16px;font-size:14px;color:var(--text-2)">
      <div style="font-weight:600;margin-bottom:8px">Paytm Wallet</div>
      <input class="form-input" placeholder="Registered mobile number" maxlength="10">
    </div>`,
  };
  area.innerHTML = details[method] || '';
}

function processPayment() {
  const btnNext = document.getElementById('btn-next');
  btnNext.innerHTML = '<span class="spinner"></span> Processing…';
  btnNext.disabled = true;

  setTimeout(() => {
    btnNext.disabled = false;
    createBooking();
    setModalStep(4);
  }, 1800);
}

// ============================================================
// BOOKING CREATION
// ============================================================
function calculateTotal() {
  const { cls, pax } = state.currentBooking;
  const base = cls.fare * pax;
  const reservation = 30 * pax;
  const surcharge = 45 * pax;
  const gst = Math.round(base * 0.05);
  return base + reservation + surcharge + gst;
}

function updateModalTotal() {
  const total = calculateTotal();
  document.getElementById('modal-total').textContent = `₹${total.toLocaleString('en-IN')}`;
}

function generatePNR() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return Array.from({length:10}, () => chars[Math.floor(Math.random()*chars.length)]).join('');
}

function createBooking() {
  const { train, cls, pax, date, from, to } = state.currentBooking;
  const booking = {
    pnr: generatePNR(),
    trainId: train.id,
    trainName: train.name,
    trainNumber: train.number,
    from, to,
    fromCity: STATIONS.find(s=>s.code===from)?.city || from,
    toCity: STATIONS.find(s=>s.code===to)?.city || to,
    date,
    depart: train.depart,
    arrive: train.arrive,
    durationMin: train.durationMin,
    classCode: cls.code,
    className: cls.label,
    seats: state.selectedSeats,
    passengers: state.passengers.map(p => ({...p})),
    total: calculateTotal(),
    status: 'Confirmed',
    bookedAt: new Date().toISOString(),
    payment: state.selectedPayment,
  };

  state.bookings.unshift(booking);
  localStorage.setItem('rw_bookings', JSON.stringify(state.bookings));

  // Mark seats as booked
  const trainData = TRAINS_DB.find(t => t.id === train.id);
  if (trainData) {
    const clsData = trainData.classes.find(c => c.code === cls.code);
    if (clsData) {
      clsData.booked = [...clsData.booked, ...state.selectedSeats];
    }
  }

  state.confirmedBooking = booking;
}

function renderConfirmation() {
  const b = state.confirmedBooking;
  const dateStr = new Date(b.date + 'T00:00:00').toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' });

  document.getElementById('step-content-4').innerHTML = `
    <div class="confirmation">
      <div class="confirm-icon">✓</div>
      <div class="confirm-title">Booking Confirmed!</div>
      <div class="confirm-subtitle">Your ticket has been booked successfully. A confirmation has been sent to your email.</div>

      <div class="pnr-box">
        <div class="pnr-label">PNR Number</div>
        <div class="pnr-number">${b.pnr}</div>
      </div>

      <div class="confirm-details">
        <div class="confirm-row"><span class="confirm-key">Train</span><span class="confirm-val">${b.trainName} (${b.trainNumber})</span></div>
        <div class="confirm-row"><span class="confirm-key">Route</span><span class="confirm-val">${b.fromCity} → ${b.toCity}</span></div>
        <div class="confirm-row"><span class="confirm-key">Date</span><span class="confirm-val">${dateStr}</span></div>
        <div class="confirm-row"><span class="confirm-key">Departure</span><span class="confirm-val">${b.depart}</span></div>
        <div class="confirm-row"><span class="confirm-key">Class</span><span class="confirm-val">${b.className} (${b.classCode})</span></div>
        <div class="confirm-row"><span class="confirm-key">Seats</span><span class="confirm-val">${b.seats.join(', ')}</span></div>
        <div class="confirm-row"><span class="confirm-key">Passengers</span><span class="confirm-val">${b.passengers.map(p=>p.name).join(', ')}</span></div>
        <div class="confirm-row"><span class="confirm-key">Total Paid</span><span class="confirm-val" style="color:var(--accent)">₹${b.total.toLocaleString('en-IN')}</span></div>
      </div>
    </div>
  `;

  showToast('🎉 Booking confirmed! Check My Bookings.', 'success');
}

// ============================================================
// MY BOOKINGS
// ============================================================
function renderBookings() {
  const container = document.getElementById('bookings-container');

  if (!state.currentUser) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🔐</div>
        <div class="empty-title">Sign In Required</div>
        <div class="empty-msg">Please sign in to view your bookings.</div>
        <button class="btn-primary" style="margin-top:20px" onclick="showLoginModal()">Sign In</button>
      </div>
    `;
    return;
  }

  if (state.bookings.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🎫</div>
        <div class="empty-title">No Bookings Yet</div>
        <div class="empty-msg">Book your first train ticket to get started.</div>
        <button class="btn-primary" style="margin-top:20px" onclick="showView('home')">Search Trains</button>
      </div>
    `;
    return;
  }

  container.innerHTML = `<div class="bookings-list">${state.bookings.map(buildTicketCard).join('')}</div>`;
}

function buildTicketCard(b) {
  const dateStr = new Date(b.date + 'T00:00:00').toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
  const isCancelled = b.status === 'Cancelled';

  const cancelBtn = !isCancelled
    ? `<button class="btn-sm danger" onclick="initCancel('${b.pnr}')">Cancel Ticket</button>`
    : '';

  return `
    <div class="booking-ticket">
      <div class="ticket-header">
        <div>
          <div style="font-size:12px;color:rgba(255,255,255,0.55);margin-bottom:2px">PNR</div>
          <div class="ticket-pnr" style="color:#fff;font-size:16px;font-weight:600;font-family:var(--font-mono)">${b.pnr}</div>
        </div>
        <span class="ticket-status ${isCancelled ? 'status-cancelled' : 'status-confirmed'}">${b.status}</span>
      </div>
      <div class="ticket-body">
        <div class="ticket-route">
          <div class="ticket-station">
            <div class="ticket-time">${b.depart}</div>
            <div class="ticket-city">${b.fromCity}</div>
            <div style="font-family:var(--font-mono);font-size:11px;color:var(--text-3)">${b.from}</div>
          </div>
          <div class="ticket-mid">
            <div style="display:flex;align-items:center;gap:4px;margin-bottom:4px">
              <div style="flex:1;height:1px;background:var(--border-dark)"></div>
              <span style="font-size:18px">🚆</span>
              <div style="flex:1;height:1px;background:var(--border-dark)"></div>
            </div>
            <div class="ticket-train-name">${b.trainName}</div>
            <div class="ticket-duration">${formatDuration(b.durationMin)}</div>
          </div>
          <div class="ticket-station">
            <div class="ticket-time">${b.arrive}</div>
            <div class="ticket-city">${b.toCity}</div>
            <div style="font-family:var(--font-mono);font-size:11px;color:var(--text-3)">${b.to}</div>
          </div>
        </div>
        <div class="ticket-meta">
          <div class="meta-item"><div class="meta-label">Date</div><div class="meta-value">${dateStr}</div></div>
          <div class="meta-item"><div class="meta-label">Class</div><div class="meta-value">${b.className}</div></div>
          <div class="meta-item"><div class="meta-label">Seats</div><div class="meta-value">${b.seats.join(', ')}</div></div>
          <div class="meta-item"><div class="meta-label">Passengers</div><div class="meta-value">${b.passengers.length}</div></div>
          <div class="meta-item"><div class="meta-label">Total Paid</div><div class="meta-value" style="color:var(--accent)">₹${b.total.toLocaleString('en-IN')}</div></div>
        </div>
      </div>
      <div class="ticket-actions">
        <button class="btn-sm" onclick="printTicket('${b.pnr}')">🖨 Print Ticket</button>
        ${cancelBtn}
      </div>
    </div>
  `;
}

function printTicket(pnr) {
  const b = state.bookings.find(x => x.pnr === pnr);
  if (!b) return;
  const dateStr = new Date(b.date + 'T00:00:00').toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' });
  const w = window.open('', '_blank');
  w.document.write(`
    <html><head><title>Ticket ${b.pnr}</title>
    <style>
      body { font-family: 'DM Sans', sans-serif; margin: 32px; color: #1A1714; }
      h2 { font-size: 24px; margin-bottom: 4px; }
      .pnr { font-family: monospace; font-size: 28px; letter-spacing: 4px; color: #C0392B; margin: 16px 0; }
      table { width: 100%; border-collapse: collapse; margin-top: 20px; }
      td { padding: 10px 12px; border: 1px solid #eee; }
      td:first-child { font-weight: 600; background: #f9f9f9; width: 35%; }
      .footer { margin-top: 32px; color: #999; font-size: 12px; }
    </style></head><body>
    <h2>🚆 RailWay — E-Ticket</h2>
    <div class="pnr">${b.pnr}</div>
    <table>
      <tr><td>Train</td><td>${b.trainName} (${b.trainNumber})</td></tr>
      <tr><td>Route</td><td>${b.fromCity} (${b.from}) → ${b.toCity} (${b.to})</td></tr>
      <tr><td>Date</td><td>${dateStr}</td></tr>
      <tr><td>Departs</td><td>${b.depart}</td></tr>
      <tr><td>Arrives</td><td>${b.arrive}</td></tr>
      <tr><td>Class</td><td>${b.className} (${b.classCode})</td></tr>
      <tr><td>Seats</td><td>${b.seats.join(', ')}</td></tr>
      <tr><td>Passengers</td><td>${b.passengers.map((p,i) => `${i+1}. ${p.name}, Age ${p.age}, ${p.gender==='M'?'Male':p.gender==='F'?'Female':'Other'}`).join('<br>')}</td></tr>
      <tr><td>Total Paid</td><td>₹${b.total.toLocaleString('en-IN')}</td></tr>
      <tr><td>Status</td><td><strong>${b.status}</strong></td></tr>
    </table>
    <div class="footer">Booked on ${new Date(b.bookedAt).toLocaleString('en-IN')} · This is a computer-generated ticket.</div>
    </body></html>
  `);
  w.document.close();
  w.print();
}

// ============================================================
// CANCELLATION
// ============================================================
function initCancel(pnr) {
  const b = state.bookings.find(x => x.pnr === pnr);
  if (!b) return;

  state.cancelTargetPNR = pnr;
  const charge = Math.round(b.total * 0.1);
  const refund = b.total - charge;

  document.getElementById('cancel-msg').textContent = `Booking PNR ${pnr} · ${b.fromCity} → ${b.toCity} on ${new Date(b.date+'T00:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short'})}`;
  document.getElementById('cancel-fare').textContent = `₹${b.total.toLocaleString('en-IN')}`;
  document.getElementById('cancel-charge').textContent = `–₹${charge.toLocaleString('en-IN')}`;
  document.getElementById('cancel-refund').textContent = `₹${refund.toLocaleString('en-IN')}`;

  openModal('cancel-modal');
}

function confirmCancel() {
  const b = state.bookings.find(x => x.pnr === state.cancelTargetPNR);
  if (!b) return;

  b.status = 'Cancelled';
  localStorage.setItem('rw_bookings', JSON.stringify(state.bookings));
  closeModal('cancel-modal');
  renderBookings();
  showToast('Booking cancelled. Refund will be processed in 5–7 days.', 'info');
}

// ============================================================
// MODAL HELPERS
// ============================================================
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}

// Close on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', function(e) {
    if (e.target === this) closeModal(this.id);
  });
});

// Close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => closeModal(m.id));
  }
});

// ============================================================
// TOAST
// ============================================================
function showToast(msg, type = 'info') {
  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  const wrap = document.getElementById('toast-wrap');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type]}</span> ${msg}`;
  wrap.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

// ============================================================
// BOOT
// ============================================================
init();
