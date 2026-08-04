/* ----------------------------------------------------
   SD CENDEKIA BANGSA - SCHOOL MANAGEMENT SYSTEM JS APPLICATION
   State: Clean / Kosong (Siap Diisi Data Baru / Tarik dari Google Sheets)
   Aesthetics: 3-Column Modern UI, 5 Sub-Dashboards & 2 Evaluation Periods
   ---------------------------------------------------- */

const DEFAULT_STUDENTS = [
  { id: '1001', nis: '1001', nama: 'Ahmad Fauzi', tingkat: '1', subkelas: 'A', gender: 'L', password: '1001' },
  { id: '1002', nis: '1002', nama: 'Anisa Rahma', tingkat: '1', subkelas: 'A', gender: 'P', password: '1002' },
  { id: '1003', nis: '1003', nama: 'Budi Santoso', tingkat: '1', subkelas: 'A', gender: 'L', password: '1003' },
  { id: '1004', nis: '1004', nama: 'Citra Dewi', tingkat: '1', subkelas: 'A', gender: 'P', password: '1004' },
  { id: '1005', nis: '1005', nama: 'Deni Kurniawan', tingkat: '1', subkelas: 'A', gender: 'L', password: '1005' },
  { id: '2001', nis: '2001', nama: 'Eko Prasetyo', tingkat: '2', subkelas: 'A', gender: 'L', password: '2001' },
  { id: '3001', nis: '3001', nama: 'Fitri Handayani', tingkat: '3', subkelas: 'A', gender: 'P', password: '3001' },
  { id: '4001', nis: '4001', nama: 'Gilang Ramadhan', tingkat: '4', subkelas: 'A', gender: 'L', password: '4001' },
  { id: '5001', nis: '5001', nama: 'Hani Pertiwi', tingkat: '5', subkelas: 'A', gender: 'P', password: '5001' },
  { id: '6001', nis: '6001', nama: 'Jasmine Putri', tingkat: '6', subkelas: 'A', gender: 'P', password: '6001' }
];

let initialStudents = JSON.parse(localStorage.getItem('SD_STUDENTS'));
if (!initialStudents || initialStudents.length === 0) {
  initialStudents = DEFAULT_STUDENTS;
  localStorage.setItem('SD_STUDENTS', JSON.stringify(DEFAULT_STUDENTS));
}

// APPLICATION STATE
let state = {
  currentUser: JSON.parse(localStorage.getItem('SD_USER')) || null,
  students: initialStudents,
  attendance: JSON.parse(localStorage.getItem('SD_ATTENDANCE')) || {},
  grades: JSON.parse(localStorage.getItem('SD_GRADES')) || {},
  gsheetsUrl: localStorage.getItem('SD_GSHEETS_URL') || '',
  currentView: 'dashboard',
  currentNilaiSubtab: 'th', // 'th', 'tk', 'uh', 'ujian', 'rekap'
  currentPeriode: 'auto'   // 'auto', 'uts', 'uas'
};

// DOM ELEMENTS
const dom = {
  loginGate: document.getElementById('login-gate-screen'),
  app: document.getElementById('app'),
  sidebar: document.getElementById('sidebar'),
  mobileNavToggle: document.getElementById('mobile-nav-toggle'),
  sidebarCloseBtn: document.getElementById('sidebar-close-btn'),
  sidebarOverlay: document.getElementById('sidebar-overlay'),
  mainNavMenu: document.getElementById('main-nav-menu'),
  headerTitle: document.getElementById('header-page-title'),
  headerDesc: document.getElementById('header-page-desc'),
  userAvatar: document.getElementById('user-avatar-initial'),
  userName: document.getElementById('display-user-name'),
  userRole: document.getElementById('display-user-role'),
  btnLogout: document.getElementById('btn-logout'),
  gsheetsBadge: document.getElementById('gsheets-status-badge'),
  toastContainer: document.getElementById('toast-container'),
  sidebarUserCard: document.getElementById('sidebar-user-card'),
  headerUserProfilePill: document.getElementById('header-user-profile-pill'),
  headerDisplayName: document.getElementById('header-display-name'),
  headerAvatarCircle: document.getElementById('header-avatar-circle'),
  globalSearchInput: document.getElementById('global-search-input'),
  btnHeroAction: document.getElementById('btn-hero-action'),
  
  // Right Column Widgets
  rightGreetingName: document.getElementById('right-greeting-name'),
  rightGreetingSub: document.getElementById('right-greeting-sub'),
  rightGaugeBadge: document.getElementById('right-gauge-badge'),
  rightWidgetStudentList: document.getElementById('right-widget-student-list'),
  
  // Gate Login Form Tabs
  gateTabGuru: document.getElementById('gate-tab-guru'),
  gateTabSiswa: document.getElementById('gate-tab-siswa'),
  gateFormGuru: document.getElementById('gate-form-guru'),
  gateFormSiswa: document.getElementById('gate-form-siswa'),
  
  // Modals
  modalSiswa: document.getElementById('modal-siswa'),
  closeSiswaModal: document.getElementById('close-siswa-modal'),
  
  // Filters & Controls
  filterTingkat: document.getElementById('filter-tingkat'),
  filterSubkelas: document.getElementById('filter-subkelas'),
  searchSiswa: document.getElementById('search-siswa'),
  tbodySiswa: document.getElementById('tbody-siswa'),
  btnAddSiswa: document.getElementById('btn-add-siswa'),
  
  // Absensi Controls
  absensiSelectKelas: document.getElementById('absensi-select-kelas'),
  absensiDate: document.getElementById('absensi-date'),
  tbodyAbsensi: document.getElementById('tbody-absensi'),
  btnAbsensiAllHadir: document.getElementById('btn-absensi-all-hadir'),
  btnSaveAbsensi: document.getElementById('btn-save-absensi'),
  
  // Nilai Controls
  nilaiSelectKelas: document.getElementById('nilai-select-kelas'),
  nilaiSelectMatkul: document.getElementById('nilai-select-matkul'),
  nilaiSubtabsNav: document.getElementById('nilai-subtabs-nav'),
  theadNilai: document.getElementById('thead-nilai'),
  tbodyNilai: document.getElementById('tbody-nilai'),
  btnSaveNilai: document.getElementById('btn-save-nilai'),

  // Portal Siswa Controls
  portalSelectPeriode: document.getElementById('portal-select-periode'),
  portalPeriodBadge: document.getElementById('portal-period-badge'),

  // Leaderboard Selectors
  leaderboardSelectKelas: document.getElementById('leaderboard-select-kelas'),
  
  // Profile View Elements
  formUpdateProfile: document.getElementById('form-update-profile'),
  profileAvatarLarge: document.getElementById('profile-avatar-large'),
  profileDisplayName: document.getElementById('profile-display-name'),
  profileDisplayRole: document.getElementById('profile-display-role'),
  profileDisplayId: document.getElementById('profile-display-id'),
  profileInputNama: document.getElementById('profile-input-nama'),
  profileInputUser: document.getElementById('profile-input-user'),
  profilePassOld: document.getElementById('profile-pass-old'),
  profilePassNew: document.getElementById('profile-pass-new'),
  profilePassConfirm: document.getElementById('profile-pass-confirm'),

  // GSheets & Data Reset & Sync
  gsheetsUrlInput: document.getElementById('gsheets-url-input'),
  btnSaveGsheetsUrl: document.getElementById('btn-save-gsheets-url'),
  btnTestGsheets: document.getElementById('btn-test-gsheets-connection'),
  btnSyncGsheetsNow: document.getElementById('btn-sync-gsheets-now'),
  btnGsheetsQuick: document.getElementById('btn-gsheets-quick'),
  btnResetAllData: document.getElementById('btn-reset-all-data'),
  btnFetchGsheetsData: document.getElementById('btn-fetch-gsheets-data'),
  
  views: document.querySelectorAll('.view-panel'),
  
  statTotalSiswa: document.getElementById('stat-total-siswa'),
  statPresensiRate: document.getElementById('stat-presensi-rate'),
  statAvgNilai: document.getElementById('stat-avg-nilai')
};

// CHART INSTANCES
let chartAttendanceOverview = null;
let chartAttendancePie = null;
let chartSubjectPerformance = null;

// MAIN INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
  populateClassDropdowns();
  setupEventListeners();
  
  if (state.currentUser) {
    showAppScreen();
  } else {
    showLoginGateScreen();
  }

  if (dom.absensiDate) dom.absensiDate.value = new Date().toISOString().split('T')[0];
  if (state.gsheetsUrl && dom.gsheetsUrlInput) dom.gsheetsUrlInput.value = state.gsheetsUrl;
});

// GATE LOGIN vs APP DISPLAY TOGGLES
function showLoginGateScreen() {
  dom.loginGate.style.display = 'flex';
  dom.app.style.display = 'none';
}

function showAppScreen() {
  dom.loginGate.style.display = 'none';
  dom.app.style.display = 'flex';

  buildNavigationForRole();
  updateUserUI();

  if (state.currentUser.role === 'admin') {
    switchView('dashboard');
  } else {
    switchView('student-portal');
  }
}

// CLASS DROPDOWN GENERATOR (1A TO 6E FOR INPUT FORMS)
function populateClassDropdowns() {
  const classes = [];
  for (let i = 1; i <= 6; i++) {
    ['A', 'B', 'C', 'D', 'E'].forEach(sub => {
      classes.push(`${i}${sub}`);
    });
  }

  [dom.absensiSelectKelas, dom.nilaiSelectKelas].forEach(select => {
    if (!select) return;
    select.innerHTML = classes.map(c => `<option value="${c}">Kelas ${c}</option>`).join('');
  });
}

// ROLE-BASED DYNAMIC NAVIGATION BUILDER
function buildNavigationForRole() {
  if (!state.currentUser) return;

  if (state.currentUser.role === 'admin') {
    dom.mainNavMenu.innerHTML = `
      <div class="nav-section-label">OVERVIEW</div>
      <button class="nav-item active" data-view="dashboard">
        <i class="fa-solid fa-chart-pie"></i> Dashboard
      </button>
      <button class="nav-item" data-view="absensi">
        <i class="fa-solid fa-clipboard-user"></i> Absensi Siswa
      </button>
      <button class="nav-item" data-view="nilai">
        <i class="fa-solid fa-file-pen"></i> Input Nilai Harian
      </button>
      
      <div class="nav-section-label">DATA & ANALYTICS</div>
      <button class="nav-item" data-view="siswa">
        <i class="fa-solid fa-users"></i> Master Data Siswa
      </button>
      <button class="nav-item" data-view="analytics">
        <i class="fa-solid fa-chart-line"></i> Diagram & Prestasi
      </button>

      <div class="nav-section-label">SETTINGS</div>
      <button class="nav-item" data-view="profile">
        <i class="fa-solid fa-user-gear"></i> Profil Saya
      </button>
      <button class="nav-item" data-view="gsheets">
        <i class="fa-solid fa-table-cells"></i> Integrasi Spreadsheet
      </button>
    `;
  } else if (state.currentUser.role === 'siswa') {
    dom.mainNavMenu.innerHTML = `
      <div class="nav-section-label">PORTAL SISWA</div>
      <button class="nav-item active" data-view="student-portal">
        <i class="fa-solid fa-id-card"></i> Rapor & Nilai Saya
      </button>
      <button class="nav-item" data-view="analytics">
        <i class="fa-solid fa-trophy"></i> Diagram & Prestasi
      </button>

      <div class="nav-section-label">SETTINGS</div>
      <button class="nav-item" data-view="profile">
        <i class="fa-solid fa-user-gear"></i> Profil Saya
      </button>
    `;
  }

  const navItems = dom.mainNavMenu.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const view = item.getAttribute('data-view');
      switchView(view);
      if (window.innerWidth <= 992) {
        dom.sidebar.classList.remove('mobile-open');
      }
    });
  });
}

// ROUTING & VIEW SWITCHER
function switchView(viewName) {
  state.currentView = viewName;
  
  const navItems = dom.mainNavMenu.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.classList.toggle('active', item.getAttribute('data-view') === viewName);
  });

  dom.views.forEach(panel => {
    panel.classList.toggle('active', panel.id === `view-${viewName}`);
  });

  if (dom.sidebar) dom.sidebar.classList.remove('mobile-open');
  if (dom.sidebarOverlay) dom.sidebarOverlay.classList.remove('active');

  renderCurrentView();
}

function renderCurrentView() {
  switch (state.currentView) {
    case 'dashboard':
      renderDashboard();
      break;
    case 'siswa':
      renderSiswaTable();
      break;
    case 'absensi':
      renderAbsensiTable();
      break;
    case 'nilai':
      renderNilaiTable();
      break;
    case 'analytics':
      renderAnalyticsCharts();
      break;
    case 'student-portal':
      renderStudentPortal();
      break;
    case 'profile':
      renderProfilePage();
      break;
    case 'gsheets':
      break;
  }
}

// ----------------------------------------------------
// GRADE DATA MODEL HELPER & DYNAMIC 2-PERIOD CALCULATORS
// ----------------------------------------------------
function getGradeObject(nis, matkul) {
  if (!state.grades[nis]) state.grades[nis] = {};
  if (!state.grades[nis][matkul]) {
    state.grades[nis][matkul] = {
      th1: 0, th2: 0, th3: 0, th4: 0, th5: 0,
      tk1: 0, tk2: 0,
      uh1: 0, uh2: 0, uh3: 0, uh4: 0,
      uts: 0, uas: 0
    };
  }
  const g = state.grades[nis][matkul];
  if (typeof g.tugas === 'number' && typeof g.th1 === 'undefined') {
    g.th1 = g.tugas; g.th2 = g.tugas; g.th3 = g.tugas; g.th4 = g.tugas; g.th5 = g.tugas;
    g.tk1 = g.tugas; g.tk2 = g.tugas;
    g.uh1 = g.ulangan || 0; g.uh2 = g.ulangan || 0; g.uh3 = g.ulangan || 0; g.uh4 = g.ulangan || 0;
  }
  return g;
}

function calcAvgTH(g) {
  return parseFloat(((g.th1 + g.th2 + g.th3 + g.th4 + g.th5) / 5).toFixed(1));
}

function calcAvgTK(g) {
  return parseFloat(((g.tk1 + g.tk2) / 2).toFixed(1));
}

function calcAvgUH(g) {
  return parseFloat(((g.uh1 + g.uh2 + g.uh3 + g.uh4) / 4).toFixed(1));
}

function calcAvgTugasTotal(g) {
  return parseFloat(((calcAvgTH(g) * 0.5) + (calcAvgTK(g) * 0.5)).toFixed(1));
}

// DYNAMIC 2-PERIOD FINAL GRADE CALCULATOR
function calculateFinalGrade(g, mode = state.currentPeriode) {
  if (!g) return 0;
  const avgTugas = calcAvgTugasTotal(g);
  const avgUH = calcAvgUH(g);
  const uts = g.uts || 0;
  const uas = g.uas || 0;

  let isUasPeriod = (uas > 0);
  if (mode === 'uts') isUasPeriod = false;
  if (mode === 'uas') isUasPeriod = true;

  if (!isUasPeriod) {
    // Periode 1: Tengah Semester (Pasca UTS) -> 40% Tugas + 30% UH + 30% UTS
    return parseFloat(((avgTugas * 0.40) + (avgUH * 0.30) + (uts * 0.30)).toFixed(1));
  } else {
    // Periode 2: Akhir Semester (Pasca UAS) -> 20% Tugas + 20% UH + 30% UTS + 30% UAS
    return parseFloat(((avgTugas * 0.20) + (avgUH * 0.20) + (uts * 0.30) + (uas * 0.30)).toFixed(1));
  }
}

// ----------------------------------------------------
// 1. DASHBOARD VIEW RENDERER
// ----------------------------------------------------
function renderDashboard() {
  if (dom.statTotalSiswa) dom.statTotalSiswa.innerText = `${state.students.length} Siswa`;

  const today = new Date().toISOString().split('T')[0];
  const todayAtt = state.attendance[today] || {};
  const attValues = Object.values(todayAtt);
  const hadirCount = attValues.filter(v => v === 'Hadir').length;
  const rate = attValues.length > 0 ? ((hadirCount / attValues.length) * 100).toFixed(0) : '0';
  if (dom.statPresensiRate) dom.statPresensiRate.innerText = state.students.length > 0 ? `${rate}% Hadir` : '0%';

  let totalGradeSum = 0;
  let count = 0;
  state.students.forEach(s => {
    const studentGrades = state.grades[s.nis];
    if (studentGrades) {
      Object.values(studentGrades).forEach(m => {
        const finalScore = calculateFinalGrade(m);
        totalGradeSum += finalScore;
        count++;
      });
    }
  });
  const avgGrade = count > 0 ? (totalGradeSum / count).toFixed(1) : '0.0';
  if (dom.statAvgNilai) dom.statAvgNilai.innerText = avgGrade;

  renderAttendanceOverviewChart();
  renderRightWidgetStudentList();
}

function renderAttendanceOverviewChart() {
  const ctx = document.getElementById('chart-attendance-overview');
  if (!ctx) return;

  const classLabels = ['Kelas 1', 'Kelas 2', 'Kelas 3', 'Kelas 4', 'Kelas 5', 'Kelas 6'];
  const dataHadir = [1, 2, 3, 4, 5, 6].map(t => {
    const tStudents = state.students.filter(s => String(s.tingkat) === String(t));
    if (tStudents.length === 0) return 0;
    let sumRate = 0;
    tStudents.forEach(s => {
      sumRate += parseFloat(getStudentSingleStats(s.nis).attRate);
    });
    return (sumRate / tStudents.length).toFixed(0);
  });

  if (chartAttendanceOverview) chartAttendanceOverview.destroy();

  chartAttendanceOverview = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: classLabels,
      datasets: [{
        label: 'Persentase Kehadiran (%)',
        data: dataHadir,
        backgroundColor: '#9b1b30',
        borderRadius: 8,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { beginAtZero: true, max: 100 }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}

// ----------------------------------------------------
// 2. DATA SISWA TABLE RENDERER
// ----------------------------------------------------
function renderSiswaTable() {
  const tingkatFilter = dom.filterTingkat ? dom.filterTingkat.value : 'ALL';
  const subkelasFilter = dom.filterSubkelas ? dom.filterSubkelas.value : 'ALL';
  const query = dom.searchSiswa ? dom.searchSiswa.value.toLowerCase().trim() : '';

  let filtered = state.students.filter(s => {
    const matchTingkat = (tingkatFilter === 'ALL' || s.tingkat === tingkatFilter);
    const matchSubkelas = (subkelasFilter === 'ALL' || s.subkelas === subkelasFilter);
    const matchQuery = s.nama.toLowerCase().includes(query) || s.nis.includes(query);
    return matchTingkat && matchSubkelas && matchQuery;
  });

  if (filtered.length === 0) {
    dom.tbodySiswa.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-secondary); padding: 32px; font-weight: 600;">Belum ada data siswa. Klik "+ Tambah Siswa Baru" atau "Tarik Data dari Spreadsheet".</td></tr>`;
    return;
  }

  dom.tbodySiswa.innerHTML = filtered.map(s => {
    const stats = getStudentSingleStats(s.nis);
    return `
      <tr>
        <td><strong>${s.nis}</strong></td>
        <td>${escapeHtml(s.nama)}</td>
        <td><span class="badge badge-dark">Kelas ${s.tingkat}${s.subkelas}</span></td>
        <td>${s.gender === 'L' ? 'Laki-laki' : 'Perempuan'}</td>
        <td><span class="badge badge-tokopedia">${stats.attRate}%</span></td>
        <td><strong>${stats.avgScore}</strong></td>
        <td>
          ${state.currentUser.role === 'admin' ? `
            <button class="btn btn-secondary btn-sm" onclick="editSiswa('${s.nis}')" title="Edit">
              <i class="fa-solid fa-pen"></i>
            </button>
            <button class="btn btn-danger btn-sm" onclick="deleteSiswa('${s.nis}')" title="Hapus">
              <i class="fa-solid fa-trash"></i>
            </button>
          ` : `<span style="color: var(--text-secondary); font-size: 12px;">Read-only</span>`}
        </td>
      </tr>
    `;
  }).join('');
}

// ----------------------------------------------------
// 3. INPUT ABSENSI TABLE RENDERER
// ----------------------------------------------------
function renderAbsensiTable() {
  const targetClass = dom.absensiSelectKelas ? dom.absensiSelectKelas.value : '1A';
  const date = dom.absensiDate ? dom.absensiDate.value : new Date().toISOString().split('T')[0];

  if (!state.attendance[date]) state.attendance[date] = {};

  const classStudents = state.students.filter(s => `${s.tingkat}${s.subkelas}` === targetClass);

  if (classStudents.length === 0) {
    dom.tbodyAbsensi.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-secondary); padding: 32px; font-weight: 600;">Belum ada siswa terdaftar di Kelas ${targetClass}.</td></tr>`;
    return;
  }

  dom.tbodyAbsensi.innerHTML = classStudents.map((s, idx) => {
    const currentStatus = state.attendance[date][s.nis] || 'Hadir';
    return `
      <tr>
        <td>${idx + 1}</td>
        <td><strong>${s.nis}</strong></td>
        <td>${escapeHtml(s.nama)}</td>
        <td><span class="badge badge-dark">Kelas ${s.tingkat}${s.subkelas}</span></td>
        <td style="text-align: center;">
          <div class="attendance-options" style="justify-content: center;">
            <button type="button" class="att-btn ${currentStatus === 'Hadir' ? 'active-hadir' : ''}" onclick="setAbsensiStatus('${date}', '${s.nis}', 'Hadir')">Hadir</button>
            <button type="button" class="att-btn ${currentStatus === 'Izin' ? 'active-izin' : ''}" onclick="setAbsensiStatus('${date}', '${s.nis}', 'Izin')">Izin</button>
            <button type="button" class="att-btn ${currentStatus === 'Sakit' ? 'active-sakit' : ''}" onclick="setAbsensiStatus('${date}', '${s.nis}', 'Sakit')">Sakit</button>
            <button type="button" class="att-btn ${currentStatus === 'Alpa' ? 'active-alpa' : ''}" onclick="setAbsensiStatus('${date}', '${s.nis}', 'Alpa')">Alpa</button>
          </div>
        </td>
        <td>
          <input type="text" class="form-control form-control-sm" style="font-size: 12px; padding: 4px 8px;" placeholder="Catatan opsional...">
        </td>
      </tr>
    `;
  }).join('');
}

// DEBOUNCED AUTO SYNC HELPER
let syncTimers = {};
function triggerAutoSync(dataType) {
  if (!state.gsheetsUrl) return;
  if (syncTimers[dataType]) clearTimeout(syncTimers[dataType]);
  syncTimers[dataType] = setTimeout(() => {
    syncToGoogleSheets(dataType);
  }, 1200);
}

window.setAbsensiStatus = function(date, nis, status) {
  if (state.currentUser && state.currentUser.role !== 'admin') {
    showToast('Akses Ditolak: Hanya Guru/Admin yang dapat mengisi presensi!', 'danger');
    return;
  }

  if (!date) date = dom.absensiDate ? dom.absensiDate.value : new Date().toISOString().split('T')[0];
  if (!state.attendance[date]) state.attendance[date] = {};
  
  state.attendance[date][nis] = status;

  // Immediately save to local storage
  localStorage.setItem('SD_ATTENDANCE', JSON.stringify(state.attendance));

  // Re-render UI table
  renderAbsensiTable();

  // Auto-sync to Google Sheets
  triggerAutoSync('Absensi');
};

// ----------------------------------------------------
// 4. INPUT NILAI TABLE RENDERER (5 MINI SUB-DASHBOARDS)
// ----------------------------------------------------
function renderNilaiTable() {
  const targetClass = dom.nilaiSelectKelas ? dom.nilaiSelectKelas.value : '1A';
  const matkul = dom.nilaiSelectMatkul ? dom.nilaiSelectMatkul.value : 'matematika';

  const classStudents = state.students.filter(s => `${s.tingkat}${s.subkelas}` === targetClass);

  if (classStudents.length === 0) {
    if (dom.theadNilai) dom.theadNilai.innerHTML = `<tr><th>NIS</th><th>Nama Siswa</th></tr>`;
    dom.tbodyNilai.innerHTML = `<tr><td colspan="8" style="text-align: center; color: var(--text-secondary); padding: 32px; font-weight: 600;">Belum ada siswa terdaftar di Kelas ${targetClass}.</td></tr>`;
    return;
  }

  const subtab = state.currentNilaiSubtab;

  if (subtab === 'th') {
    dom.theadNilai.innerHTML = `
      <tr>
        <th>NIS</th>
        <th>Nama Siswa</th>
        <th style="text-align: center;">Tugas Harian 1</th>
        <th style="text-align: center;">TH 2</th>
        <th style="text-align: center;">TH 3</th>
        <th style="text-align: center;">TH 4</th>
        <th style="text-align: center;">TH 5</th>
        <th style="text-align: center;">Rata-Rata TH</th>
      </tr>
    `;
  } else if (subtab === 'tk') {
    dom.theadNilai.innerHTML = `
      <tr>
        <th>NIS</th>
        <th>Nama Siswa</th>
        <th style="text-align: center;">Tugas Kelompok 1</th>
        <th style="text-align: center;">Tugas Kelompok 2</th>
        <th style="text-align: center;">Rata-Rata TK</th>
      </tr>
    `;
  } else if (subtab === 'uh') {
    dom.theadNilai.innerHTML = `
      <tr>
        <th>NIS</th>
        <th>Nama Siswa</th>
        <th style="text-align: center;">UH 1 (Bulan 1)</th>
        <th style="text-align: center;">UH 2 (Bulan 2)</th>
        <th style="text-align: center;">UH 3 (Bulan 3)</th>
        <th style="text-align: center;">UH 4 (Bulan 4)</th>
        <th style="text-align: center;">Rata-Rata UH</th>
      </tr>
    `;
  } else if (subtab === 'ujian') {
    dom.theadNilai.innerHTML = `
      <tr>
        <th>NIS</th>
        <th>Nama Siswa</th>
        <th style="text-align: center;">UTS (Pertengahan Semester)</th>
        <th style="text-align: center;">UAS (Akhir Semester)</th>
        <th style="text-align: center;">Predikat Sementara</th>
      </tr>
    `;
  } else if (subtab === 'rekap') {
    dom.theadNilai.innerHTML = `
      <tr>
        <th>NIS</th>
        <th>Nama Siswa</th>
        <th style="text-align: center;">Rata TH (5x)</th>
        <th style="text-align: center;">Rata TK (2x)</th>
        <th style="text-align: center;">Rata UH (4x)</th>
        <th style="text-align: center;">UTS (30%)</th>
        <th style="text-align: center;">UAS (30%)</th>
        <th style="text-align: center;">Nilai Rapor (Dinamis)</th>
        <th style="text-align: center;">Status Rapor</th>
      </tr>
    `;
  }

  dom.tbodyNilai.innerHTML = classStudents.map(s => {
    const g = getGradeObject(s.nis, matkul);
    const avgTH = calcAvgTH(g);
    const avgTK = calcAvgTK(g);
    const avgUH = calcAvgUH(g);
    const finalScore = calculateFinalGrade(g);
    const isUasActive = (g.uas > 0);
    const pred = getPredicate(finalScore);

    if (subtab === 'th') {
      return `
        <tr>
          <td><strong>${s.nis}</strong></td>
          <td>${escapeHtml(s.nama)}</td>
          <td style="text-align: center;"><input type="number" min="0" max="100" class="form-control score-input" value="${g.th1}" onchange="updateSubScore('${s.nis}', '${matkul}', 'th1', this.value)"></td>
          <td style="text-align: center;"><input type="number" min="0" max="100" class="form-control score-input" value="${g.th2}" onchange="updateSubScore('${s.nis}', '${matkul}', 'th2', this.value)"></td>
          <td style="text-align: center;"><input type="number" min="0" max="100" class="form-control score-input" value="${g.th3}" onchange="updateSubScore('${s.nis}', '${matkul}', 'th3', this.value)"></td>
          <td style="text-align: center;"><input type="number" min="0" max="100" class="form-control score-input" value="${g.th4}" onchange="updateSubScore('${s.nis}', '${matkul}', 'th4', this.value)"></td>
          <td style="text-align: center;"><input type="number" min="0" max="100" class="form-control score-input" value="${g.th5}" onchange="updateSubScore('${s.nis}', '${matkul}', 'th5', this.value)"></td>
          <td style="text-align: center;"><strong style="color: var(--primary); font-size: 15px;">${avgTH}</strong></td>
        </tr>
      `;
    } else if (subtab === 'tk') {
      return `
        <tr>
          <td><strong>${s.nis}</strong></td>
          <td>${escapeHtml(s.nama)}</td>
          <td style="text-align: center;"><input type="number" min="0" max="100" class="form-control score-input" value="${g.tk1}" onchange="updateSubScore('${s.nis}', '${matkul}', 'tk1', this.value)"></td>
          <td style="text-align: center;"><input type="number" min="0" max="100" class="form-control score-input" value="${g.tk2}" onchange="updateSubScore('${s.nis}', '${matkul}', 'tk2', this.value)"></td>
          <td style="text-align: center;"><strong style="color: var(--primary); font-size: 15px;">${avgTK}</strong></td>
        </tr>
      `;
    } else if (subtab === 'uh') {
      return `
        <tr>
          <td><strong>${s.nis}</strong></td>
          <td>${escapeHtml(s.nama)}</td>
          <td style="text-align: center;"><input type="number" min="0" max="100" class="form-control score-input" value="${g.uh1}" onchange="updateSubScore('${s.nis}', '${matkul}', 'uh1', this.value)"></td>
          <td style="text-align: center;"><input type="number" min="0" max="100" class="form-control score-input" value="${g.uh2}" onchange="updateSubScore('${s.nis}', '${matkul}', 'uh2', this.value)"></td>
          <td style="text-align: center;"><input type="number" min="0" max="100" class="form-control score-input" value="${g.uh3}" onchange="updateSubScore('${s.nis}', '${matkul}', 'uh3', this.value)"></td>
          <td style="text-align: center;"><input type="number" min="0" max="100" class="form-control score-input" value="${g.uh4}" onchange="updateSubScore('${s.nis}', '${matkul}', 'uh4', this.value)"></td>
          <td style="text-align: center;"><strong style="color: var(--primary); font-size: 15px;">${avgUH}</strong></td>
        </tr>
      `;
    } else if (subtab === 'ujian') {
      return `
        <tr>
          <td><strong>${s.nis}</strong></td>
          <td>${escapeHtml(s.nama)}</td>
          <td style="text-align: center;"><input type="number" min="0" max="100" class="form-control score-input" value="${g.uts}" onchange="updateSubScore('${s.nis}', '${matkul}', 'uts', this.value)"></td>
          <td style="text-align: center;"><input type="number" min="0" max="100" class="form-control score-input" value="${g.uas}" onchange="updateSubScore('${s.nis}', '${matkul}', 'uas', this.value)"></td>
          <td style="text-align: center;"><span class="badge ${pred.color}">${pred.label}</span></td>
        </tr>
      `;
    } else if (subtab === 'rekap') {
      return `
        <tr>
          <td><strong>${s.nis}</strong></td>
          <td>${escapeHtml(s.nama)}</td>
          <td style="text-align: center;">${avgTH}</td>
          <td style="text-align: center;">${avgTK}</td>
          <td style="text-align: center;">${avgUH}</td>
          <td style="text-align: center;">${g.uts}</td>
          <td style="text-align: center;">${g.uas > 0 ? g.uas : '-'}</td>
          <td style="text-align: center;"><strong style="color: var(--primary); font-size: 16px;">${finalScore}</strong></td>
          <td style="text-align: center;"><span class="badge ${isUasActive ? 'badge-maroon' : 'badge-tokopedia'}">${isUasActive ? '🎓 Pasca UAS' : '📌 Pasca UTS'}</span></td>
        </tr>
      `;
    }
  }).join('');
}

function updateSubScore(nis, matkul, field, value) {
  if (state.currentUser.role !== 'admin') {
    showToast('Akses Ditolak: Hanya Guru/Admin yang dapat mengisi nilai!', 'danger');
    return;
  }
  const val = Math.min(100, Math.max(0, parseFloat(value) || 0));
  const g = getGradeObject(nis, matkul);
  g[field] = val;
  renderNilaiTable();
}

// ----------------------------------------------------
// 5. DIAGRAM & ANALYTICS CHARTS
// ----------------------------------------------------
function renderAnalyticsCharts() {
  const ctxPie = document.getElementById('chart-attendance-pie');
  if (ctxPie) {
    if (chartAttendancePie) chartAttendancePie.destroy();
    
    let totalHadir = 0, totalIzin = 0, totalSakit = 0, totalAlpa = 0;
    Object.values(state.attendance).forEach(dayRecord => {
      Object.values(dayRecord).forEach(st => {
        if (st === 'Hadir') totalHadir++;
        if (st === 'Izin') totalIzin++;
        if (st === 'Sakit') totalSakit++;
        if (st === 'Alpa') totalAlpa++;
      });
    });

    chartAttendancePie = new Chart(ctxPie, {
      type: 'doughnut',
      data: {
        labels: ['Hadir', 'Izin', 'Sakit', 'Alpa'],
        datasets: [{
          data: [totalHadir || 0, totalIzin || 0, totalSakit || 0, totalAlpa || 0],
          backgroundColor: ['#10b981', '#0284c7', '#f59e0b', '#ef4444']
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });
  }

  const ctxSubject = document.getElementById('chart-subject-performance');
  if (ctxSubject) {
    if (chartSubjectPerformance) chartSubjectPerformance.destroy();

    const subjects = ['Matematika', 'B. Indonesia', 'IPA', 'IPS', 'PPKn', 'B. Inggris', 'SBdP', 'PJOK'];
    const subjectKeys = ['matematika', 'indonesia', 'ipa', 'ips', 'ppkn', 'inggris', 'sbdp', 'pjok'];

    const avgScores = subjectKeys.map(key => {
      let sum = 0, c = 0;
      state.students.forEach(s => {
        if (state.grades[s.nis] && state.grades[s.nis][key]) {
          const g = getGradeObject(s.nis, key);
          sum += calculateFinalGrade(g);
          c++;
        }
      });
      return c > 0 ? (sum / c).toFixed(1) : 0;
    });

    chartSubjectPerformance = new Chart(ctxSubject, {
      type: 'bar',
      data: {
        labels: subjects,
        datasets: [{
          label: 'Rata-rata Nilai',
          data: avgScores,
          backgroundColor: '#9b1b30',
          borderRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { y: { min: 0, max: 100 } }
      }
    });
  }

  const targetTingkat = dom.leaderboardSelectKelas ? dom.leaderboardSelectKelas.value : '1';
  const leaderboardTbody = document.getElementById('tbody-achievement-leaderboard');
  if (leaderboardTbody) {
    const gradeRankings = getStudentRankings(targetTingkat);
    if (gradeRankings.length === 0) {
      leaderboardTbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-secondary); padding: 32px; font-weight: 600;">Belum ada data siswa di Kelas ${targetTingkat}.</td></tr>`;
    } else {
      leaderboardTbody.innerHTML = gradeRankings.map((s, idx) => `
        <tr>
          <td><strong>#${idx + 1}</strong></td>
          <td>${s.nis}</td>
          <td><strong>${escapeHtml(s.nama)}</strong></td>
          <td><span class="badge badge-dark">Kelas ${s.tingkat}${s.subkelas}</span></td>
          <td><span class="badge badge-tokopedia">${s.attRate}%</span></td>
          <td><strong style="color: var(--primary);">${s.avgScore}</strong></td>
          <td><span class="badge ${idx < 3 ? 'badge-tokopedia' : 'badge-info'}">${idx === 0 ? `🥇 Juara 1 (Kelas ${s.tingkat})` : idx === 1 ? `🥈 Juara 2 (Kelas ${s.tingkat})` : idx === 2 ? `🥉 Juara 3 (Kelas ${s.tingkat})` : 'Baik'}</span></td>
        </tr>
      `).join('');
    }
  }
}

// ----------------------------------------------------
// 6. STUDENT PORTAL (DYNAMIC 2-PERIOD RAPOR SISWA)
// ----------------------------------------------------
function renderStudentPortal() {
  if (state.currentUser.role !== 'siswa') return;

  const nis = state.currentUser.nis;
  const student = state.students.find(s => s.nis === nis);
  if (!student) return;

  document.getElementById('portal-student-name').innerText = student.nama;
  document.getElementById('portal-student-meta').innerText = `NIS: ${student.nis} | Kelas: ${student.tingkat}${student.subkelas}`;

  const selectedPeriodMode = dom.portalSelectPeriode ? dom.portalSelectPeriode.value : 'auto';

  // Determine active period
  let isUasActive = false;
  const sampleGrade = state.grades[nis] ? Object.values(state.grades[nis])[0] : null;
  if (sampleGrade && sampleGrade.uas > 0) isUasActive = true;
  if (selectedPeriodMode === 'uts') isUasActive = false;
  if (selectedPeriodMode === 'uas') isUasActive = true;

  if (dom.portalPeriodBadge) {
    if (isUasActive) {
      dom.portalPeriodBadge.innerText = '🎓 Rapor Akhir Semester (Pasca UAS)';
      dom.portalPeriodBadge.className = 'badge badge-maroon';
    } else {
      dom.portalPeriodBadge.innerText = '📌 Rapor Tengah Semester (Pasca UTS)';
      dom.portalPeriodBadge.className = 'badge badge-tokopedia';
    }
  }

  const stats = getStudentSingleStats(student.nis);
  document.getElementById('portal-att-rate').innerText = `${stats.attRate}%`;
  document.getElementById('portal-avg-score').innerText = stats.avgScore;

  const gradeRankings = getStudentRankings(student.tingkat);
  const rankIdx = gradeRankings.findIndex(r => r.nis === student.nis);
  document.getElementById('portal-rank').innerText = rankIdx !== -1 ? `Juara ${rankIdx + 1} (Kelas ${student.tingkat})` : '-';

  const subjectsMap = {
    matematika: 'Matematika',
    indonesia: 'Bahasa Indonesia',
    ipa: 'IPA (Ilmu Pengetahuan Alam)',
    ips: 'IPS (Ilmu Pengetahuan Sosial)',
    ppkn: 'PPKn',
    inggris: 'Bahasa Inggris',
    sbdp: 'SBdP (Seni Budaya & Prakarya)',
    pjok: 'PJOK (Pendidikan Jasmani)'
  };

  const tbody = document.getElementById('portal-scores-tbody');

  tbody.innerHTML = Object.keys(subjectsMap).map(key => {
    const g = getGradeObject(student.nis, key);
    const avgTH = calcAvgTH(g);
    const avgTK = calcAvgTK(g);
    const avgUH = calcAvgUH(g);
    const finalScore = calculateFinalGrade(g, selectedPeriodMode);
    const pred = getPredicate(finalScore);

    return `
      <tr>
        <td><strong>${subjectsMap[key]}</strong></td>
        <td>TH: ${avgTH} | TK: ${avgTK}</td>
        <td>Rata UH: ${avgUH}</td>
        <td>${g.uts}</td>
        <td>${g.uas > 0 ? g.uas : '<span style="color: var(--text-secondary); font-size: 12px;">(Belum Ada)</span>'}</td>
        <td><strong style="color: var(--primary); font-size: 15px;">${finalScore}</strong></td>
        <td><span class="badge ${pred.color}">${pred.label}</span></td>
      </tr>
    `;
  }).join('');
}

// ----------------------------------------------------
// 7. DEDICATED PROFILE PAGE RENDERER
// ----------------------------------------------------
function renderProfilePage() {
  if (!state.currentUser) return;

  const isSiswa = state.currentUser.role === 'siswa';
  const initialChar = state.currentUser.name.charAt(0).toUpperCase();

  if (dom.profileAvatarLarge) dom.profileAvatarLarge.innerText = initialChar;
  if (dom.profileDisplayName) dom.profileDisplayName.innerText = state.currentUser.name;
  if (dom.profileDisplayRole) dom.profileDisplayRole.innerText = isSiswa ? `Siswa Kelas ${state.currentUser.tingkat}${state.currentUser.subkelas}` : 'Administrator / Guru';
  if (dom.profileDisplayId) dom.profileDisplayId.innerText = isSiswa ? `NIS: ${state.currentUser.nis}` : 'ID: admin123';

  if (dom.profileInputNama) dom.profileInputNama.value = state.currentUser.name;
  if (dom.profileInputUser) dom.profileInputUser.value = isSiswa ? state.currentUser.nis : 'admin123';

  if (dom.profilePassOld) dom.profilePassOld.value = '';
  if (dom.profilePassNew) dom.profilePassNew.value = '';
  if (dom.profilePassConfirm) dom.profilePassConfirm.value = '';
}

// RIGHT COLUMN WIDGETS RENDERER
function renderRightWidgetStudentList() {
  if (!dom.rightWidgetStudentList) return;

  const topStudents = getStudentRankings().slice(0, 3);
  if (topStudents.length === 0) {
    dom.rightWidgetStudentList.innerHTML = `<div style="font-size: 12px; color: var(--text-secondary); text-align: center;">Belum ada data siswa berprestasi.</div>`;
    return;
  }

  dom.rightWidgetStudentList.innerHTML = topStudents.map(s => `
    <div class="widget-list-item">
      <div class="widget-user-left">
        <div class="widget-avatar">${s.nama.charAt(0).toUpperCase()}</div>
        <div class="widget-user-info">
          <h5>${escapeHtml(s.nama)}</h5>
          <p>Kelas ${s.tingkat}${s.subkelas} | Rata-rata ${s.avgScore}</p>
        </div>
      </div>
      <button class="btn-follow-pill" onclick="switchView('siswa')">Detail</button>
    </div>
  `).join('');
}

// HELPER CALCULATIONS
function getPredicate(score) {
  if (score >= 90) return { label: 'A (Sangat Baik)', color: 'badge-tokopedia' };
  if (score >= 80) return { label: 'B (Baik)', color: 'badge-info' };
  if (score >= 70) return { label: 'C (Cukup)', color: 'badge-warning' };
  if (score > 0) return { label: 'D (Kurang)', color: 'badge-danger' };
  return { label: '- (Belum Diisi)', color: 'badge-secondary' };
}

function getStudentSingleStats(nis) {
  let totalDays = 0, hadirDays = 0;
  Object.values(state.attendance).forEach(day => {
    if (day[nis]) {
      totalDays++;
      if (day[nis] === 'Hadir') hadirDays++;
    }
  });
  const attRate = totalDays > 0 ? ((hadirDays / totalDays) * 100).toFixed(0) : '0';

  const sGrades = state.grades[nis] || {};
  const scores = Object.values(sGrades).map(m => calculateFinalGrade(m));
  const avgScore = scores.length > 0 ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : '0.0';

  return { attRate, avgScore: parseFloat(avgScore) };
}

function getStudentRankings(targetTingkat) {
  let list = state.students;

  if (targetTingkat) {
    list = list.filter(s => String(s.tingkat) === String(targetTingkat));
  }

  return list.map(s => {
    const stats = getStudentSingleStats(s.nis);
    return {
      ...s,
      avgScore: stats.avgScore,
      attRate: stats.attRate
    };
  }).sort((a, b) => b.avgScore - a.avgScore);
}

// ----------------------------------------------------
// AUTHENTICATION SYSTEM & USER UI
// ----------------------------------------------------
function updateUserUI() {
  if (!state.currentUser) return;

  const initial = state.currentUser.name.charAt(0).toUpperCase();

  if (dom.userAvatar) dom.userAvatar.innerText = initial;
  if (dom.userName) dom.userName.innerText = state.currentUser.name;
  if (dom.headerDisplayName) dom.headerDisplayName.innerText = state.currentUser.name;
  if (dom.headerAvatarCircle) dom.headerAvatarCircle.innerText = initial;

  if (state.currentUser.role === 'admin') {
    if (dom.userRole) dom.userRole.innerText = 'Administrator / Guru';
    if (dom.btnAddSiswa) dom.btnAddSiswa.style.display = 'inline-flex';
    if (dom.rightGreetingName) dom.rightGreetingName.innerText = `Good Day, ${state.currentUser.name}! 👋`;
    if (dom.rightGreetingSub) dom.rightGreetingSub.innerText = 'Selamat bekerja di Portal Akademik SD Cendekia Bangsa! 🔥';
    if (dom.rightGaugeBadge) dom.rightGaugeBadge.innerText = 'Admin';
  } else if (state.currentUser.role === 'siswa') {
    if (dom.userRole) dom.userRole.innerText = `Siswa Kelas ${state.currentUser.tingkat}${state.currentUser.subkelas}`;
    if (dom.btnAddSiswa) dom.btnAddSiswa.style.display = 'none';
    if (dom.rightGreetingName) dom.rightGreetingName.innerText = `Halo, ${state.currentUser.name}! 🔥`;
    if (dom.rightGreetingSub) dom.rightGreetingSub.innerText = `Semangat belajar di Kelas ${state.currentUser.tingkat}${state.currentUser.subkelas} SD Cendekia Bangsa!`;
    const stats = getStudentSingleStats(state.currentUser.nis);
    if (dom.rightGaugeBadge) dom.rightGaugeBadge.innerText = `${stats.attRate}%`;
  }
}

// FETCH / IMPORT DATA DIRECTLY FROM GOOGLE SPREADSHEET
function fetchDataFromGoogleSheets() {
  if (!state.gsheetsUrl) {
    showToast('Simpan URL Google Apps Script Terlebih Dahulu!', 'warning');
    switchView('gsheets');
    return;
  }

  showToast('Menarik data dari Google Spreadsheet...', 'info');

  fetch(state.gsheetsUrl)
    .then(res => res.json())
    .then(json => {
      if (!json.data) {
        showToast('Format data dari Spreadsheet tidak terdeteksi.', 'danger');
        return;
      }

      let countSiswa = 0;
      let countAbs = 0;

      // 1. Tarik Data Siswa
      let studentRows = [];
      if (Array.isArray(json.data)) {
        studentRows = json.data;
      } else if (typeof json.data === 'object') {
        studentRows = json.data['Master_Database'] || json.data['Siswa'] || json.data['Sheet1'] || Object.values(json.data)[0];
      }

      if (studentRows && studentRows.length > 1) {
        const importedStudents = [];
        for (let i = 1; i < studentRows.length; i++) {
          const row = studentRows[i];
          if (row && row[0] !== undefined && row[0] !== '') {
            const nis = String(row[0]).trim();
            const nama = String(row[1] || '').trim();
            const tingkat = String(row[2] || '1').replace(/\D/g, '') || '1';
            const subkelas = String(row[3] || 'A').trim().toUpperCase() || 'A';
            const gender = String(row[4] || 'L').trim().toUpperCase() || 'L';
            const password = String(row[5] || nis).trim();

            if (nis && nama) {
              importedStudents.push({ id: nis, nis, nama, tingkat, subkelas, gender, password });
            }
          }
        }

        if (importedStudents.length > 0) {
          state.students = importedStudents;
          localStorage.setItem('SD_STUDENTS', JSON.stringify(state.students));
          countSiswa = importedStudents.length;
        }
      }

      // 2. Tarik Data Absensi (Sheet 'Absensi')
      if (typeof json.data === 'object' && json.data['Absensi']) {
        const absRows = json.data['Absensi'];
        if (absRows.length > 1) {
          const newAbs = {};
          for (let i = 1; i < absRows.length; i++) {
            const r = absRows[i];
            if (r && r[0] && r[1]) {
              const date = String(r[0]).trim();
              const nis = String(r[1]).trim();
              const status = String(r[4] || r[3] || 'Hadir').trim();
              if (!newAbs[date]) newAbs[date] = {};
              newAbs[date][nis] = status;
              countAbs++;
            }
          }
          if (countAbs > 0) {
            state.attendance = newAbs;
            localStorage.setItem('SD_ATTENDANCE', JSON.stringify(state.attendance));
          }
        }
      }

      showToast(`Berhasil Impor: ${countSiswa} Siswa & ${countAbs} Record Absensi dari Google Sheets!`, 'success');
      renderCurrentView();
    })
    .catch(err => {
      console.error(err);
      showToast('Gagal menarik data. Pastikan opsi "Who has access" di Apps Script diatur ke "Anyone"', 'danger');
    });
}

// EVENT LISTENERS SETUP
function setupEventListeners() {
  // Mobile Sidebar Toggles
  if (dom.mobileNavToggle) {
    dom.mobileNavToggle.addEventListener('click', () => {
      if (dom.sidebar) dom.sidebar.classList.toggle('mobile-open');
      if (dom.sidebarOverlay) dom.sidebarOverlay.classList.toggle('active');
    });
  }

  if (dom.sidebarCloseBtn) {
    dom.sidebarCloseBtn.addEventListener('click', () => {
      if (dom.sidebar) dom.sidebar.classList.remove('mobile-open');
      if (dom.sidebarOverlay) dom.sidebarOverlay.classList.remove('active');
    });
  }

  if (dom.sidebarOverlay) {
    dom.sidebarOverlay.addEventListener('click', () => {
      if (dom.sidebar) dom.sidebar.classList.remove('mobile-open');
      if (dom.sidebarOverlay) dom.sidebarOverlay.classList.remove('active');
    });
  }

  if (dom.btnHeroAction) {
    dom.btnHeroAction.addEventListener('click', () => {
      switchView('absensi');
    });
  }

  // 5 Sub-Dashboard Nav Click Handler
  if (dom.nilaiSubtabsNav) {
    const subtabBtns = dom.nilaiSubtabsNav.querySelectorAll('.subtab-btn');
    subtabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetSubtab = btn.getAttribute('data-subtab');
        state.currentNilaiSubtab = targetSubtab;

        subtabBtns.forEach(b => {
          b.classList.remove('btn-primary', 'active');
          b.classList.add('btn-secondary');
          b.style.border = 'none';
          b.style.background = 'transparent';
          b.style.color = '#555';
        });

        btn.classList.remove('btn-secondary');
        btn.classList.add('btn-primary', 'active');
        btn.style.background = '';
        btn.style.color = '#ffffff';

        renderNilaiTable();
      });
    });
  }

  // Portal Siswa Period Selector Handler
  if (dom.portalSelectPeriode) {
    dom.portalSelectPeriode.addEventListener('change', () => {
      state.currentPeriode = dom.portalSelectPeriode.value;
      renderStudentPortal();
    });
  }

  // Sidebar User Card & Header User Pill Click -> Open Profile View
  [dom.sidebarUserCard, dom.headerUserProfilePill].forEach(el => {
    if (el) {
      el.addEventListener('click', () => {
        switchView('profile');
      });
    }
  });

  dom.btnLogout.addEventListener('click', () => {
    state.currentUser = null;
    localStorage.removeItem('SD_USER');
    showLoginGateScreen();
    showToast('Berhasil keluar dari sistem!', 'info');
  });

  dom.gateTabGuru.addEventListener('click', () => {
    dom.gateTabGuru.className = 'btn btn-primary btn-sm';
    dom.gateTabSiswa.className = 'btn btn-secondary btn-sm';
    dom.gateTabSiswa.style.border = 'none';
    dom.gateTabSiswa.style.background = 'transparent';
    dom.gateTabSiswa.style.color = '#555';
    dom.gateTabGuru.style.background = '';
    dom.gateTabGuru.style.color = '#ffffff';
    dom.gateFormGuru.style.display = 'block';
    dom.gateFormSiswa.style.display = 'none';
  });

  dom.gateTabSiswa.addEventListener('click', () => {
    dom.gateTabSiswa.className = 'btn btn-primary btn-sm';
    dom.gateTabGuru.className = 'btn btn-secondary btn-sm';
    dom.gateTabGuru.style.border = 'none';
    dom.gateTabGuru.style.background = 'transparent';
    dom.gateTabGuru.style.color = '#555';
    dom.gateTabSiswa.style.background = '';
    dom.gateTabSiswa.style.color = '#ffffff';
    dom.gateFormSiswa.style.display = 'block';
    dom.gateFormGuru.style.display = 'none';
  });

  dom.gateFormGuru.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('gate-guru-user').value.trim();
    const pass = document.getElementById('gate-guru-pass').value.trim();

    if (user === 'admin123' && pass === '123') {
      state.currentUser = { role: 'admin', name: 'Guru Admin' };
      localStorage.setItem('SD_USER', JSON.stringify(state.currentUser));
      showAppScreen();
      showToast('Selamat Datang di Portal SD Cendekia Bangsa!', 'success');
    } else {
      showToast('Username atau Password Salah! (Gunakan admin123 / 123)', 'danger');
    }
  });

  dom.gateFormSiswa.addEventListener('submit', (e) => {
    e.preventDefault();
    const nis = document.getElementById('gate-siswa-nis').value.trim();
    const nama = document.getElementById('gate-siswa-nama').value.trim().toLowerCase();
    const pass = document.getElementById('gate-siswa-pass').value.trim();

    const student = state.students.find(s => 
      s.nis === nis && 
      s.nama.toLowerCase().includes(nama) && 
      ((s.password || s.nis) === pass)
    );

    if (student) {
      state.currentUser = { role: 'siswa', name: student.nama, nis: student.nis, tingkat: student.tingkat, subkelas: student.subkelas };
      localStorage.setItem('SD_USER', JSON.stringify(state.currentUser));
      showAppScreen();
      showToast(`Selamat Datang, ${student.nama}!`, 'success');
    } else {
      showToast('Data Siswa atau Password Salah! Anda juga bisa menarik data dari Spreadsheet.', 'danger');
    }
  });

  // Dedicated Profile Form Submit Handler
  if (dom.formUpdateProfile) {
    dom.formUpdateProfile.addEventListener('submit', (e) => {
      e.preventDefault();
      const newNama = dom.profileInputNama.value.trim();
      const passOld = dom.profilePassOld.value.trim();
      const passNew = dom.profilePassNew.value.trim();
      const passConfirm = dom.profilePassConfirm.value.trim();

      if (!newNama) {
        showToast('Nama Lengkap tidak boleh kosong!', 'warning');
        return;
      }

      if (state.currentUser.role === 'siswa') {
        const student = state.students.find(s => s.nis === state.currentUser.nis);
        if (student) {
          student.nama = newNama;
          state.currentUser.name = newNama;

          if (passNew || passOld) {
            const currentPass = student.password || student.nis;
            if (passOld !== currentPass) {
              showToast('Password saat ini salah!', 'danger');
              return;
            }
            if (passNew !== passConfirm) {
              showToast('Konfirmasi password baru tidak cocok!', 'warning');
              return;
            }
            if (passNew.length < 3) {
              showToast('Password minimal 3 karakter!', 'warning');
              return;
            }
            student.password = passNew;
          }

          localStorage.setItem('SD_STUDENTS', JSON.stringify(state.students));
          localStorage.setItem('SD_USER', JSON.stringify(state.currentUser));
          syncToGoogleSheets('Siswa');
        }
      } else {
        state.currentUser.name = newNama;
        localStorage.setItem('SD_USER', JSON.stringify(state.currentUser));
      }

      updateUserUI();
      renderProfilePage();
      showToast('Profil Anda berhasil diperbarui!', 'success');
    });
  }

  if (dom.leaderboardSelectKelas) {
    dom.leaderboardSelectKelas.addEventListener('change', renderAnalyticsCharts);
  }

  [dom.filterTingkat, dom.filterSubkelas].forEach(el => {
    if (el) el.addEventListener('change', renderSiswaTable);
  });
  if (dom.searchSiswa) dom.searchSiswa.addEventListener('input', renderSiswaTable);

  if (dom.absensiSelectKelas) dom.absensiSelectKelas.addEventListener('change', renderAbsensiTable);
  if (dom.absensiDate) dom.absensiDate.addEventListener('change', renderAbsensiTable);
  if (dom.nilaiSelectKelas) dom.nilaiSelectKelas.addEventListener('change', renderNilaiTable);
  if (dom.nilaiSelectMatkul) dom.nilaiSelectMatkul.addEventListener('change', renderNilaiTable);

  if (dom.btnAbsensiAllHadir) {
    dom.btnAbsensiAllHadir.addEventListener('click', () => {
      if (state.currentUser && state.currentUser.role !== 'admin') return;
      const targetClass = dom.absensiSelectKelas ? dom.absensiSelectKelas.value : '1A';
      const date = dom.absensiDate ? dom.absensiDate.value : new Date().toISOString().split('T')[0];
      if (!state.attendance[date]) state.attendance[date] = {};

      const classStudents = state.students.filter(s => `${s.tingkat}${s.subkelas}` === targetClass);
      if (classStudents.length === 0) {
        showToast(`Belum ada siswa di Kelas ${targetClass}.`, 'warning');
        return;
      }

      classStudents.forEach(s => {
        state.attendance[date][s.nis] = 'Hadir';
      });

      localStorage.setItem('SD_ATTENDANCE', JSON.stringify(state.attendance));
      renderAbsensiTable();
      showToast(`Semua siswa kelas ${targetClass} ditandai Hadir.`, 'success');
      syncToGoogleSheets('Absensi');
    });
  }

  if (dom.btnSaveAbsensi) {
    dom.btnSaveAbsensi.addEventListener('click', () => {
      const targetClass = dom.absensiSelectKelas ? dom.absensiSelectKelas.value : '1A';
      const date = dom.absensiDate ? dom.absensiDate.value : new Date().toISOString().split('T')[0];
      
      if (!state.attendance[date]) state.attendance[date] = {};

      const classStudents = state.students.filter(s => `${s.tingkat}${s.subkelas}` === targetClass);
      if (classStudents.length === 0) {
        showToast(`Belum ada siswa di Kelas ${targetClass}. Silakan tambah siswa di Master Data Siswa!`, 'warning');
        return;
      }

      classStudents.forEach(s => {
        if (!state.attendance[date][s.nis]) {
          state.attendance[date][s.nis] = 'Hadir';
        }
      });

      localStorage.setItem('SD_ATTENDANCE', JSON.stringify(state.attendance));
      renderAbsensiTable();
      showToast('Data Presensi Berhasil Disimpan & Dikirim!', 'success');
      syncToGoogleSheets('Absensi');
    });
  }

  if (dom.btnSaveNilai) {
    dom.btnSaveNilai.addEventListener('click', () => {
      localStorage.setItem('SD_GRADES', JSON.stringify(state.grades));
      showToast('Data Nilai Berhasil Disimpan!', 'success');
      syncToGoogleSheets('Nilai');
    });
  }

  if (dom.btnAddSiswa) {
    dom.btnAddSiswa.onclick = (e) => {
      e.preventDefault();
      document.getElementById('modal-siswa-title').innerText = 'Tambah Siswa Baru';
      document.getElementById('form-siswa').reset();
      document.getElementById('siswa-id').value = '';
      openModal(dom.modalSiswa);
    };
  }

  if (dom.closeSiswaModal) dom.closeSiswaModal.onclick = () => closeModal(dom.modalSiswa);

  const formSiswa = document.getElementById('form-siswa');
  if (formSiswa) {
    formSiswa.addEventListener('submit', (e) => {
      e.preventDefault();
      const nis = document.getElementById('siswa-nis').value.trim();
      const nama = document.getElementById('siswa-nama').value.trim();
      const tingkat = document.getElementById('siswa-tingkat').value;
      const subkelas = document.getElementById('siswa-subkelas').value;
      const gender = document.getElementById('siswa-gender').value;
      const customPass = document.getElementById('siswa-password').value.trim();

      const password = customPass || nis;

      const existingIndex = state.students.findIndex(s => s.nis === nis);
      if (existingIndex !== -1) {
        state.students[existingIndex] = { id: nis, nis, nama, tingkat, subkelas, gender, password };
        showToast('Data Siswa Berhasil Diperbarui!', 'success');
      } else {
        state.students.push({ id: nis, nis, nama, tingkat, subkelas, gender, password });
        showToast('Siswa Baru Berhasil Ditambahkan!', 'success');
      }

      localStorage.setItem('SD_STUDENTS', JSON.stringify(state.students));
      closeModal(dom.modalSiswa);
      renderSiswaTable();
      syncToGoogleSheets('Siswa');
    });
  }

  if (dom.btnSaveGsheetsUrl) {
    dom.btnSaveGsheetsUrl.addEventListener('click', () => {
      const url = dom.gsheetsUrlInput.value.trim();
      state.gsheetsUrl = url;
      localStorage.setItem('SD_GSHEETS_URL', url);
      if (dom.gsheetsBadge) dom.gsheetsBadge.innerText = url ? 'Cloud Connected' : 'Local Data';
      showToast('URL Google Sheets Endpoint Berhasil Disimpan!', 'success');
    });
  }

  if (dom.btnTestGsheets) {
    dom.btnTestGsheets.addEventListener('click', () => {
      if (!state.gsheetsUrl) {
        showToast('Masukkan URL Apps Script Terlebih Dahulu!', 'warning');
        return;
      }
      showToast('Menghubungkan ke Google Spreadsheet...', 'info');
      fetch(state.gsheetsUrl)
        .then(res => res.json())
        .then(data => {
          showToast('Koneksi Google Spreadsheet Berhasil (200 OK)!', 'success');
        })
        .catch(err => {
          showToast('Koneksi Gagal! Cek kembali settingan Access: Anyone di Apps Script.', 'danger');
        });
    });
  }

  if (dom.btnFetchGsheetsData) {
    dom.btnFetchGsheetsData.addEventListener('click', fetchDataFromGoogleSheets);
  }

  if (dom.btnSyncGsheetsNow || dom.btnGsheetsQuick) {
    [dom.btnSyncGsheetsNow, dom.btnGsheetsQuick].forEach(btn => {
      if (btn) {
        btn.addEventListener('click', () => {
          if (state.gsheetsUrl) {
            syncToGoogleSheets('Master_Database');
          } else {
            switchView('gsheets');
          }
        });
      }
    });
  }

  if (dom.btnResetAllData) {
    dom.btnResetAllData.addEventListener('click', () => {
      if (confirm('Apakah Anda yakin ingin mengosongkan SELURUH data siswa, absensi, dan nilai? Data yang dihapus tidak dapat dikembalikan.')) {
        state.students = [];
        state.attendance = {};
        state.grades = {};
        localStorage.removeItem('SD_STUDENTS');
        localStorage.removeItem('SD_ATTENDANCE');
        localStorage.removeItem('SD_GRADES');
        showToast('Seluruh data berhasil dikosongkan!', 'info');
        renderCurrentView();
      }
    });
  }
}

// GLOBAL EDIT / DELETE STUDENT HANDLERS
window.editSiswa = function(nis) {
  const s = state.students.find(x => x.nis === nis);
  if (!s) return;

  document.getElementById('modal-siswa-title').innerText = 'Edit Data Siswa';
  document.getElementById('siswa-id').value = s.nis;
  document.getElementById('siswa-nis').value = s.nis;
  document.getElementById('siswa-nama').value = s.nama;
  document.getElementById('siswa-tingkat').value = s.tingkat;
  document.getElementById('siswa-subkelas').value = s.subkelas;
  document.getElementById('siswa-gender').value = s.gender;
  document.getElementById('siswa-password').value = s.password || s.nis;

  openModal(dom.modalSiswa);
};

window.deleteSiswa = function(nis) {
  if (confirm(`Apakah Anda yakin ingin menghapus data siswa dengan NIS ${nis}?`)) {
    state.students = state.students.filter(s => s.nis !== nis);
    localStorage.setItem('SD_STUDENTS', JSON.stringify(state.students));
    renderSiswaTable();
    showToast('Data Siswa Telah Dihapus.', 'info');
  }
};

// GOOGLE SHEETS SYNC ENGINE (PUSH)
function syncToGoogleSheets(dataType) {
  if (!state.gsheetsUrl) {
    showToast('Data disimpan secara lokal di browser. Hubungkan URL Google Sheets Endpoint untuk sinkronisasi otomatis!', 'warning');
    return;
  }

  showToast(`Menyinkronkan Data ${dataType} ke Google Sheets...`, 'info');

  let sheetName = dataType;
  let rows = [];

  if (dataType === 'Absensi') {
    sheetName = 'Absensi';
    rows = [['Tanggal', 'NIS', 'Nama Siswa', 'Kelas', 'Status Kehadiran']];
    const dates = Object.keys(state.attendance);
    dates.forEach(date => {
      Object.keys(state.attendance[date]).forEach(nis => {
        const status = state.attendance[date][nis];
        const s = state.students.find(x => x.nis === nis);
        rows.push([
          date,
          nis,
          s ? s.nama : '',
          s ? `Kelas ${s.tingkat}${s.subkelas}` : '',
          status
        ]);
      });
    });

    if (rows.length === 1 && state.students.length > 0) {
      // Jika belum ada absensi yang dicatat, buatkan contoh dari data siswa
      const today = dom.absensiDate ? dom.absensiDate.value : new Date().toISOString().split('T')[0];
      state.students.forEach(s => {
        rows.push([today, s.nis, s.nama, `Kelas ${s.tingkat}${s.subkelas}`, state.attendance[today]?.[s.nis] || 'Hadir']);
      });
    }
  } else if (dataType === 'Nilai') {
    sheetName = 'Nilai';
    rows = [['NIS', 'Nama Siswa', 'Kelas', 'Mata Pelajaran', 'TH1', 'TH2', 'TH3', 'TH4', 'TH5', 'TK1', 'TK2', 'UH1', 'UH2', 'UH3', 'UH4', 'UTS', 'UAS', 'Nilai Rapor']];
    Object.keys(state.grades).forEach(nis => {
      const s = state.students.find(x => x.nis === nis);
      Object.keys(state.grades[nis]).forEach(matkul => {
        const g = state.grades[nis][matkul];
        rows.push([
          nis,
          s ? s.nama : '',
          s ? `Kelas ${s.tingkat}${s.subkelas}` : '',
          matkul,
          g.th1 || 0, g.th2 || 0, g.th3 || 0, g.th4 || 0, g.th5 || 0,
          g.tk1 || 0, g.tk2 || 0,
          g.uh1 || 0, g.uh2 || 0, g.uh3 || 0, g.uh4 || 0,
          g.uts || 0, g.uas || 0,
          calculateFinalGrade(g)
        ]);
      });
    });
  } else if (dataType === 'ALL') {
    syncToGoogleSheets('Master_Database');
    setTimeout(() => syncToGoogleSheets('Absensi'), 1000);
    setTimeout(() => syncToGoogleSheets('Nilai'), 2000);
    return;
  } else {
    sheetName = 'Master_Database';
    rows = [
      ['NIS', 'Nama Siswa', 'Tingkat', 'Subkelas', 'Gender', 'Password'],
      ...state.students.map(s => [s.nis, s.nama, s.tingkat, s.subkelas, s.gender, s.password || s.nis])
    ];
  }

  const payload = {
    sheetName: sheetName,
    rows: rows
  };

  fetch(state.gsheetsUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload)
  })
  .then(res => res.json())
  .then(data => {
    if (data && data.status === 'error') {
      showToast(`Gagal Kirim ke Google Sheets: ${data.message}`, 'danger');
    } else {
      showToast(`Data ${sheetName} Berhasil Terkirim ke Google Sheets!`, 'success');
    }
  })
  .catch(err => {
    console.error(err);
    showToast('Gagal Mengirim Data ke Google Sheets. Cek kembali URL Endpoint & opsi "Anyone".', 'danger');
  });
}

// MODAL UTILITIES
function openModal(modalEl) {
  if (modalEl) modalEl.classList.add('active');
}

function closeModal(modalEl) {
  if (modalEl) modalEl.classList.remove('active');
}

// TOAST UTILITY
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  const icon = type === 'success' ? 'circle-check' : type === 'danger' ? 'circle-xmark' : type === 'warning' ? 'triangle-exclamation' : 'circle-info';
  const color = type === 'success' ? '#10b981' : type === 'danger' ? '#ef4444' : type === 'warning' ? '#f59e0b' : '#9b1b30';
  
  toast.innerHTML = `<i class="fa-solid fa-${icon}" style="color: ${color}; font-size: 18px;"></i> ${escapeHtml(message)}`;
  
  dom.toastContainer.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// UTILS
function escapeHtml(text) {
  if (!text) return '';
  return text.replace(/[&<>"']/g, function(m) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
  });
}
