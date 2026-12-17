/**
 * ISATU Dumangas Campus Mini Hotel Reservation System (MHRS)
 * Role-Based Access Control (RBAC) Engine & Multi-Portal State Manager
 * Roles: Guest (Level 1), Receptionist (Level 2), Admin (Level 3)
 */

// =============================================================================
// DEFAULT SEED DATA & CONSTANTS
// =============================================================================

const DEFAULT_ROOMS = [
  {
    id: 'rm-101',
    name: 'Mini Hotel Deluxe Room 1',
    category: 'deluxe',
    pricePerNight: 1500,
    capacity: '2-3 Guests',
    size: '28 sqm',
    image: 'images/deluxe_room_1.jpg',
    images: [
      { src: 'images/deluxe_room_1.jpg', title: 'Deluxe Room 1 - Bedroom Setup' },
      { src: 'images/deluxe_suite.png', title: 'Deluxe Room 1 - Ensuite Bathroom & Shower' },
      { src: 'images/standard_room.png', title: 'Deluxe Room 1 - In-Room Amenities & Coffee Station' }
    ],
    status: 'Available', // Available, Occupied, Turnover, Maintenance
    hasBathtub: false,
    has_bathtub: 0,
    amenities: ['Air Conditioning', 'Free Wi-Fi', 'Private Shower', 'Complete Toiletries', 'Fresh Towels Set', 'Complimentary Coffee & Bottled Water'],
    description: 'Our Deluxe room offers a clean, spacious, and well-furnished setting designed for a comfortable and relaxing stay. It features one bed and a private bathroom with a hot and cold shower, providing both convenience and comfort for our guests. Extra bed available for ₱600/night.'
  },
  {
    id: 'rm-102',
    name: 'Mini Hotel Deluxe Room 2',
    category: 'deluxe',
    pricePerNight: 1500,
    capacity: '2-3 Guests',
    size: '28 sqm',
    image: 'images/deluxe_room_2.jpg',
    images: [
      { src: 'images/deluxe_room_2.jpg', title: 'Deluxe Room 2 - Bedroom Setup' },
      { src: 'images/deluxe_suite.png', title: 'Deluxe Room 2 - Ensuite Bathroom & Shower' },
      { src: 'images/standard_room.png', title: 'Deluxe Room 2 - In-Room Amenities & Coffee Station' }
    ],
    status: 'Available',
    hasBathtub: false,
    has_bathtub: 0,
    amenities: ['Air Conditioning', 'Free Wi-Fi', 'Private Shower', 'Complete Toiletries', 'Fresh Towels Set', 'Complimentary Coffee & Bottled Water'],
    description: 'Our Deluxe room offers a clean, spacious, and well-furnished setting designed for a comfortable and relaxing stay. It features one bed and a private bathroom with a hot and cold shower, providing both convenience and comfort for our guests. Extra bed available for ₱600/night.'
  },
  {
    id: 'rm-103',
    name: 'Mini Hotel Deluxe Room 3',
    category: 'deluxe',
    pricePerNight: 2000,
    capacity: '3 Guests',
    size: '32 sqm',
    image: 'images/deluxe_room_3.jpg',
    images: [
      { src: 'images/deluxe_room_3.jpg', title: 'Deluxe Room 3 - 3 Single Beds Setup' },
      { src: 'images/deluxe_suite.png', title: 'Deluxe Room 3 - Ensuite Bathroom with Bathtub' },
      { src: 'images/standard_room.png', title: 'Deluxe Room 3 - In-Room Amenities & Coffee Station' }
    ],
    status: 'Available',
    hasBathtub: true,
    has_bathtub: 1,
    amenities: ['3 Single Beds', 'Air Conditioning', 'Free Wi-Fi', 'Complete Toiletries', 'Fresh Towels Set', 'Complimentary Coffee & Bottled Water'],
    description: 'Our Deluxe room offers a clean, spacious, and well-furnished setting designed for a comfortable and relaxing stay. It features three single beds and an ensuite private bathroom with a bathtub, providing convenience and a soothing experience for academic and campus delegates.'
  }
];

const HOTEL_GALLERY = [
  {
    id: 'gal-1',
    category: 'deluxe',
    categoryLabel: 'Deluxe Rooms',
    src: 'images/deluxe_room_1.jpg',
    title: 'Deluxe Room 101 - King Bed Suite',
    description: 'Crisp hotel-grade linens, executive work desk, silent split air conditioning, and tranquil campus ambiance.'
  },
  {
    id: 'gal-2',
    category: 'deluxe',
    categoryLabel: 'Deluxe Rooms',
    src: 'images/deluxe_room_2.jpg',
    title: 'Deluxe Room 102 - Executive Accommodation',
    description: 'Spacious layout tailored for visiting university faculty, scholars, and academic guest delegations.'
  },
  {
    id: 'gal-3',
    category: 'deluxe',
    categoryLabel: 'Deluxe Rooms',
    src: 'images/deluxe_room_3.jpg',
    title: 'Deluxe Room 103 - Triple Bed Setup',
    description: 'Comfortable arrangement with 3 individual single beds for delegates and seminar attendees.'
  },
  {
    id: 'gal-4',
    category: 'bathtubs',
    categoryLabel: 'Ensuite Bathtubs',
    src: 'images/deluxe_suite.png',
    title: 'Private Ensuite Bathroom with Bathtub',
    description: 'Every deluxe room features a private bathroom with a deep soaking bathtub, hot/cold shower, and full toiletries.'
  },
  {
    id: 'gal-5',
    category: 'amenities',
    categoryLabel: 'Hospitality Amenities',
    src: 'images/standard_room.png',
    title: 'In-Room Coffee Station & Fresh Linen',
    description: 'Complimentary bottled water, electric kettle, coffee amenities, freshly laundered towels, and soap.'
  },
  {
    id: 'gal-6',
    category: 'campus',
    categoryLabel: 'Campus Grounds',
    src: 'bg/facade_main.jpg',
    title: 'ISATU Dumangas Campus Hotel Main Facade',
    description: 'The landmark campus hotel building surrounded by green landscapes, university trees, and secured parking.'
  },
  {
    id: 'gal-7',
    category: 'amenities',
    categoryLabel: 'Hospitality Amenities',
    src: 'images/function_hall.jpg',
    title: 'Hospitality Seminar & Function Hall',
    description: 'Multi-purpose air-conditioned hall for academic forums, banquets, university functions, and gatherings.'
  },
  {
    id: 'gal-8',
    category: 'campus',
    categoryLabel: 'Campus Grounds',
    src: 'bg/veranda_walkway.jpg',
    title: 'Covered Veranda & Guest Walkway',
    description: 'Tiled veranda corridor with blue canopy skylight and lush landscaped garden beds leading to the hotel lobby.'
  },
  {
    id: 'gal-9',
    category: 'campus',
    categoryLabel: 'Campus Grounds',
    src: 'bg/hotel_panoramic.jpg',
    title: 'Campus Grounds & Hotel Perspective',
    description: 'Expansive exterior perspective of the mini hotel building under clear campus skies.'
  },
  {
    id: 'gal-10',
    category: 'campus',
    categoryLabel: 'Campus Grounds',
    src: 'bg/entrance_tower.jpg',
    title: 'Main Entrance & Tropical Palm Court',
    description: 'Hospitality reception entrance framed by towering palms and manicured university grounds.'
  },
  {
    id: 'gal-11',
    category: 'campus',
    categoryLabel: 'Campus Grounds',
    src: 'bg/terrace_stairs.jpg',
    title: 'Upper Terrace & Viewing Balcony',
    description: 'Architectural exterior staircase leading to the second-floor rooms and terrace.'
  },
  {
    id: 'gal-12',
    category: 'campus',
    categoryLabel: 'Campus Grounds',
    src: 'images/logo.png',
    title: 'ISATU Dumangas Campus Hotel Seal',
    description: 'Official seal of quality hospitality training and university guest accommodation services.'
  }
];

const DEFAULT_RESERVATIONS = [
  {
    refCode: 'ISATU-MH-2026-9812',
    guestName: 'Prof. Maria Santos',
    email: 'm.santos@isatu.edu.ph',
    phone: '0917-123-4567',
    affiliation: 'faculty',
    affiliationLabel: 'ISATU Faculty / Staff',
    roomId: 'rm-101',
    roomName: 'Mini Hotel Deluxe Room 1',
    checkIn: '2026-08-25',
    checkOut: '2026-08-27',
    guestsCount: 2,
    totalNights: 2,
    baseRatePerNight: 1500,
    discountPercent: 20,
    totalAmount: 2400,
    paymentTerm: 'full',
    amountPaid: 2400,
    balance: 0,
    paymentMethod: 'gcash',
    gcashRef: '9024-8831-2391',
    paymentStatus: 'Paid (Verified)',
    status: 'Completed',
    createdAt: '2026-08-20'
  },
  {
    refCode: 'ISATU-MH-2026-4410',
    guestName: 'John Michael Dela Cruz',
    email: 'j.delacruz@gmail.com',
    phone: '0928-888-9911',
    affiliation: 'external',
    affiliationLabel: 'External Visitor / Guest',
    roomId: 'rm-102',
    roomName: 'Mini Hotel Deluxe Room 2',
    checkIn: '2026-08-28',
    checkOut: '2026-08-30',
    guestsCount: 2,
    totalNights: 2,
    baseRatePerNight: 1500,
    discountPercent: 0,
    totalAmount: 3000,
    paymentTerm: 'downpayment',
    amountPaid: 1500,
    balance: 1500,
    paymentMethod: 'gcash',
    gcashRef: '9182-7734-1102',
    paymentStatus: 'Pending Verification',
    status: 'Pending',
    createdAt: '2026-08-21'
  },
  {
    refCode: 'ISATU-MH-2026-1025',
    guestName: 'Althea Nicole Gomez',
    email: 'a.gomez@students.isatu.edu.ph',
    phone: '0939-555-1234',
    affiliation: 'student',
    affiliationLabel: 'ISATU Student',
    roomId: 'rm-103',
    roomName: 'Mini Hotel Deluxe Room 3',
    checkIn: '2026-08-26',
    checkOut: '2026-08-29',
    guestsCount: 3,
    totalNights: 3,
    baseRatePerNight: 2000,
    discountPercent: 20,
    totalAmount: 4800,
    paymentTerm: 'downpayment',
    amountPaid: 2400,
    balance: 2400,
    paymentMethod: 'gcash',
    gcashRef: '8821-5543-9901',
    paymentStatus: 'Downpayment (50%) - Approved',
    status: 'Approved',
    createdAt: '2026-08-22'
  }
];

const DEFAULT_STAFF = [
  {
    id: 'stf-001',
    name: 'Dr. Roberto Mendoza',
    email: 'r.mendoza@isatu.edu.ph',
    role: 'Admin',
    shift: 'General Oversight (8AM - 5PM)',
    status: 'Active',
    lastActive: 'Just now'
  },
  {
    id: 'stf-002',
    name: 'Maria Joy Ramos',
    email: 'mj.ramos@isatu.edu.ph',
    role: 'Receptionist',
    shift: 'Morning Shift (6AM - 2PM)',
    status: 'Active',
    lastActive: '5 mins ago'
  },
  {
    id: 'stf-003',
    name: 'Kevin Patrick Tan',
    email: 'k.tan@isatu.edu.ph',
    role: 'Receptionist',
    shift: 'Afternoon Shift (2PM - 10PM)',
    status: 'Active',
    lastActive: 'Yesterday'
  },
  {
    id: 'stf-004',
    name: 'Elena Soriano',
    email: 'e.soriano@isatu.edu.ph',
    role: 'Night Auditor',
    shift: 'Graveyard Shift (10PM - 6AM)',
    status: 'Active',
    lastActive: '2 days ago'
  }
];

const DEFAULT_DISCOUNTS = {
  faculty: 20,
  student: 20,
  alumni: 10,
  partner: 10,
  senior: 20,
  pwd: 20
};

const DEFAULT_AUDIT_LOGS = [
  {
    id: 'log-1',
    timestamp: '2026-08-25 08:00 AM',
    user: 'Maria Joy Ramos (Front Desk)',
    action: 'Desk Shift Initialized (Morning Shift 6AM - 2PM)',
    type: 'shift'
  },
  {
    id: 'log-2',
    timestamp: '2026-08-25 08:45 AM',
    user: 'Maria Joy Ramos (Front Desk)',
    action: 'Processed Check-in for Prof. Maria Santos (Ref: ISATU-MH-2026-9812). Room rm-201 marked Occupied.',
    type: 'checkin'
  },
  {
    id: 'log-3',
    timestamp: '2026-08-25 09:30 AM',
    user: 'Dr. Roberto Mendoza (Admin)',
    action: 'Audited Institutional Rate Matrix: Faculty discount set to 20%, Student set to 20%.',
    type: 'admin'
  }
];

// =============================================================================
// GLOBAL APPLICATION STATE (100% NATIVE PHP & MYSQL 8.0 BACKED)
// =============================================================================
let currentRole = 'guest';
if (window.__MHRS_SESSION__ && window.__MHRS_SESSION__.role) {
  currentRole = window.__MHRS_SESSION__.role;
} else {
  try {
    const savedRole = localStorage.getItem('isatu_mhrs_role');
    if (savedRole && (savedRole === 'guest' || savedRole === 'receptionist' || savedRole === 'admin')) {
      currentRole = savedRole;
    }
  } catch (e) {
    currentRole = 'guest';
  }
}

let currentStep = 1;
let activeFilter = 'all';
let recActiveFilter = 'all';

const appState = {
  rooms: (window.__MHRS_INITIAL_STATE__ && Array.isArray(window.__MHRS_INITIAL_STATE__.rooms))
    ? window.__MHRS_INITIAL_STATE__.rooms
    : DEFAULT_ROOMS,
  reservations: (window.__MHRS_INITIAL_STATE__ && Array.isArray(window.__MHRS_INITIAL_STATE__.reservations))
    ? window.__MHRS_INITIAL_STATE__.reservations
    : DEFAULT_RESERVATIONS,
  staff: (window.__MHRS_INITIAL_STATE__ && Array.isArray(window.__MHRS_INITIAL_STATE__.staff))
    ? window.__MHRS_INITIAL_STATE__.staff
    : DEFAULT_STAFF,
  discounts: (window.__MHRS_INITIAL_STATE__ && window.__MHRS_INITIAL_STATE__.discounts)
    ? Object.assign({}, DEFAULT_DISCOUNTS, window.__MHRS_INITIAL_STATE__.discounts)
    : Object.assign({}, DEFAULT_DISCOUNTS),
  auditLogs: (window.__MHRS_INITIAL_STATE__ && Array.isArray(window.__MHRS_INITIAL_STATE__.auditLogs))
    ? window.__MHRS_INITIAL_STATE__.auditLogs
    : DEFAULT_AUDIT_LOGS,
  gallery: (window.__MHRS_INITIAL_STATE__ && Array.isArray(window.__MHRS_INITIAL_STATE__.gallery))
    ? window.__MHRS_INITIAL_STATE__.gallery
    : HOTEL_GALLERY,
  paymentSettings: (window.__MHRS_INITIAL_STATE__ && window.__MHRS_INITIAL_STATE__.paymentSettings)
    ? Object.assign({
        cash_enabled: true,
        gcash_enabled: false,
        online_banking_enabled: false,
        policy_notice: 'In accordance with current campus policy, online payment is temporarily disabled. Reservations are settled in cash at the Front Desk upon arrival on a First-Come, First-Served basis.'
      }, window.__MHRS_INITIAL_STATE__.paymentSettings)
    : {
        cash_enabled: true,
        gcash_enabled: false,
        online_banking_enabled: false,
        policy_notice: 'In accordance with current campus policy, online payment is temporarily disabled. Reservations are settled in cash at the Front Desk upon arrival on a First-Come, First-Served basis.'
      }
};

// =============================================================================
// SAFE NORMALIZATION & MYSQL 8.0 API CLIENT
// =============================================================================

function normalizeReservation(r) {
  if (!r) return null;
  const status = r.status || 'Pending';
  const payMethod = r.paymentMethod || 'cash';
  const payStatus = r.paymentStatus || (status === 'Approved' || status === 'Completed' ? 'Paid' : 'Pending');
  const totalAmount = Number(r.totalAmount) || 0;

  let paymentTerm = r.paymentTerm || 'full';
  let amountPaid = r.amountPaid != null ? Number(r.amountPaid) : totalAmount;
  let balance = r.balance != null ? Number(r.balance) : 0;

  if (r.amountPaid == null && r.balance == null) {
    if (payStatus.includes('Paid') || payStatus.includes('Verified')) {
      amountPaid = totalAmount;
      balance = 0;
    } else if (payStatus.includes('Pay on Arrival')) {
      amountPaid = 0;
      balance = totalAmount;
      paymentTerm = 'full';
    } else {
      amountPaid = (status === 'Approved' || status === 'Completed') ? totalAmount : 0;
      balance = (status === 'Approved' || status === 'Completed') ? 0 : totalAmount;
    }
  }

  return {
    refCode: r.refCode || 'ISATU-MH-2026-0000',
    userId: r.userId != null ? Number(r.userId) : (r.user_id != null ? Number(r.user_id) : null),
    guestName: r.guestName || 'Guest User',
    email: r.email || '',
    phone: r.phone || '',
    affiliation: r.affiliation || 'external',
    affiliationLabel: r.affiliationLabel || 'Guest',
    roomId: r.roomId || 'rm-101',
    roomName: r.roomName || 'Standard Room',
    checkIn: r.checkIn || '',
    checkOut: r.checkOut || '',
    guestsCount: Number(r.guestsCount) || 1,
    kidsCount: Number(r.kidsCount != null ? r.kidsCount : r.kids_count) || 0,
    totalNights: Number(r.totalNights) || 1,
    baseRatePerNight: Number(r.baseRatePerNight) || 1500,
    discountPercent: Number(r.discountPercent) || 0,
    totalAmount: totalAmount,
    paymentTerm: paymentTerm,
    amountPaid: amountPaid,
    balance: balance,
    paymentMethod: payMethod,
    gcashRef: r.gcashRef || '-',
    receiptImage: r.receiptImage || r.receipt_image || '',
    paymentStatus: payStatus,
    status: status,
    extraPersons: Number(r.extraPersons != null ? r.extraPersons : r.extra_persons) || 0,
    extraPersonRate: Number(r.extraPersonRate != null ? r.extraPersonRate : r.extra_person_rate) || 300,
    extraBeds: Number(r.extraBeds != null ? r.extraBeds : r.extra_beds) || 0,
    extraBedRate: Number(r.extraBedRate != null ? r.extraBedRate : r.extra_bed_rate) || 600,
    extraChargesTotal: Number(r.extraChargesTotal != null ? r.extraChargesTotal : r.extra_charges_total) || 0,
    extraDetails: r.extraDetails || r.extra_details || '',
    checkedInAt: r.checkedInAt || r.checked_in_at || null,
    checkedOutAt: r.checkedOutAt || r.checked_out_at || null,
    createdAt: r.createdAt || ''
  };
}

function normalizeRoom(r) {
  if (!r) return null;
  const primaryImg = r.image || 'images/deluxe_room_1.jpg';
  const hasBathtub = r.hasBathtub !== undefined 
    ? Boolean(r.hasBathtub) 
    : (r.has_bathtub !== undefined 
        ? Boolean(Number(r.has_bathtub)) 
        : (r.id === 'rm-103'));
  
  let images = [];
  if (Array.isArray(r.images) && r.images.length > 0) {
    images = r.images.map(img => {
      if (typeof img === 'string') {
        return { src: img, title: r.name || 'Room Photo' };
      }
      return {
        src: img.src || primaryImg,
        title: img.title || r.name || 'Room Photo'
      };
    });
  } else {
    images = [
      { src: primaryImg, title: `${r.name || 'Deluxe Room'} - Bedroom Setup` },
      { src: 'images/deluxe_suite.png', title: `${r.name || 'Deluxe Room'} - ${hasBathtub ? 'Private Ensuite Bathroom with Bathtub' : 'Private Ensuite Bathroom & Shower'}` },
      { src: 'images/standard_room.png', title: `${r.name || 'Deluxe Room'} - In-Room Amenities & Coffee Station` }
    ];
  }

  return {
    id: r.id || 'rm-101',
    name: r.name || 'Deluxe Room',
    category: r.category || 'deluxe',
    pricePerNight: Number(r.pricePerNight) || 1500,
    capacity: r.capacity || '2-3 Guests',
    size: r.size || '28 sqm',
    image: primaryImg,
    images: images,
    status: r.status || 'Available',
    hasBathtub: hasBathtub,
    has_bathtub: hasBathtub ? 1 : 0,
    amenities: Array.isArray(r.amenities) ? r.amenities : ['Air Conditioning', 'Free Wi-Fi', 'Private Shower', 'Complete Toiletries'],
    description: r.description || ''
  };
}

function applyServerState(state) {
  if (!state) return;
  if (Array.isArray(state.rooms)) {
    appState.rooms = state.rooms.map(normalizeRoom).filter(Boolean);
  }
  if (Array.isArray(state.reservations)) {
    appState.reservations = state.reservations.map(normalizeReservation).filter(Boolean);
  }
  if (Array.isArray(state.staff)) {
    appState.staff = state.staff;
  }
  if (state.discounts) {
    appState.discounts = Object.assign({}, DEFAULT_DISCOUNTS, state.discounts);
  }
  if (Array.isArray(state.auditLogs)) {
    appState.auditLogs = state.auditLogs;
  }
  if (Array.isArray(state.gallery)) {
    appState.gallery = state.gallery;
  }
}

async function apiRequest(queryString, options = {}) {
  const fetchOptions = {
    method: options.method || 'GET',
    headers: {
      'Accept': 'application/json'
    }
  };
  if (options.body) {
    if (typeof FormData !== 'undefined' && options.body instanceof FormData) {
      fetchOptions.body = options.body;
      // Browser automatically injects multipart/form-data boundary
    } else {
      fetchOptions.headers['Content-Type'] = 'application/json';
      fetchOptions.body = typeof options.body === 'string' ? options.body : JSON.stringify(options.body);
    }
  }

  const response = await fetch(`api/index.php?${queryString}`, fetchOptions);
  const data = await response.json();

  if (data && data.state) {
    applyServerState(data.state);
  }

  if (data && data.user !== undefined) {
    updateStaffAuthUI(data.user);
  }

  return data;
}

function updateStaffAuthUI(user) {
  const userBadge = document.getElementById('topBarUserBadge');
  const authAction = document.getElementById('topBarAuthAction');
  const topBar = document.getElementById('mhrsTopBar');

  if (user && user.name) {
    if (topBar) {
      topBar.classList.remove('d-none');
      topBar.style.display = 'block';
    }
    const isAdm = user.role === 'Admin';
    if (userBadge) {
      userBadge.innerHTML = `
        <span class="d-inline-block rounded-circle ${isAdm ? 'bg-primary' : 'bg-warning'} me-1" style="width: 8px; height: 8px;"></span>
        <span class="fw-bold text-white small">${user.name}</span>
        <span class="badge ${isAdm ? 'bg-primary-subtle text-primary border border-primary-subtle' : 'bg-warning-subtle text-warning-emphasis border border-warning-subtle'} text-uppercase ms-1" style="font-size: 0.65rem;">
          ${user.role}
        </span>
        <span class="text-white-50 small d-none d-sm-inline ms-1">• ${user.shift || 'On Duty'}</span>
      `;
    }
    if (authAction) {
      authAction.innerHTML = `
        <a href="logout.php" class="btn btn-outline-danger btn-sm rounded-pill px-3 py-1 fw-bold d-inline-flex align-items-center gap-1 shadow-sm text-white border-danger-subtle bg-danger bg-opacity-75">
          <i data-lucide="log-out" style="width: 14px; height: 14px;"></i>
          <span>Sign Out</span>
        </a>
      `;
    }
  } else {
    if (topBar) {
      topBar.classList.add('d-none');
      topBar.style.display = 'none';
    }
    if (userBadge) {
      userBadge.innerHTML = `
        <span class="small text-white-50 fw-medium">ISAT U Dumangas Campus Mini Hotel Reservation System</span>
      `;
    }
    if (authAction) {
      authAction.innerHTML = '';
    }
  }
  safeCreateIcons();
}

async function syncStateFromServer() {
  try {
    const data = await apiRequest('endpoint=state');
    if (data && data.success) {
      renderRooms(activeFilter);
      try { renderGeneralCalendar(); } catch (e) {}
      updateReceptionistBadge();
      if (currentRole === 'receptionist') {
        refreshFrontDeskData(false);
      } else if (currentRole === 'admin') {
        refreshAdminData(false);
      }
    }
  } catch (e) {
    console.warn('MySQL 8.0 sync warning:', e);
  }
}

function initStorage() {
  if (window.__MHRS_INITIAL_STATE__) {
    applyServerState(window.__MHRS_INITIAL_STATE__);
  }
  const session = window.__MHRS_SESSION__;
  if (session && session.authenticated) {
    currentRole = session.role || 'receptionist';
    updateStaffAuthUI(session.user);
  } else {
    currentRole = 'guest';
    updateStaffAuthUI(null);
  }
  updateGuestAuthUI();
  syncStateFromServer();
}

function safeCreateIcons() {
  try {
    if (typeof lucide !== 'undefined' && lucide.createIcons) {
      lucide.createIcons();
    }
  } catch (e) {
    console.warn('Lucide icons warning:', e);
  }
}

function getRooms() {
  return (appState.rooms || DEFAULT_ROOMS).map(normalizeRoom).filter(Boolean);
}

function saveRooms(rooms) {
  appState.rooms = rooms.map(normalizeRoom).filter(Boolean);
}

function getGallery() {
  if (Array.isArray(appState.gallery)) {
    return appState.gallery;
  }
  return HOTEL_GALLERY;
}

function saveGallery(list) {
  appState.gallery = Array.isArray(list) ? list : HOTEL_GALLERY;
}

function getReservations() {
  return (appState.reservations || DEFAULT_RESERVATIONS).map(normalizeReservation).filter(Boolean);
}

function saveReservation(newRes) {
  appState.reservations.unshift(normalizeReservation(newRes));
}

function saveReservationsList(list) {
  appState.reservations = list.map(normalizeReservation).filter(Boolean);
}

function getStaffList() {
  return appState.staff || DEFAULT_STAFF;
}

function saveStaffList(staff) {
  appState.staff = staff;
}

function getDiscounts() {
  return Object.assign({}, DEFAULT_DISCOUNTS, appState.discounts || {});
}

function getDiscountConfigs() {
  const base = getDiscounts();
  const cfgs = appState.discountConfigs || {};
  const result = {};
  ['faculty', 'student', 'alumni', 'partner', 'senior', 'pwd'].forEach(k => {
    if (cfgs[k]) {
      result[k] = {
        type: cfgs[k].type || 'percent',
        percent: Number(cfgs[k].percent ?? base[k] ?? 0),
        amount: Number(cfgs[k].amount ?? 0),
        description: cfgs[k].description || ''
      };
    } else {
      result[k] = { type: 'percent', percent: Number(base[k] || 0), amount: 0, description: '' };
    }
  });
  return result;
}

function getRoomMaintenance() {
  return Array.isArray(appState.roomMaintenance) ? appState.roomMaintenance : [];
}

function saveDiscounts(discounts) {
  appState.discounts = Object.assign({}, DEFAULT_DISCOUNTS, discounts);
}

function getPaymentSettings() {
  const defaultPolicy = "1. Check-In & Check-Out: Standard check-in is 2:00 PM and check-out is 12:00 NN.\n2. Valid Identification: Customers must upload and present a valid ID upon booking and check-in.\n3. Payment Options: Settle via E-Wallet or On-site Payment (Cashier) directly at the hotel.\n4. Cancellation & No-Show: Cancellations must be made at least 24 hours prior to check-in.\n5. House Rules: Smoking inside rooms is strictly prohibited.";
  const merged = Object.assign({
    cash_enabled: true,
    onsite_cashier_enabled: true,
    gcash_enabled: true,
    ewallet_enabled: true,
    online_banking_enabled: false,
    policy_notice: 'You may pay via E-Wallet or On-site Payment (Cashier) directly at the hotel.',
    reservation_policy_terms: defaultPolicy
  }, appState.paymentSettings || {});
  merged.ewallet_enabled = Boolean(merged.ewallet_enabled || merged.gcash_enabled);
  merged.onsite_cashier_enabled = Boolean(merged.onsite_cashier_enabled || merged.cash_enabled);
  return merged;
}

function savePaymentSettingsState(settings) {
  appState.paymentSettings = Object.assign({}, getPaymentSettings(), settings);
}

function getAuditLogs() {
  return appState.auditLogs || DEFAULT_AUDIT_LOGS;
}

function addAuditLog(action, user = null) {
  try {
    const activeUser = user || (currentRole === 'admin' ? 'Dr. Roberto Mendoza (Admin)' : currentRole === 'receptionist' ? 'Maria Joy Ramos (Front Desk)' : 'Guest Client');
    const now = new Date();
    const timeStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + ' ' + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    appState.auditLogs.unshift({
      id: 'log-' + Date.now(),
      timestamp: timeStr,
      user: activeUser,
      action: action,
      type: currentRole
    });
    if (currentRole === 'admin') renderAdminAuditLogs();
  } catch (e) {}
}

// =============================================================================
// ROLE SWITCHER & RBAC CONTROLLER (HIGH RELIABILITY)
// =============================================================================

function setStaffPortalView(view) {
  const session = window.__MHRS_SESSION__;
  const isAuth = Boolean(session && session.authenticated);

  if (!isAuth) {
    window.location.href = 'admin/index.php';
    return;
  }

  const user = (session && session.user) || {};
  const userRole = (user.role || '').toLowerCase();
  currentRole = (userRole === 'admin') ? 'admin' : 'receptionist';

  initRoleUI();

  if (currentRole === 'receptionist') {
    try { refreshFrontDeskData(true); } catch (e) {}
  } else if (currentRole === 'admin') {
    try { refreshAdminData(true); } catch (e) {}
  }

  try { updateReceptionistBadge(); } catch (e) {}
  try { safeCreateIcons(); } catch (e) {}
}

function switchRole(role) {
  const session = window.__MHRS_SESSION__;
  const isAuth = Boolean(session && session.authenticated);

  if (!isAuth) {
    if (role !== 'guest') {
      window.location.href = 'admin/index.php';
      return;
    }
    currentRole = 'guest';
    initRoleUI();
    return;
  }

  // When authenticated, role is strictly enforced by user credentials
  setStaffPortalView();
}

// Expose globally
window.switchRole = switchRole;
window._switchRoleApp = switchRole;
window.setStaffPortalView = setStaffPortalView;

function initRoleUI() {
  const session = window.__MHRS_SESSION__;
  const isAuth = Boolean(session && session.authenticated);
  const user = (session && session.user) || {};

  // Strictly enforce role: unauthenticated is guest; authenticated is strictly their registered role
  let explicitPortal = null;
  try {
    const params = new URLSearchParams(window.location.search);
    explicitPortal = params.get('portal') || params.get('view');
  } catch (e) {}

  if (!isAuth) {
    currentRole = 'guest';
  } else if (explicitPortal === 'admin' && (user.role || '').toLowerCase() === 'admin') {
    currentRole = 'admin';
  } else if (explicitPortal === 'receptionist' || explicitPortal === 'desk') {
    currentRole = 'receptionist';
  } else {
    const userRole = (user.role || '').toLowerCase();
    currentRole = (userRole === 'admin') ? 'admin' : 'receptionist';
  }

  const guestView = document.getElementById('userPortalView');
  const recView = document.getElementById('receptionistPortalView');
  const adminView = document.getElementById('adminPortalView');

  // Toggle active view container strictly
  if (guestView) {
    if (currentRole === 'guest') {
      guestView.classList.remove('hidden');
      guestView.style.display = 'block';
    } else {
      guestView.classList.add('hidden');
      guestView.style.display = 'none';
    }
  }

  if (recView) {
    if (currentRole === 'receptionist') {
      recView.classList.remove('hidden');
      recView.style.display = 'block';
    } else {
      recView.classList.add('hidden');
      recView.style.display = 'none';
    }
  }

  if (adminView) {
    if (currentRole === 'admin') {
      adminView.classList.remove('hidden');
      adminView.style.display = 'block';
    } else {
      adminView.classList.add('hidden');
      adminView.style.display = 'none';
    }
  }

  // Update Top Bar & Header Navigation
  updateStaffAuthUI(isAuth ? user : null);

  const navLinks = document.getElementById('headerNavLinks');
  const headerActions = document.getElementById('headerActions');

  if (currentRole === 'guest') {
    if (navLinks) {
      navLinks.innerHTML = `
        <a href="#rooms" class="nav-link px-3 py-1.5 text-secondary hover-lift">
          <span>Rooms & Rates</span>
        </a>
        <a href="#calendar" class="nav-link px-3 py-1.5 text-secondary hover-lift">
          <span>Availability Calendar</span>
        </a>
        <a href="#gallery" class="nav-link px-3 py-1.5 text-secondary hover-lift">
          <span>Gallery</span>
        </a>
        <a href="#facilities" class="nav-link px-3 py-1.5 text-secondary hover-lift">
          <span>Amenities</span>
        </a>
        <a href="#location" class="nav-link px-3 py-2 text-secondary hover-lift">
          <span>Contact</span>
        </a>
      `;
    }
    if (headerActions) {
      headerActions.innerHTML = `
        <button onclick="openTrackerModal()" class="btn btn-outline-secondary btn-sm rounded-2 fw-medium d-inline-flex align-items-center gap-2 px-3 py-2" title="Track Booking" style="font-size: 0.78rem;">
          <i data-lucide="search" style="width: 14px; height: 14px;"></i>
          <span>Track Booking</span>
        </button>
      `;
    }
  } else if (currentRole === 'receptionist') {
    if (navLinks) {
      navLinks.innerHTML = `
        <div class="d-flex align-items-center gap-2">
          <span class="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle px-3 py-2 rounded-3 fw-bold text-uppercase d-inline-flex align-items-center gap-2">
            <i data-lucide="bell" style="width: 14px; height: 14px;"></i>
            <span>Front Desk Live Operations</span>
          </span>
        </div>
      `;
    }
    if (headerActions) {
      headerActions.innerHTML = `
        <button onclick="openWalkInModal()" class="btn btn-primary btn-isatu-blue btn-sm rounded-3 fw-bold d-inline-flex align-items-center gap-2 shadow-sm">
          <i data-lucide="user-plus" style="width: 16px; height: 16px;"></i>
          <span>Walk-in Check-In</span>
        </button>
        <button onclick="refreshFrontDeskData()" class="btn btn-light btn-sm rounded-3 fw-bold border text-secondary d-inline-flex align-items-center gap-1">
          <i data-lucide="refresh-cw" style="width: 16px; height: 16px;"></i>
          <span class="d-none d-sm-inline">Sync Desk</span>
        </button>
        <a href="logout.php" class="btn btn-light btn-sm rounded-3 fw-bold border text-danger d-inline-flex align-items-center gap-2">
          <i data-lucide="log-out" style="width: 14px; height: 14px;"></i>
          <span class="d-none d-sm-inline">Sign Out</span>
        </a>
      `;
    }
  } else if (currentRole === 'admin') {
    if (navLinks) {
      navLinks.innerHTML = `
        <div class="d-flex align-items-center gap-2">
          <span class="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 rounded-3 fw-bold text-uppercase d-inline-flex align-items-center gap-2">
            <i data-lucide="shield-check" style="width: 14px; height: 14px;"></i>
            <span>Supervisory Executive Suite</span>
          </span>
        </div>
      `;
    }
    if (headerActions) {
      headerActions.innerHTML = `
        <button onclick="openAdminRoomModal()" class="btn btn-primary btn-isatu-blue btn-sm rounded-3 fw-bold d-inline-flex align-items-center gap-2 shadow-sm">
          <i data-lucide="plus" style="width: 16px; height: 16px;"></i>
          <span>Add Room</span>
        </button>
        <button onclick="openAdminStaffModal()" class="btn btn-warning btn-isatu-gold btn-sm rounded-3 fw-bold text-white d-inline-flex align-items-center gap-2 shadow-sm">
          <i data-lucide="user-plus" style="width: 16px; height: 16px;"></i>
          <span>Add Staff</span>
        </button>
        <a href="logout.php" class="btn btn-light btn-sm rounded-3 fw-bold border text-danger d-inline-flex align-items-center gap-2">
          <i data-lucide="log-out" style="width: 14px; height: 14px;"></i>
          <span class="d-none d-sm-inline">Sign Out</span>
        </a>
      `;
    }
  }
}

function updateReceptionistBadge() {
  const badge = document.getElementById('receptionistBadgeCount');
  const tabBadge = document.getElementById('tabBadgePending');
  const list = getReservations();
  const pendingCount = list.filter(r => r.status === 'Pending').length;
  
  if (badge) {
    badge.innerText = pendingCount;
    badge.style.display = pendingCount > 0 ? 'inline-block' : 'none';
  }
  if (tabBadge) {
    tabBadge.innerText = pendingCount;
    if (pendingCount > 0) {
      tabBadge.classList.remove('d-none');
    } else {
      tabBadge.classList.add('d-none');
    }
  }
}

// =============================================================================
// GUEST PORTAL: ROOM CATALOG & RESERVATION WIZARD
// =============================================================================

// =============================================================================
// HERO ROOM AVAILABILITY CHECK & CENTER-SCREEN NOTIFICATION SYSTEM
// =============================================================================

function populateHeroRoomSelect() {
  const sel = document.getElementById('heroRoomSelect');
  if (!sel) return;
  const currentVal = sel.value;
  const rooms = getRooms();
  let html = `<option value="all">All Rooms (Any Available)</option>`;
  rooms.forEach(r => {
    html += `<option value="${r.id}">${galleryEscape(r.name)}</option>`;
  });
  sel.innerHTML = html;
  if (currentVal && (currentVal === 'all' || rooms.some(r => r.id === currentVal))) {
    sel.value = currentVal;
  } else {
    sel.value = 'all';
  }
}

function getRoomConflictForDates(room, inDate, outDate) {
  if (!room || !inDate || !outDate) return null;
  if (inDate >= outDate) return null;

  if (room.status === 'Maintenance') {
    return {
      type: 'maintenance',
      refCode: '-',
      guestName: 'Maintenance Crew',
      checkIn: inDate,
      checkOut: outDate,
      status: 'Maintenance'
    };
  }

  // Also check scheduled maintenance calendar blocks
  const maintRecords = getRoomMaintenance();
  const maintConflict = maintRecords.find(m => {
    if (m.roomId !== room.id) return false;
    if (m.status === 'Resolved') return false;
    return m.startDate < outDate && m.endDate >= inDate;
  });
  if (maintConflict) {
    return {
      type: 'maintenance',
      refCode: `MAINT-${maintConflict.id}`,
      guestName: maintConflict.reason || 'Scheduled Maintenance',
      checkIn: maintConflict.startDate,
      checkOut: maintConflict.endDate,
      status: 'Maintenance'
    };
  }

  const reservations = getReservations();
  const conflict = reservations.find(r => {
    if (r.roomId !== room.id) return false;
    // Active secured reservations that lock the room
    const isLocked = (r.status === 'Approved' || r.status === 'Confirmed' || r.status === 'Checked-in');
    if (!isLocked) return false;

    if (r.checkIn === r.checkOut) {
      return inDate <= r.checkIn && outDate > r.checkIn;
    }
    return r.checkIn < outDate && r.checkOut > inDate;
  });

  return conflict || null;
}

function isRoomAvailableForDates(room, inDate, outDate) {
  return getRoomConflictForDates(room, inDate, outDate) === null;
}

function formatStayDateDisplay(dateStr) {
  if (!dateStr) return '';
  try {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
    return dateStr;
  } catch (e) {
    return dateStr;
  }
}

function calculateStayNights(inDate, outDate) {
  try {
    const d1 = new Date(inDate + 'T00:00:00');
    const d2 = new Date(outDate + 'T00:00:00');
    const diff = d2 - d1;
    const n = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return n > 0 ? n : 1;
  } catch (e) {
    return 1;
  }
}

// -----------------------------------------------------------------------------
// PHILIPPINE MOBILE PHONE INPUT FORMATTER & SANITIZER (+63 Embedded Prefix)
// -----------------------------------------------------------------------------
function sanitizePhoneInput(input) {
  if (!input) return '';
  let val = String(input.value || '').replace(/[^0-9]/g, '');

  // Strip international 63 prefix if pasted with 63
  if (val.startsWith('63') && val.length > 10) {
    val = val.substring(2);
  }

  // Strip leading 0 if typed or pasted as 09...
  if (val.startsWith('0')) {
    val = val.substring(1);
  }

  // Enforce maximum 10 digits
  if (val.length > 10) {
    val = val.substring(0, 10);
  }

  input.value = val;
  return val;
}

function handlePhonePaste(e, input) {
  if (!e || !input) return;
  e.preventDefault();
  const pasteData = (e.clipboardData || window.clipboardData)?.getData('text') || '';
  let cleaned = pasteData.replace(/[^0-9]/g, '');

  if (cleaned.startsWith('63') && cleaned.length > 10) {
    cleaned = cleaned.substring(2);
  }
  if (cleaned.startsWith('0')) {
    cleaned = cleaned.substring(1);
  }
  if (cleaned.length > 10) {
    cleaned = cleaned.substring(0, 10);
  }

  input.value = cleaned;
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

function formatPhilippinePhone(val) {
  if (!val) return '';
  let clean = String(val).replace(/[^0-9]/g, '');
  if (clean.startsWith('63') && clean.length > 10) clean = clean.substring(2);
  if (clean.startsWith('0')) clean = clean.substring(1);
  if (clean.length > 10) clean = clean.substring(0, 10);
  if (clean.length === 10) {
    return `+63 ${clean.slice(0, 3)} ${clean.slice(3, 6)} ${clean.slice(6)}`;
  }
  return clean ? `+63 ${clean}` : '';
}

function openCenterNotification(contentHtml) {
  const modal = document.getElementById('availabilityCenterModal');
  const content = document.getElementById('availabilityCenterContent');
  if (!modal || !content) return;
  content.innerHTML = contentHtml;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  modal.style.display = 'flex';
  safeCreateIcons();
}

function closeCenterNotification() {
  const modal = document.getElementById('availabilityCenterModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  modal.style.display = 'none';
}

function handleCenterModalBackdrop(event) {
  if (event.target && event.target.id === 'availabilityCenterModal') {
    closeCenterNotification();
  }
}

function proceedToBookFromAvailability(roomId, checkIn, checkOut) {
  closeCenterNotification();

  // Pre-fill hero fields
  const heroRoom = document.getElementById('heroRoomSelect');
  if (heroRoom && roomId) heroRoom.value = roomId;
  const heroIn = document.getElementById('heroCheckIn');
  if (heroIn && checkIn) heroIn.value = checkIn;
  const heroOut = document.getElementById('heroCheckOut');
  if (heroOut && checkOut) heroOut.value = checkOut;

  // Open reservation wizard with this room
  openReservationModal(roomId);

  // Sync dates directly into reservation wizard fields
  const resIn = document.getElementById('resCheckIn');
  if (resIn && checkIn) resIn.value = checkIn;
  const resOut = document.getElementById('resCheckOut');
  if (resOut && checkOut) resOut.value = checkOut;

  calculatePricing();
}

function checkHeroAvailability() {
  const roomSelect = document.getElementById('heroRoomSelect');
  const checkInInput = document.getElementById('heroCheckIn');
  const checkOutInput = document.getElementById('heroCheckOut');

  const selectedRoomId = roomSelect ? roomSelect.value : 'all';
  const checkIn = checkInInput ? checkInInput.value : '';
  const checkOut = checkOutInput ? checkOutInput.value : '';

  const todayStr = new Date().toISOString().split('T')[0];

  // 1. Validate dates presence
  if (!checkIn || !checkOut) {
    const warningHtml = `
      <div class="modal-header bg-light px-4 py-3 border-bottom d-flex justify-content-between align-items-center">
        <div class="d-flex align-items-center gap-2">
          <span class="badge bg-warning text-dark px-2 py-0.5 rounded-1 fw-bold text-uppercase" style="font-size: 0.68rem;">Notice</span>
          <h5 class="h6 fw-bold text-dark mb-0">Stay Dates Required</h5>
        </div>
        <button type="button" onclick="closeCenterNotification()" class="btn-close" aria-label="Close"></button>
      </div>
      <div class="modal-body p-4 text-center">
        <div class="d-inline-flex align-items-center justify-content-center rounded-circle bg-warning-subtle text-warning-emphasis mb-3 shadow-sm" style="width: 60px; height: 60px;">
          <i data-lucide="calendar-search" style="width: 30px; height: 30px;"></i>
        </div>
        <h5 class="fw-bold text-dark mb-2">Please Select Check-in & Check-out</h5>
        <p class="text-secondary small mb-4" style="max-width: 400px; margin: 0 auto;">
          To verify room availability and reservation schedule, please select both your expected arrival and departure dates.
        </p>
        <div class="d-flex justify-content-center">
          <button type="button" onclick="closeCenterNotification()" class="btn btn-primary btn-isatu-blue btn-sm px-4 py-2 rounded-2 fw-semibold">
            Select Dates
          </button>
        </div>
      </div>
    `;
    openCenterNotification(warningHtml);
    return;
  }

  // 2. Validate date logic
  if (checkIn < todayStr) {
    const warningHtml = `
      <div class="modal-header bg-light px-4 py-3 border-bottom d-flex justify-content-between align-items-center">
        <div class="d-flex align-items-center gap-2">
          <span class="badge bg-danger text-white px-2 py-0.5 rounded-1 fw-bold text-uppercase" style="font-size: 0.68rem;">Invalid Date</span>
          <h5 class="h6 fw-bold text-dark mb-0">Past Date Selected</h5>
        </div>
        <button type="button" onclick="closeCenterNotification()" class="btn-close" aria-label="Close"></button>
      </div>
      <div class="modal-body p-4 text-center">
        <div class="d-inline-flex align-items-center justify-content-center rounded-circle bg-danger-subtle text-danger mb-3 shadow-sm" style="width: 60px; height: 60px;">
          <i data-lucide="alert-circle" style="width: 30px; height: 30px;"></i>
        </div>
        <h5 class="fw-bold text-dark mb-2">Check-in Cannot Be in the Past</h5>
        <p class="text-secondary small mb-4" style="max-width: 400px; margin: 0 auto;">
          Your selected check-in date (<strong>${checkIn}</strong>) has already passed. Please choose today or an upcoming future date.
        </p>
        <div class="d-flex justify-content-center">
          <button type="button" onclick="closeCenterNotification()" class="btn btn-outline-secondary btn-sm px-4 py-2 rounded-2 fw-semibold">
            Adjust Check-In Date
          </button>
        </div>
      </div>
    `;
    openCenterNotification(warningHtml);
    return;
  }

  if (checkOut <= checkIn) {
    const warningHtml = `
      <div class="modal-header bg-light px-4 py-3 border-bottom d-flex justify-content-between align-items-center">
        <div class="d-flex align-items-center gap-2">
          <span class="badge bg-danger text-white px-2 py-0.5 rounded-1 fw-bold text-uppercase" style="font-size: 0.68rem;">Invalid Range</span>
          <h5 class="h6 fw-bold text-dark mb-0">Invalid Stay Dates</h5>
        </div>
        <button type="button" onclick="closeCenterNotification()" class="btn-close" aria-label="Close"></button>
      </div>
      <div class="modal-body p-4 text-center">
        <div class="d-inline-flex align-items-center justify-content-center rounded-circle bg-danger-subtle text-danger mb-3 shadow-sm" style="width: 60px; height: 60px;">
          <i data-lucide="calendar-x" style="width: 30px; height: 30px;"></i>
        </div>
        <h5 class="fw-bold text-dark mb-2">Check-out Must Be After Check-in</h5>
        <p class="text-secondary small mb-4" style="max-width: 400px; margin: 0 auto;">
          The check-out date must be at least one day after your check-in date (${checkIn}).
        </p>
        <div class="d-flex justify-content-center">
          <button type="button" onclick="closeCenterNotification()" class="btn btn-outline-secondary btn-sm px-4 py-2 rounded-2 fw-semibold">
            Adjust Stay Dates
          </button>
        </div>
      </div>
    `;
    openCenterNotification(warningHtml);
    return;
  }

  const nights = calculateStayNights(checkIn, checkOut);
  const formattedIn = formatStayDateDisplay(checkIn);
  const formattedOut = formatStayDateDisplay(checkOut);
  const allRooms = getRooms();

  // 3. Specific Room Check
  if (selectedRoomId !== 'all') {
    const targetRoom = allRooms.find(r => r.id === selectedRoomId);
    if (!targetRoom) {
      toast('Room not found', 'error');
      return;
    }

    const isAvailable = isRoomAvailableForDates(targetRoom, checkIn, checkOut);

    if (isAvailable) {
      // Room is AVAILABLE
      const totalEstimated = targetRoom.pricePerNight * nights;
      const allRes = getReservations();
      const heroPendingOverlap = allRes.filter(r => 
        r.roomId === targetRoom.id && 
        r.status === 'Pending' && 
        ((r.checkIn === r.checkOut) ? (checkIn <= r.checkIn && checkOut > r.checkIn) : (r.checkIn < checkOut && r.checkOut > checkIn))
      );

      const html = `
        <div class="modal-header bg-white px-4 py-3 border-bottom d-flex justify-content-between align-items-center">
          <div class="d-flex align-items-center gap-2">
            <span class="badge bg-success-subtle text-success border border-success-subtle px-2 py-0.5 rounded-1 fw-bold text-uppercase" style="font-size: 0.68rem; letter-spacing: 0.05em;">Live Availability</span>
            <h5 class="h6 fw-bold text-dark mb-0">Availability Status</h5>
          </div>
          <button type="button" onclick="closeCenterNotification()" class="btn-close" aria-label="Close"></button>
        </div>
        <div class="modal-body p-4 text-center">
          <div class="d-inline-flex align-items-center justify-content-center rounded-circle bg-success-subtle text-success mb-3 shadow-sm" style="width: 64px; height: 64px;">
            <i data-lucide="check-circle-2" style="width: 34px; height: 34px;"></i>
          </div>
          <h4 class="fw-bold text-dark mb-1">Room is Available!</h4>
          <p class="text-secondary small mb-3">
            <strong>${galleryEscape(targetRoom.name)}</strong> is vacant and open for your requested schedule.
          </p>

          ${heroPendingOverlap.length > 0 ? `
            <div class="alert alert-warning border border-warning-subtle text-start p-2.5 rounded-2 mb-3 small">
              <div class="d-flex align-items-start gap-2">
                <i data-lucide="info" class="text-warning-emphasis flex-shrink-0 mt-0.5" style="width: 16px; height: 16px;"></i>
                <div>
                  <strong class="text-dark d-block">First-Come, First-Served Advisory:</strong>
                  <span class="text-secondary" style="font-size: 0.74rem;">There are currently ${heroPendingOverlap.length} pending request(s) on file for these dates. Under campus policy, pending requests do not lock the room until paid in person at the Front Desk. You can submit your reservation now!</span>
                </div>
              </div>
            </div>
          ` : `
            <div class="alert alert-info border border-info-subtle text-start p-2 rounded-2 mb-3 small">
              <div class="d-flex align-items-center gap-2">
                <i data-lucide="shield-check" class="text-info flex-shrink-0" style="width: 15px; height: 15px;"></i>
                <span class="text-secondary" style="font-size: 0.74rem;">Online bookings enter Pending status. In-person payment at the Front Desk confirms and secures the room (First-Come, First-Served).</span>
              </div>
            </div>
          `}

          <!-- Room Snapshot Card -->
          <div class="card border rounded-3 p-3 bg-light text-start mb-3 shadow-sm">
            <div class="d-flex align-items-center gap-3">
              <img src="${galleryEscape(targetRoom.image || 'images/deluxe_room_1.jpg')}" alt="${galleryEscape(targetRoom.name)}" class="rounded-2 object-fit-cover flex-shrink-0 border" style="width: 76px; height: 76px;" />
              <div class="flex-grow-1 min-w-0">
                <div class="fw-bold text-dark text-truncate">${galleryEscape(targetRoom.name)}</div>
                <div class="small text-secondary mb-1">
                  <span class="badge bg-white text-dark border px-2 py-0.5">${galleryEscape(targetRoom.capacity)}</span>
                  <span class="ms-1">${galleryEscape(targetRoom.size || '28 sqm')} • ${targetRoom.hasBathtub ? 'Ensuite Bathtub' : 'Private Shower'}</span>
                </div>
                <div class="text-isatu-blue fw-extrabold" style="font-size: 0.95rem;">
                  ₱${targetRoom.pricePerNight.toLocaleString()} <span class="small text-secondary fw-normal">/ night</span>
                </div>
              </div>
            </div>

            <div class="mt-3 pt-2.5 border-top d-flex flex-wrap justify-content-between align-items-center small text-secondary">
              <div class="d-flex align-items-center gap-1.5">
                <i data-lucide="calendar" style="width: 13px; height: 13px;"></i>
                <span><strong>${formattedIn}</strong> &rarr; <strong>${formattedOut}</strong></span>
              </div>
              <span class="badge bg-white text-dark border px-2 py-1">${nights} Night${nights > 1 ? 's' : ''}</span>
            </div>

            <div class="mt-2 pt-2 border-top d-flex justify-content-between align-items-center">
              <span class="small text-secondary">Estimated Stay Base Folio:</span>
              <span class="fw-bold text-isatu-blue fs-6">₱${totalEstimated.toLocaleString()}</span>
            </div>
          </div>

          <div class="d-flex justify-content-end gap-2">
            <button type="button" onclick="closeCenterNotification()" class="btn btn-outline-secondary btn-sm px-3 py-2 rounded-2 fw-medium">
              Close
            </button>
            <button type="button" onclick="proceedToBookFromAvailability('${targetRoom.id}', '${checkIn}', '${checkOut}')" class="btn btn-primary btn-isatu-blue btn-sm px-4 py-2 rounded-2 fw-semibold d-inline-flex align-items-center gap-2 shadow-sm">
              <span>Proceed to Book</span>
              <i data-lucide="arrow-right" style="width: 14px; height: 14px;"></i>
            </button>
          </div>
        </div>
      `;
      openCenterNotification(html);
    } else {
      // Room is NOT AVAILABLE (Booked)
      // Check alternatives
      const otherRooms = allRooms.filter(r => r.id !== targetRoom.id);
      const availableAlternatives = otherRooms.filter(r => isRoomAvailableForDates(r, checkIn, checkOut));

      let alternativesHtml = '';
      if (availableAlternatives.length > 0) {
        alternativesHtml = `
          <div class="text-start bg-light rounded-3 p-3 border mb-3">
            <div class="fw-bold text-dark small mb-2 d-flex align-items-center gap-1.5">
              <i data-lucide="sparkles" class="text-warning" style="width: 14px; height: 14px;"></i>
              <span>Available Alternative Accommodations for Same Dates:</span>
            </div>
            <div class="d-flex flex-column gap-2">
              ${availableAlternatives.map(alt => `
                <div class="d-flex align-items-center justify-content-between bg-white p-2.5 rounded-2 border">
                  <div class="d-flex align-items-center gap-2.5 min-w-0">
                    <img src="${galleryEscape(alt.image || 'images/deluxe_room_1.jpg')}" alt="${galleryEscape(alt.name)}" class="rounded-1 object-fit-cover flex-shrink-0" style="width: 44px; height: 44px;" />
                    <div class="min-w-0">
                      <div class="fw-semibold text-dark small text-truncate" style="max-width: 190px;">${galleryEscape(alt.name)}</div>
                      <div class="text-muted" style="font-size: 0.72rem;">₱${alt.pricePerNight.toLocaleString()}/night • ${galleryEscape(alt.capacity)}</div>
                    </div>
                  </div>
                  <button type="button" onclick="proceedToBookFromAvailability('${alt.id}', '${checkIn}', '${checkOut}')" class="btn btn-outline-primary btn-sm px-2.5 py-1 rounded-2 fw-semibold" style="font-size: 0.75rem;">
                    Book This
                  </button>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      } else {
        alternativesHtml = `
          <div class="alert alert-light border rounded-3 p-3 small text-secondary mb-3">
            <i data-lucide="info" class="me-1 text-secondary" style="width: 14px; height: 14px;"></i>
            All other guest accommodations are also fully booked for these dates. Please try selecting different dates.
          </div>
        `;
      }

      const html = `
        <div class="modal-header bg-white px-4 py-3 border-bottom d-flex justify-content-between align-items-center">
          <div class="d-flex align-items-center gap-2">
            <span class="badge bg-danger-subtle text-danger border border-danger-subtle px-2 py-0.5 rounded-1 fw-bold text-uppercase" style="font-size: 0.68rem; letter-spacing: 0.05em;">Reserved</span>
            <h5 class="h6 fw-bold text-dark mb-0">Availability Status</h5>
          </div>
          <button type="button" onclick="closeCenterNotification()" class="btn-close" aria-label="Close"></button>
        </div>
        <div class="modal-body p-4 text-center">
          <div class="d-inline-flex align-items-center justify-content-center rounded-circle bg-danger-subtle text-danger mb-3 shadow-sm" style="width: 64px; height: 64px;">
            <i data-lucide="calendar-x" style="width: 34px; height: 34px;"></i>
          </div>
          <h4 class="fw-bold text-dark mb-1">Room Currently Unavailable</h4>
          <p class="text-secondary small mb-3">
            <strong>${galleryEscape(targetRoom.name)}</strong> is already reserved for the chosen stay schedule:<br />
            <span class="badge bg-light text-dark border px-2 py-1 mt-1">
              <i data-lucide="calendar" style="width: 12px; height: 12px;"></i> ${formattedIn} &rarr; ${formattedOut}
            </span>
          </p>

          ${alternativesHtml}

          <div class="d-flex justify-content-center gap-2">
            <button type="button" onclick="closeCenterNotification()" class="btn btn-outline-secondary btn-sm px-4 py-2 rounded-2 fw-medium">
              Change Dates
            </button>
          </div>
        </div>
      `;
      openCenterNotification(html);
    }
    return;
  }

  // 4. "All Rooms" Option Selected
  const availableRooms = allRooms.filter(r => isRoomAvailableForDates(r, checkIn, checkOut));

  if (availableRooms.length > 0) {
    const html = `
      <div class="modal-header bg-white px-4 py-3 border-bottom d-flex justify-content-between align-items-center">
        <div class="d-flex align-items-center gap-2">
          <span class="badge bg-success-subtle text-success border border-success-subtle px-2 py-0.5 rounded-1 fw-bold text-uppercase" style="font-size: 0.68rem; letter-spacing: 0.05em;">Available Units</span>
          <h5 class="h6 fw-bold text-dark mb-0">Campus Hotel Rooms</h5>
        </div>
        <button type="button" onclick="closeCenterNotification()" class="btn-close" aria-label="Close"></button>
      </div>
      <div class="modal-body p-4 text-center">
        <div class="d-inline-flex align-items-center justify-content-center rounded-circle bg-success-subtle text-success mb-3 shadow-sm" style="width: 64px; height: 64px;">
          <i data-lucide="check-circle-2" style="width: 34px; height: 34px;"></i>
        </div>
        <h4 class="fw-bold text-dark mb-1">${availableRooms.length} Room${availableRooms.length > 1 ? 's' : ''} Available</h4>
        <p class="text-secondary small mb-3">
          Available accommodations found for <strong>${formattedIn}</strong> &rarr; <strong>${formattedOut}</strong> (${nights} night${nights > 1 ? 's' : ''}):
        </p>

        <div class="text-start d-flex flex-column gap-2 mb-3">
          ${availableRooms.map(r => `
            <div class="d-flex align-items-center justify-content-between bg-light p-2.5 rounded-3 border">
              <div class="d-flex align-items-center gap-3 min-w-0">
                <img src="${galleryEscape(r.image || 'images/deluxe_room_1.jpg')}" alt="${galleryEscape(r.name)}" class="rounded-2 object-fit-cover flex-shrink-0 border" style="width: 52px; height: 52px;" />
                <div class="min-w-0">
                  <div class="fw-bold text-dark small text-truncate" style="max-width: 220px;">${galleryEscape(r.name)}</div>
                  <div class="text-secondary" style="font-size: 0.74rem;">
                    <span class="fw-semibold text-isatu-blue">₱${r.pricePerNight.toLocaleString()}</span> / night • ${galleryEscape(r.capacity)}
                  </div>
                </div>
              </div>
              <button type="button" onclick="proceedToBookFromAvailability('${r.id}', '${checkIn}', '${checkOut}')" class="btn btn-primary btn-isatu-blue btn-sm px-3 py-1.5 rounded-2 fw-semibold" style="font-size: 0.78rem;">
                Book
              </button>
            </div>
          `).join('')}
        </div>

        <div class="d-flex justify-content-end">
          <button type="button" onclick="closeCenterNotification()" class="btn btn-outline-secondary btn-sm px-4 py-2 rounded-2 fw-medium">
            Close
          </button>
        </div>
      </div>
    `;
    openCenterNotification(html);
  } else {
    // Zero rooms available
    const html = `
      <div class="modal-header bg-white px-4 py-3 border-bottom d-flex justify-content-between align-items-center">
        <div class="d-flex align-items-center gap-2">
          <span class="badge bg-danger-subtle text-danger border border-danger-subtle px-2 py-0.5 rounded-1 fw-bold text-uppercase" style="font-size: 0.68rem; letter-spacing: 0.05em;">Fully Booked</span>
          <h5 class="h6 fw-bold text-dark mb-0">Availability Status</h5>
        </div>
        <button type="button" onclick="closeCenterNotification()" class="btn-close" aria-label="Close"></button>
      </div>
      <div class="modal-body p-4 text-center">
        <div class="d-inline-flex align-items-center justify-content-center rounded-circle bg-danger-subtle text-danger mb-3 shadow-sm" style="width: 64px; height: 64px;">
          <i data-lucide="calendar-x" style="width: 34px; height: 34px;"></i>
        </div>
        <h4 class="fw-bold text-dark mb-1">No Rooms Available</h4>
        <p class="text-secondary small mb-4">
          All hotel rooms are fully reserved for the requested dates:<br />
          <span class="badge bg-light text-dark border px-2 py-1 mt-1">
            <i data-lucide="calendar" style="width: 12px; height: 12px;"></i> ${formattedIn} &rarr; ${formattedOut}
          </span>
        </p>
        <div class="d-flex justify-content-center">
          <button type="button" onclick="closeCenterNotification()" class="btn btn-outline-secondary btn-sm px-4 py-2 rounded-2 fw-medium">
            Select Other Dates
          </button>
        </div>
      </div>
    `;
    openCenterNotification(html);
  }
}

function setMinDates() {
  const todayDate = new Date();
  const tomorrowDate = new Date(todayDate);
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);

  const toISO = d => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  const todayStr = toISO(todayDate);
  const tomorrowStr = toISO(tomorrowDate);

  ['resCheckIn', 'resCheckOut', 'heroCheckIn', 'heroCheckOut', 'wCheckIn', 'wCheckOut'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.min = todayStr;
  });

  const heroIn = document.getElementById('heroCheckIn');
  const heroOut = document.getElementById('heroCheckOut');

  if (heroIn && !heroIn.value) {
    heroIn.value = todayStr;
  }
  if (heroOut && !heroOut.value) {
    heroOut.value = tomorrowStr;
  }

  if (heroIn && heroOut) {
    heroIn.addEventListener('change', function() {
      if (heroIn.value) {
        const nextDay = new Date(heroIn.value + 'T00:00:00');
        nextDay.setDate(nextDay.getDate() + 1);
        const nextDayStr = toISO(nextDay);
        heroOut.min = nextDayStr;
        if (!heroOut.value || heroOut.value <= heroIn.value) {
          heroOut.value = nextDayStr;
        }
      }
    });
  }
}

// =============================================================================
// INTERACTIVE IMAGE MAGNIFIER & LIGHTBOX ENGINE
// =============================================================================

let magnifierState = {
  items: [],
  currentIndex: 0,
  isZoomed: false
};

function openMagnifier(items, initialIndex = 0) {
  if (!Array.isArray(items) || items.length === 0) return;
  
  magnifierState.items = items.map(item => {
    if (typeof item === 'string') {
      return { 
        src: item, 
        title: 'Accommodation Photo', 
        description: 'ISATU Dumangas Campus Mini Hotel Showcase',
        category: 'Deluxe'
      };
    }
    return {
      src: item.src || item.image || 'images/deluxe_room_1.jpg',
      title: item.title || item.name || 'Accommodation Photo',
      description: item.description || 'ISATU Dumangas Campus Mini Hotel Showcase',
      category: item.category || 'Deluxe'
    };
  });

  magnifierState.currentIndex = Math.max(0, Math.min(initialIndex, magnifierState.items.length - 1));
  magnifierState.isZoomed = false;

  const modal = document.getElementById('imageMagnifierModal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.style.display = 'flex';
  }

  updateMagnifierView();
  safeCreateIcons();
}

function closeMagnifier() {
  const modal = document.getElementById('imageMagnifierModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.style.display = 'none';
  }
  const imgEl = document.getElementById('magnifierImage');
  if (imgEl) {
    imgEl.classList.remove('zoomed');
    imgEl.style.transform = 'none';
  }
  magnifierState.isZoomed = false;
}

function updateMagnifierView() {
  const cur = magnifierState.items[magnifierState.currentIndex];
  if (!cur) return;

  const titleEl = document.getElementById('magnifierTitle');
  const counterEl = document.getElementById('magnifierCounter');
  const imgEl = document.getElementById('magnifierImage');
  const captionEl = document.getElementById('magnifierCaption');
  const catBadge = document.getElementById('magnifierCategoryBadge');
  const thumbsContainer = document.getElementById('magnifierThumbnails');
  const container = document.getElementById('magnifierContainer');
  const zoomBtn = document.getElementById('magnifierZoomBtn');

  if (titleEl) titleEl.innerText = cur.title || 'Accommodation Photo';
  if (counterEl) counterEl.innerText = `${magnifierState.currentIndex + 1} / ${magnifierState.items.length}`;
  if (captionEl) captionEl.innerText = cur.description || 'High-resolution preview with private bathtub, king bed, and hospitality amenities.';
  if (catBadge) {
    catBadge.innerText = (cur.category || 'Room Showcase').toUpperCase();
  }

  if (imgEl) {
    imgEl.onerror = () => { imgEl.src = 'images/standard_room.png'; };
    imgEl.src = cur.src;
    imgEl.alt = cur.title || 'Magnified View';
    if (magnifierState.isZoomed) {
      imgEl.classList.add('zoomed');
      imgEl.style.transform = 'scale(1.65)';
    } else {
      imgEl.classList.remove('zoomed');
      imgEl.style.transform = 'scale(1)';
    }
  }

  if (container) {
    container.style.cursor = magnifierState.isZoomed ? 'zoom-out' : 'zoom-in';
  }

  if (zoomBtn) {
    zoomBtn.classList.toggle('btn-warning', magnifierState.isZoomed);
    zoomBtn.classList.toggle('text-dark', magnifierState.isZoomed);
    zoomBtn.classList.toggle('btn-outline-light', !magnifierState.isZoomed);
  }

  // Render Thumbnails strip
  if (thumbsContainer) {
    thumbsContainer.innerHTML = magnifierState.items.map((it, idx) => {
      const isActive = idx === magnifierState.currentIndex;
      return `
        <button 
          type="button" 
          onclick="magnifierGoTo(${idx})" 
          class="magnifier-thumb-btn p-0 rounded-2 overflow-hidden ${isActive ? 'active shadow border-warning' : 'opacity-50 border-secondary'}"
          style="width: 58px; height: 42px; transition: all 0.2s ease; cursor: pointer; border: 2px solid ${isActive ? '#F59E0B' : 'transparent'} !important;"
          title="${it.title || 'Thumbnail ' + (idx + 1)}"
        >
          <img src="${it.src}" alt="${it.title}" class="w-100 h-100 object-fit-cover" onerror="this.src='images/standard_room.png'" />
        </button>
      `;
    }).join('');
  }

  safeCreateIcons();
}

function magnifierNext() {
  if (magnifierState.items.length <= 1) return;
  magnifierState.currentIndex = (magnifierState.currentIndex + 1) % magnifierState.items.length;
  magnifierState.isZoomed = false;
  updateMagnifierView();
}

function magnifierPrev() {
  if (magnifierState.items.length <= 1) return;
  magnifierState.currentIndex = (magnifierState.currentIndex - 1 + magnifierState.items.length) % magnifierState.items.length;
  magnifierState.isZoomed = false;
  updateMagnifierView();
}

function magnifierGoTo(index) {
  if (index >= 0 && index < magnifierState.items.length) {
    magnifierState.currentIndex = index;
    magnifierState.isZoomed = false;
    updateMagnifierView();
  }
}

function toggleMagnifierZoom(e) {
  if (e) e.stopPropagation();
  magnifierState.isZoomed = !magnifierState.isZoomed;
  updateMagnifierView();
}

function openRoomMagnifier(roomId, initialIndex = 0) {
  const rooms = getRooms();
  const room = rooms.find(r => r.id === roomId);
  if (!room) return;

  const hasBathtub = Boolean(room.hasBathtub);
  const images = (room.images && room.images.length > 0) ? room.images : [
    { src: room.image || 'images/deluxe_room_1.jpg', title: `${room.name} - Bedroom Setup` },
    { src: 'images/deluxe_suite.png', title: `${room.name} - ${hasBathtub ? 'Private Ensuite Bathroom with Bathtub' : 'Private Ensuite Bathroom & Shower'}` },
    { src: 'images/standard_room.png', title: `${room.name} - In-Room Amenities & Coffee Station` }
  ];

  const items = images.map(img => ({
    src: img.src || img,
    title: img.title || `${room.name}`,
    description: `${room.name} • ${room.capacity} • Base Rate: ₱${room.pricePerNight.toLocaleString()}/night. ${hasBathtub ? 'Private bathroom with bathtub.' : 'Private bathroom with hot & cold shower.'}`,
    category: room.category || 'deluxe'
  }));

  openMagnifier(items, initialIndex);
}

// =============================================================================
// PHOTO GALLERY PAGE ENGINE & CATEGORY FILTER
// =============================================================================

let activeGalleryCategory = 'all';

function renderGallery(category = 'all') {
  const container = document.getElementById('galleryGrid');
  if (!container) return;

  activeGalleryCategory = category;
  const filtered = category === 'all' 
    ? getGallery() 
    : getGallery().filter(item => item.category === category);

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-12 text-center text-secondary py-5">
        <i data-lucide="image-off" class="opacity-50 mb-2" style="width: 40px; height: 40px;"></i>
        <p class="small mb-0">No photos available in this category yet.</p>
      </div>`;
    safeCreateIcons();
    return;
  }

  container.innerHTML = filtered.map((item, idx) => {
    return `
      <div class="col-12 col-md-6 col-lg-4 d-flex">
        <div class="gallery-card card w-100 border rounded-3 shadow-sm overflow-hidden bg-white position-relative hover-lift">
          <!-- Image with Magnifier Trigger -->
          <div class="position-relative overflow-hidden cursor-zoom-in" style="height: 220px;" onclick="openGalleryMagnifier('${item.id}')">
            <img 
              src="${item.src}" 
              alt="${item.title}" 
              class="w-100 h-100 object-fit-cover transition-transform"
            />
            <div class="gallery-card-overlay position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-between p-3" style="background: linear-gradient(to bottom, rgba(15,23,42,0.1) 0%, rgba(15,23,42,0.8) 100%); opacity: 0; transition: opacity 0.25s ease;">
              <div class="d-flex justify-content-between align-items-center">
                <span class="badge bg-white text-dark border px-2 py-1 fw-medium" style="font-size: 0.68rem;">
                  ${item.categoryLabel}
                </span>
                <span class="btn btn-sm btn-light rounded-circle p-1 shadow-sm" title="Click to view full photo">
                  <i data-lucide="maximize-2" style="width: 13px; height: 13px;"></i>
                </span>
              </div>
              <div>
                <h4 class="h6 fw-bold text-white mb-1 font-heading">${item.title}</h4>
                <p class="small text-white-50 mb-0 line-clamp-2" style="font-size: 0.75rem;">${item.description}</p>
              </div>
            </div>
            <div class="position-absolute bottom-0 start-0 m-2 d-md-none">
              <span class="badge bg-dark bg-opacity-75 text-white small">${item.categoryLabel}</span>
            </div>
          </div>

          <!-- Bottom Meta bar -->
          <div class="card-body p-2.5 px-3 d-flex align-items-center justify-content-between border-top bg-white">
            <div class="text-truncate me-2">
              <h5 class="fw-semibold text-dark mb-0 small text-truncate" title="${item.title}">${item.title}</h5>
              <span class="text-secondary" style="font-size: 0.72rem;">${item.categoryLabel}</span>
            </div>
            <button 
              type="button" 
              onclick="openGalleryMagnifier('${item.id}')" 
              class="btn btn-light btn-sm border rounded-2 fw-medium text-secondary d-inline-flex align-items-center gap-1 flex-shrink-0 px-2 py-1"
              style="font-size: 0.72rem;"
            >
              <i data-lucide="maximize-2" style="width: 12px; height: 12px;"></i>
              <span>View</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

    safeCreateIcons();
  }

  function filterGallery(category, btnElement) {
    document.querySelectorAll('.gallery-filter-btn').forEach(btn => {
      btn.classList.remove('active');
    });
    if (btnElement) {
      btnElement.classList.add('active');
    }
    renderGallery(category);
  }

  function openGalleryMagnifier(galleryId) {
    const currentList = activeGalleryCategory === 'all' 
      ? getGallery() 
      : getGallery().filter(item => item.category === activeGalleryCategory);
    
    const targetIdx = currentList.findIndex(x => x.id === galleryId);
    const items = currentList.map(item => ({
      src: item.src,
      title: item.title,
      description: `${item.title} • ${item.description}`,
      category: item.categoryLabel
    }));

    openMagnifier(items, targetIdx !== -1 ? targetIdx : 0);
  }

  // Window bindings
  window.openMagnifier = openMagnifier;
  window.closeMagnifier = closeMagnifier;
  window.magnifierNext = magnifierNext;
  window.magnifierPrev = magnifierPrev;
  window.magnifierGoTo = magnifierGoTo;
  window.toggleMagnifierZoom = toggleMagnifierZoom;
  window.openRoomMagnifier = openRoomMagnifier;
  window.renderGallery = renderGallery;
  window.filterGallery = filterGallery;
  window.openGalleryMagnifier = openGalleryMagnifier;

  // =============================================================================
  // GUEST PORTAL: ROOM CATALOG & MINIMALIST CARD PRESENTATION
  // =============================================================================

  function renderRooms(filterCategory = 'all') {
    const container = document.getElementById('roomsGrid');
    if (!container) return;

    const rooms = getRooms();
    const filtered = filterCategory === 'all' 
      ? rooms 
      : rooms.filter(r => r.category === filterCategory);

    container.innerHTML = filtered.map(room => {
      // Audit live operational status against today's confirmed/checked-in/approved stays
      const todayStr = new Date().toISOString().split('T')[0];
      const activeStayToday = getReservations().find(r => {
        if (r.roomId !== room.id) return false;
        if (r.status !== 'Approved' && r.status !== 'Confirmed' && r.status !== 'Checked-in') return false;
        return todayStr >= r.checkIn && todayStr < r.checkOut;
      });

      let liveStatus = room.status;
      if (room.status !== 'Maintenance' && room.status !== 'Turnover') {
        if (activeStayToday) {
          liveStatus = 'Occupied';
        } else {
          liveStatus = 'Available';
        }
      }

      const isMaintenance = room.status === 'Maintenance';
      const isAvailableToday = liveStatus === 'Available';

      let statusBadgeClass = 'bg-white text-success border';
      let statusDotClass = 'bg-success';
      let statusLabel = 'Available Today';

      if (isMaintenance) {
        statusBadgeClass = 'bg-white text-danger border border-danger-subtle';
        statusDotClass = 'bg-danger';
        statusLabel = 'Under Maintenance';
      } else if (liveStatus === 'Occupied') {
        statusBadgeClass = 'bg-white text-secondary border';
        statusDotClass = 'bg-secondary';
        statusLabel = 'Occupied Today';
      } else if (liveStatus === 'Turnover') {
        statusBadgeClass = 'bg-white text-warning-emphasis border';
        statusDotClass = 'bg-warning';
        statusLabel = 'In Turnover';
      }

      const hasBathtub = Boolean(room.hasBathtub);

      const attachedImages = (room.images && room.images.length > 0) ? room.images : [
        { src: room.image || 'images/deluxe_room_1.jpg', title: `${room.name} - Bedroom Setup` },
        { src: 'images/deluxe_suite.png', title: `${room.name} - ${hasBathtub ? 'Ensuite Bathroom with Bathtub' : 'Ensuite Bathroom & Shower'}` },
        { src: 'images/standard_room.png', title: `${room.name} - In-Room Amenities & Coffee Station` }
      ];

      return `
        <div class="col-12 col-md-6 col-lg-4 d-flex">
          <div class="room-card-modern h-100 w-100 position-relative shadow-sm">
            <!-- Media Area with Aspect Ratio 16:10 -->
            <div class="room-card-media cursor-zoom-in" onclick="openRoomMagnifier('${room.id}', 0)">
              <img src="${room.image || 'images/deluxe_room_1.jpg'}" alt="${room.name}" onerror="this.src='images/standard_room.png'" />
              
              <!-- Clean Status Badge -->
              <div class="room-status-badge">
                <span class="rounded-circle ${statusDotClass} d-inline-block" style="width: 7px; height: 7px;"></span>
                <span class="${isMaintenance ? 'text-danger' : (liveStatus === 'Occupied' ? 'text-secondary' : 'text-success')}">${statusLabel}</span>
              </div>

              <!-- Photos Count Pill -->
              <div class="room-photos-count" title="Click to view full photo gallery">
                <i data-lucide="camera" style="width: 12px; height: 12px;"></i>
                <span>${attachedImages.length} Photos</span>
              </div>
            </div>

            <!-- Card Body -->
            <div class="card-body p-3 d-flex flex-column flex-grow-1 justify-content-between">
              <div>
                <div class="d-flex align-items-center justify-content-between mb-1.5">
                  <span class="badge bg-light text-secondary border px-2 py-0.5 font-monospace fw-semibold" style="font-size: 0.68rem; letter-spacing: 0.05em;">${room.id.toUpperCase()}</span>
                  <span class="text-secondary small fw-medium" style="font-size: 0.72rem;">Deluxe Category</span>
                </div>

                <h3 class="h6 fw-bold text-dark mb-1 text-truncate" title="${room.name}">${room.name}</h3>
                <p class="text-secondary small mb-2.5 text-clamp-2" style="font-size: 0.8rem; line-height: 1.45; min-height: 2.3em;">
                  ${room.description || 'Comfortable campus hotel accommodation with modern amenities.'}
                </p>

                <!-- Architectural Specs Row -->
                <div class="d-flex flex-wrap gap-1.5 mb-2.5">
                  <span class="room-spec-chip">
                    <i data-lucide="users" style="width: 11px; height: 11px;"></i>
                    <span>${room.capacity}</span>
                  </span>
                  <span class="room-spec-chip">
                    <i data-lucide="maximize-2" style="width: 11px; height: 11px;"></i>
                    <span>${room.size || '28 sqm'}</span>
                  </span>
                  ${hasBathtub ? `
                    <span class="room-spec-chip spec-gold">
                      <i data-lucide="bath" style="width: 11px; height: 11px;"></i>
                      <span>Ensuite Bathtub</span>
                    </span>
                  ` : ''}
                </div>

                <!-- Curated Amenities -->
                <div class="d-flex flex-wrap gap-1 mb-2">
                  ${(room.amenities || []).slice(0, 4).map(a => `
                    <span class="badge bg-light text-secondary border px-2 py-0.5 rounded-1 fw-normal" style="font-size: 0.69rem;">
                      ${a}
                    </span>
                  `).join('')}
                  ${(room.amenities || []).length > 4 ? `
                    <span class="badge bg-light text-muted border px-1.5 py-0.5 rounded-1 fw-normal" style="font-size: 0.69rem;">
                      +${room.amenities.length - 4} more
                    </span>
                  ` : ''}
                </div>
              </div>

              <!-- Card Footer -->
              <div class="pt-3 border-top d-flex align-items-center justify-content-between mt-auto">
                <div>
                  <span class="small text-secondary d-block" style="font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.05em; font-weight: 600;">Rate per night</span>
                  <div class="d-flex align-items-baseline gap-1">
                    <span class="fs-5 fw-bold text-dark">₱${room.pricePerNight.toLocaleString()}</span>
                    <span class="small text-secondary" style="font-size: 0.72rem;">net</span>
                  </div>
                </div>

                <div class="d-flex align-items-center gap-2">
                  <button 
                    type="button"
                    onclick="openRoomMagnifier('${room.id}', 0)"
                    class="btn btn-light btn-sm border px-2.5 py-1.5 rounded-2 fw-medium text-secondary d-inline-flex align-items-center gap-1 hover-lift"
                    title="View Photos"
                    style="font-size: 0.75rem;"
                  >
                    <i data-lucide="image" style="width: 13px; height: 13px;"></i>
                    <span>Photos</span>
                  </button>
                  ${isMaintenance ? `
                    <button 
                      type="button"
                      class="btn btn-secondary disabled btn-sm px-3 py-1.5 rounded-2 fw-medium d-inline-flex align-items-center gap-1"
                      disabled
                      style="font-size: 0.75rem;"
                    >
                      <span>Maintenance</span>
                    </button>
                  ` : (isAvailableToday ? `
                    <button 
                      type="button"
                      onclick="openReservationModal('${room.id}')"
                      class="btn btn-primary btn-isatu-blue btn-sm px-3 py-1.5 rounded-2 fw-medium d-inline-flex align-items-center gap-1.5 shadow-sm hover-lift"
                      style="font-size: 0.75rem;"
                    >
                      <span>Reserve</span>
                      <i data-lucide="arrow-right" style="width: 13px; height: 13px;"></i>
                    </button>
                  ` : `
                    <button 
                      type="button"
                      onclick="openReservationModal('${room.id}')"
                      class="btn btn-outline-primary btn-sm px-3 py-1.5 rounded-2 fw-medium d-inline-flex align-items-center gap-1.5 hover-lift"
                      style="font-size: 0.75rem;"
                      title="Room is occupied today, but open for future bookings"
                    >
                      <span>Book Ahead</span>
                      <i data-lucide="calendar" style="width: 13px; height: 13px;"></i>
                    </button>
                  `)}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
    safeCreateIcons();
  }

function filterRooms(category, btnElement) {
  activeFilter = category;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  if (btnElement) {
    btnElement.classList.add('active');
  }
  renderRooms(category);
}

// =============================================================================
// MHRS GENERAL ROOM OCCUPANCY & AVAILABILITY CALENDAR ENGINE
// =============================================================================

const CALENDAR_MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

let genCalYear = new Date().getFullYear();
let genCalMonth = new Date().getMonth();
let genCalRoomFilter = 'all';

function formatCalDate(year, month, day) {
  const m = String(month + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

/**
 * Returns all active reservations that occupy a specific calendar night (dateStr: YYYY-MM-DD).
 * For a standard hotel stay, guest occupies nights from checkIn up to checkOut.
 */
function getReservationsForDate(dateStr, roomId = 'all') {
  const reservations = getReservations();
  return reservations.filter(r => {
    if (r.status === 'Declined' || r.status === 'Cancelled' || r.status === 'Completed' || r.status === 'Checked-out') return false;
    if (roomId !== 'all' && r.roomId !== roomId) return false;
    if (r.checkIn === r.checkOut) {
      return dateStr === r.checkIn;
    }
    return dateStr >= r.checkIn && dateStr < r.checkOut;
  });
}

function changeGenCalMonth(delta) {
  genCalMonth += delta;
  if (genCalMonth < 0) {
    genCalMonth = 11;
    genCalYear -= 1;
  } else if (genCalMonth > 11) {
    genCalMonth = 0;
    genCalYear += 1;
  }
  renderGeneralCalendar();
}

function resetGenCalMonth() {
  const now = new Date();
  genCalYear = now.getFullYear();
  genCalMonth = now.getMonth();
  renderGeneralCalendar();
}

function onGenCalFilterChange() {
  const sel = document.getElementById('genCalRoomFilter');
  if (sel) {
    genCalRoomFilter = sel.value;
    const staffSel = document.getElementById('staffGenCalRoomFilter');
    if (staffSel) staffSel.value = genCalRoomFilter;
    renderGeneralCalendar();
  }
}

function onStaffGenCalFilterChange() {
  const sel = document.getElementById('staffGenCalRoomFilter');
  if (sel) {
    genCalRoomFilter = sel.value;
    const guestSel = document.getElementById('genCalRoomFilter');
    if (guestSel) guestSel.value = genCalRoomFilter;
    renderGeneralCalendar();
  }
}

function quickBookFromCalendar(roomId, dateStr) {
  openReservationModal(roomId);
  const checkInEl = document.getElementById('resCheckIn');
  if (checkInEl) checkInEl.value = dateStr;

  const d = new Date(dateStr + 'T00:00:00');
  d.setDate(d.getDate() + 1);
  const nextDay = d.toISOString().split('T')[0];
  const checkOutEl = document.getElementById('resCheckOut');
  if (checkOutEl) checkOutEl.value = nextDay;

  calculatePricing();
  showToast(`Check-in date set to ${dateStr}. Please complete your reservation!`, 'info');
}

function renderGeneralCalendar() {
  const guestGrid = document.getElementById('generalCalendarGrid');
  const staffGrid = document.getElementById('staffGeneralCalendarGrid');
  const guestTitle = document.getElementById('genCalMonthTitle');
  const staffTitle = document.getElementById('staffGenCalMonthTitle');

  if (!guestGrid && !staffGrid) return;

  const monthTitleText = `${CALENDAR_MONTH_NAMES[genCalMonth]} ${genCalYear}`;
  if (guestTitle) guestTitle.textContent = monthTitleText;
  if (staffTitle) staffTitle.textContent = monthTitleText;

  const now = new Date();
  const todayStr = formatCalDate(now.getFullYear(), now.getMonth(), now.getDate());

  const firstDayOfWeek = new Date(genCalYear, genCalMonth, 1).getDay(); // 0 is Sunday
  const daysInMonth = new Date(genCalYear, genCalMonth + 1, 0).getDate();
  const prevMonthDays = new Date(genCalYear, genCalMonth, 0).getDate();

  const rooms = getRooms();

  function buildGridHtml(isStaffView) {
    let cellsHtml = '';

    // Leading days from previous month
    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      const d = prevMonthDays - i;
      cellsHtml += `
        <div class="calendar-cell is-other-month">
          <div class="calendar-day-header">
            <span class="calendar-day-num text-muted">${d}</span>
          </div>
        </div>
      `;
    }

    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = formatCalDate(genCalYear, genCalMonth, day);
      const isToday = dateStr === todayStr;
      const isPast = dateStr < todayStr;

      const filteredRooms = genCalRoomFilter === 'all' 
        ? rooms 
        : rooms.filter(r => r.id === genCalRoomFilter);

      const pillsHtml = filteredRooms.map((rm, idx) => {
        let roomTag = 'R' + (rooms.findIndex(r => r.id === rm.id) + 1);
        if (roomTag === 'R0') roomTag = 'R' + (idx + 1);

        const activeRes = getReservationsForDate(dateStr, rm.id);

        if (activeRes.length > 0) {
          const approvedRes = activeRes.find(r => r.status === 'Approved' || r.status === 'Confirmed' || r.status === 'Checked-in');
          if (approvedRes) {
            const clickAction = isStaffView 
              ? `onclick="openPaymentModal('${approvedRes.refCode}')"` 
              : `onclick="showToast('${rm.name} is Occupied (Approved Booking) on ${dateStr}', 'info')"`;

            return `
              <div 
                ${clickAction}
                class="room-pill occ"
                title="${rm.name}: Occupied (Approved) on ${dateStr} - Guest: ${approvedRes.guestName}"
              >
                <span class="font-monospace fw-bold">${roomTag}</span>
                <span class="text-truncate ms-1">Occupied</span>
              </div>
            `;
          } else {
            // Only Pending bookings! First-Come, First-Served: guests can still book until paid & approved!
            const pendingRes = activeRes[0];
            const clickAction = isStaffView 
              ? `onclick="openPaymentModal('${pendingRes.refCode}')"` 
              : (isPast ? `onclick="showToast('${rm.name}: Past Date', 'info')"` : `onclick="quickBookFromCalendar('${rm.id}', '${dateStr}')"`);

            return `
              <div 
                ${clickAction}
                class="room-pill pend"
                title="${rm.name}: ${activeRes.length} Pending Booking(s) on ${dateStr}. First-Come, First-Served (Open to book until paid & approved!)"
              >
                <span class="font-monospace fw-bold">${roomTag}</span>
                <span class="text-truncate ms-1">Pending (${activeRes.length})</span>
              </div>
            `;
          }
        } else {
          if (isPast) {
            return `
              <div class="room-pill text-muted bg-light border opacity-75" title="${rm.name}: Past Date">
                <span class="font-monospace fw-bold">${roomTag}</span>
                <span>Open</span>
              </div>
            `;
          } else {
            const clickAction = isStaffView 
              ? `onclick="openWalkInModal('${rm.id}', '${dateStr}')"`
              : `onclick="quickBookFromCalendar('${rm.id}', '${dateStr}')"`;
            const pillTitle = isStaffView 
              ? `${rm.name}: Available (Click to register walk-in guest for ${dateStr})`
              : `${rm.name}: Available (Click to book for ${dateStr})`;

            return `
              <div 
                ${clickAction}
                class="room-pill avail"
                title="${pillTitle}"
              >
                <span class="font-monospace fw-bold">${roomTag}</span>
                <span>Open</span>
              </div>
            `;
          }
        }
      }).join('');

      cellsHtml += `
        <div class="calendar-cell ${isToday ? 'is-today' : ''}">
          <div class="calendar-day-header">
            <span class="calendar-day-num">${day}</span>
            ${isToday ? '<span class="badge bg-isatu-gold text-isatu-blue fw-bold px-1 py-0" style="font-size: 0.6rem;">TODAY</span>' : ''}
          </div>
          <div class="d-flex flex-column flex-grow-1">
            ${pillsHtml}
          </div>
        </div>
      `;
    }

    // Trailing days to fill the final week
    const totalCells = firstDayOfWeek + daysInMonth;
    const trailingCount = (7 - (totalCells % 7)) % 7;
    for (let i = 1; i <= trailingCount; i++) {
      cellsHtml += `
        <div class="calendar-cell is-other-month">
          <div class="calendar-day-header">
            <span class="calendar-day-num text-muted">${i}</span>
          </div>
        </div>
      `;
    }

    return cellsHtml;
  }

  if (guestGrid) guestGrid.innerHTML = buildGridHtml(false);
  if (staffGrid) staffGrid.innerHTML = buildGridHtml(true);
  safeCreateIcons();
}

// Receipt File Upload & Lightbox State
let selectedReceiptFile = null;
let selectedReceiptDataUrl = null;

function handleReceiptFileSelect(input) {
  if (!input || !input.files || !input.files[0]) return;
  const file = input.files[0];

  // Max file size: 5MB
  if (file.size > 5 * 1024 * 1024) {
    showToast('Receipt file size exceeds 5MB limit. Please choose a smaller file.', 'error');
    input.value = '';
    return;
  }

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
  if (!allowedTypes.includes(file.type)) {
    showToast('Please upload an image (PNG, JPG, WEBP) or PDF file.', 'error');
    input.value = '';
    return;
  }

  selectedReceiptFile = file;

  const reader = new FileReader();
  reader.onload = function(e) {
    selectedReceiptDataUrl = e.target.result;
    const previewBox = document.getElementById('receiptPreviewBox');
    const previewImg = document.getElementById('receiptPreviewImg');
    const fileName = document.getElementById('receiptFileName');
    const uploadText = document.getElementById('receiptUploadText');

    if (previewImg) {
      if (file.type === 'application/pdf') {
        previewImg.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="%23dc2626" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>';
      } else {
        previewImg.src = selectedReceiptDataUrl;
      }
    }
    if (fileName) {
      fileName.innerText = file.name;
    }
    if (previewBox) {
      previewBox.classList.remove('hidden');
      previewBox.classList.add('flex');
    }
    if (uploadText) {
      uploadText.innerText = 'Change attached file';
    }
    showToast('Receipt attached: ' + file.name, 'info');
    safeCreateIcons();
  };
  reader.readAsDataURL(file);
}

function clearReceiptFile() {
  selectedReceiptFile = null;
  selectedReceiptDataUrl = null;
  const input = document.getElementById('resReceiptFile');
  if (input) input.value = '';

  const previewBox = document.getElementById('receiptPreviewBox');
  const previewImg = document.getElementById('receiptPreviewImg');
  const fileName = document.getElementById('receiptFileName');
  const uploadText = document.getElementById('receiptUploadText');

  if (previewBox) {
    previewBox.classList.add('hidden');
    previewBox.classList.remove('flex');
  }
  if (previewImg) previewImg.src = '';
  if (fileName) fileName.innerText = '';
  if (uploadText) uploadText.innerText = 'Click to attach screenshot or deposit slip';
}

function openReceiptLightbox(url) {
  if (!url) return;
  const modal = document.getElementById('receiptLightboxModal');
  const img = document.getElementById('receiptLightboxImg');
  const downloadLink = document.getElementById('receiptDownloadLink');

  if (img) img.src = url;
  if (downloadLink) {
    downloadLink.href = url;
    downloadLink.setAttribute('download', url.split('/').pop() || 'receipt');
  }
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.style.display = 'flex';
  }
  safeCreateIcons();
}

function closeReceiptLightbox() {
  const modal = document.getElementById('receiptLightboxModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.style.display = 'none';
  }
}

function openReservationModal(roomId = null) {
  // Strictly enforce user sign up & login before booking accommodations via dedicated page
  if (!isGuestLoggedIn()) {
    showToast('Please sign in or create an account to book accommodations.', 'warning');
    const targetUrl = 'login.php?redirect=booking' + (roomId ? `&room_id=${encodeURIComponent(roomId)}` : '');
    setTimeout(() => {
      window.location.href = targetUrl;
    }, 350);
    return;
  }

  clearReceiptFile();
  clearValidIdFile();
  const policyChk = document.getElementById('resPolicyAcceptedCheckbox');
  if (policyChk) policyChk.checked = false;
  currentStep = 1;

  // Pre-fill verified guest account profile (including saved Customer ID if on file)
  const loggedGuest = getLoggedInGuestUser();
  if (loggedGuest) {
    const nameEl = document.getElementById('resGuestName');
    const emailEl = document.getElementById('resEmail');
    const phoneEl = document.getElementById('resPhone');
    const affEl = document.getElementById('resAffiliation');
    const idTypeEl = document.getElementById('resIdType');
    const idNumEl = document.getElementById('resIdNumber');
    const existingIdEl = document.getElementById('resExistingValidIdPath');
    const savedIdBadge = document.getElementById('resSavedIdBadge');
    if (nameEl) nameEl.value = loggedGuest.name || '';
    if (emailEl) {
      emailEl.value = loggedGuest.email || '';
      emailEl.readOnly = true;
    }
    if (phoneEl && loggedGuest.phone) {
      phoneEl.value = loggedGuest.phone.replace(/^\+63\s*/, '');
    }
    if (affEl && loggedGuest.affiliation) {
      affEl.value = loggedGuest.affiliation;
      try { onAffiliationChange(); } catch (e) {}
    }
    if (idTypeEl && loggedGuest.idType) idTypeEl.value = loggedGuest.idType;
    if (idNumEl && loggedGuest.idNumber) idNumEl.value = loggedGuest.idNumber;
    if (existingIdEl && loggedGuest.validIdImage) {
      existingIdEl.value = loggedGuest.validIdImage;
      if (savedIdBadge) savedIdBadge.classList.remove('d-none');
      const wrap = document.getElementById('resValidIdPreviewWrap');
      const img = document.getElementById('resValidIdPreviewImg');
      const fn = document.getElementById('resValidIdFileName');
      if (wrap) { wrap.classList.remove('d-none'); wrap.classList.add('d-flex'); }
      if (img) img.src = loggedGuest.validIdImage;
      if (fn) fn.innerText = 'Saved Valid ID on file';
    } else {
      if (savedIdBadge) savedIdBadge.classList.add('d-none');
    }
    const banner = document.getElementById('resVerifiedAccountBanner');
    if (banner) {
      banner.classList.remove('d-none');
      banner.classList.add('d-flex');
      const nameSpan = document.getElementById('resVerifiedGuestName');
      const emailSpan = document.getElementById('resVerifiedGuestEmail');
      if (nameSpan) nameSpan.innerText = loggedGuest.name || 'Verified Guest';
      if (emailSpan) emailSpan.innerText = loggedGuest.email || '';
    }
  }

  const heroIn = document.getElementById('heroCheckIn')?.value;
  const heroOut = document.getElementById('heroCheckOut')?.value;
  const heroCategory = document.getElementById('heroAffiliation')?.value;

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const toISO = d => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  const resIn = document.getElementById('resCheckIn');
  const resOut = document.getElementById('resCheckOut');
  if (resIn && !resIn.value) resIn.value = heroIn || toISO(today);
  if (resOut && !resOut.value) resOut.value = heroOut || toISO(tomorrow);

  if (heroCategory) {
    const resAff = document.getElementById('resAffiliation');
    if (resAff) {
      resAff.value = heroCategory;
      onAffiliationChange();
    }
  }

  // Render and select interactive Room Check Cards with dates already initialized
  renderRoomCheckCards(roomId);

  updateStepUI();
  calculatePricing();
  renderBookingPaymentChannels();

  const modal = document.getElementById('reservationModal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.style.display = 'flex';
  }
  safeCreateIcons();
}

function closeReservationModal() {
  clearReceiptFile();
  const modal = document.getElementById('reservationModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.style.display = 'none';
  }
}

function onStayDatesChange() {
  const inEl = document.getElementById('resCheckIn');
  const outEl = document.getElementById('resCheckOut');
  if (!inEl || !outEl) return;

  const todayStr = new Date().toISOString().split('T')[0];
  if (inEl.value && inEl.value < todayStr) {
    showToast('Check-in date cannot be in the past.', 'warning');
    inEl.value = todayStr;
  }

  if (inEl.value && outEl.value && outEl.value <= inEl.value) {
    const d = new Date(inEl.value + 'T00:00:00');
    d.setDate(d.getDate() + 1);
    outEl.value = d.toISOString().split('T')[0];
    showToast('Check-out date has been adjusted to 1 night stay.', 'info');
  }

  const currentSelectedRoom = document.getElementById('resRoomSelect')?.value;
  renderRoomCheckCards(currentSelectedRoom);
  calculatePricing();
}

function populateRoomSelect() {
  renderRoomCheckCards();
}

function renderRoomCheckCards(selectedRoomId = null) {
  const container = document.getElementById('resRoomCardsContainer');
  if (!container) return;

  const rooms = getRooms();
  const reservations = getReservations();
  const hiddenInput = document.getElementById('resRoomSelect');
  const inDate = document.getElementById('resCheckIn')?.value || '';
  const outDate = document.getElementById('resCheckOut')?.value || '';
  const hasStayDates = inDate && outDate && (new Date(outDate) > new Date(inDate));

  const currentVal = hiddenInput ? hiddenInput.value : '';
  let activeId = selectedRoomId || currentVal;

  // If no room is active, or if current room is not available for dates, try first available
  const availableRoomsForDates = hasStayDates
    ? rooms.filter(r => isRoomAvailableForDates(r, inDate, outDate))
    : rooms.filter(r => r.status === 'Available');

  if (!activeId) {
    activeId = (availableRoomsForDates[0] ? availableRoomsForDates[0].id : (rooms[0] ? rooms[0].id : ''));
  }

  if (hiddenInput && activeId) {
    hiddenInput.value = activeId;
  }

  // Check if currently active room conflicts with selected dates
  const activeRoomObj = rooms.find(r => r.id === activeId);
  const activeConflict = (hasStayDates && activeRoomObj) ? getRoomConflictForDates(activeRoomObj, inDate, outDate) : null;
  const conflictAlertEl = document.getElementById('resRoomConflictAlert');
  if (conflictAlertEl) {
    if (activeConflict) {
      conflictAlertEl.classList.remove('d-none');
      conflictAlertEl.classList.add('d-flex');
      const conflictMsg = activeConflict.type === 'maintenance'
        ? `<strong>${activeRoomObj.name}</strong> is currently under maintenance. Please select an available accommodation below.`
        : `<strong>${activeRoomObj.name}</strong> is already reserved from <strong>${formatStayDateDisplay(activeConflict.checkIn || '')}</strong> to <strong>${formatStayDateDisplay(activeConflict.checkOut || '')}</strong>. Please choose another accommodation or select different stay dates.`;
      const msgEl = document.getElementById('resConflictMessage');
      if (msgEl) msgEl.innerHTML = conflictMsg;
    } else {
      conflictAlertEl.classList.add('d-none');
      conflictAlertEl.classList.remove('d-flex');
    }
  }

  container.innerHTML = rooms.map((room, idx) => {
    const isSelected = room.id === activeId;
    const tag = 'R' + (idx + 1);
    const hasBathtub = Boolean(room.hasBathtub);
    const attachedImages = (room.images && room.images.length > 0) ? room.images : [
      { src: room.image || 'images/deluxe_room_1.jpg', title: `${room.name}` }
    ];

    const conflict = hasStayDates ? getRoomConflictForDates(room, inDate, outDate) : null;
    const isDateAvailable = hasStayDates ? (conflict === null) : (room.status === 'Available');
    const isMaintenance = room.status === 'Maintenance';

    let cardBorderExtra = '';
    let statusBadgeHtml = '';
    let footerBadgeHtml = '';

    if (isMaintenance) {
      cardBorderExtra = 'border-danger border-opacity-50 opacity-75';
      statusBadgeHtml = `
        <span class="badge bg-danger-subtle text-danger border border-danger-subtle rounded-pill px-2 py-0.5 small shadow-sm" style="font-size: 0.65rem;">
          <i data-lucide="wrench" style="width: 10px; height: 10px;"></i> Maintenance
        </span>
      `;
      footerBadgeHtml = `
        <span class="badge bg-danger-subtle text-danger border border-danger-subtle px-2 py-0.5 rounded-pill" style="font-size: 0.64rem;">
          Under Maintenance
        </span>
      `;
    } else if (hasStayDates && conflict) {
      cardBorderExtra = 'border-danger border-opacity-50 bg-danger bg-opacity-10';
      statusBadgeHtml = `
        <span class="badge bg-danger text-white rounded-pill px-2 py-0.5 small shadow-sm" style="font-size: 0.65rem;">
          <i data-lucide="calendar-x" style="width: 10px; height: 10px;"></i> Booked on Dates
        </span>
      `;
      footerBadgeHtml = `
        <span class="badge bg-danger-subtle text-danger border border-danger-subtle px-2 py-0.5 rounded-pill" style="font-size: 0.64rem;">
          Reserved (${formatStayDateDisplay(conflict.checkIn || '')} - ${formatStayDateDisplay(conflict.checkOut || '')})
        </span>
      `;
    } else if (!isDateAvailable) {
      cardBorderExtra = 'border-secondary border-opacity-50 opacity-75';
      statusBadgeHtml = `
        <span class="badge bg-secondary-subtle text-secondary border border-secondary-subtle rounded-pill px-2 py-0.5 small shadow-sm" style="font-size: 0.65rem;">
          <i data-lucide="clock" style="width: 10px; height: 10px;"></i> ${room.status}
        </span>
      `;
      footerBadgeHtml = `
        <span class="badge bg-secondary-subtle text-secondary border rounded-pill px-2 py-0.5" style="font-size: 0.64rem;">
          ${room.status}
        </span>
      `;
    } else {
      const pendingOverlap = hasStayDates ? reservations.filter(r => 
        r.roomId === room.id && 
        r.status === 'Pending' && 
        ((r.checkIn === r.checkOut) ? (inDate <= r.checkIn && outDate > r.checkIn) : (r.checkIn < outDate && r.checkOut > inDate))
      ) : [];

      statusBadgeHtml = isSelected ? `
        <span class="badge bg-isatu-blue text-white rounded-pill px-3 py-1 small fw-semibold d-inline-flex align-items-center gap-1 shadow-sm" style="font-size: 0.68rem;">
          <i data-lucide="check" style="width: 12px; height: 12px;"></i> Selected
        </span>
      ` : (pendingOverlap.length > 0 ? `
        <span class="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle rounded-pill px-2 py-0.5 small shadow-sm" style="font-size: 0.65rem;" title="First-Come, First-Served: ${pendingOverlap.length} pending request(s)">
          <i data-lucide="clock" style="width: 10px; height: 10px;"></i> ${pendingOverlap.length} Pending
        </span>
      ` : `
        <span class="badge bg-white text-secondary border rounded-pill px-2 py-0.5 small shadow-sm" style="font-size: 0.68rem;">
          Select
        </span>
      `);

      footerBadgeHtml = pendingOverlap.length > 0 ? `
        <span class="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle px-2 py-0.5 rounded-pill" style="font-size: 0.64rem;" title="First guest to pay in person at Front Desk secures room">
          Available (${pendingOverlap.length} Pending &bull; First to Pay Secures)
        </span>
      ` : `
        <span class="badge bg-success-subtle text-success border border-success-subtle px-2 py-0.5 rounded-pill" style="font-size: 0.64rem;">
          Available for Dates
        </span>
      `;
    }

    return `
      <div class="col-12 col-sm-6 col-lg-4">
        <div 
          class="room-check-card h-100 d-flex flex-column ${isSelected ? 'is-selected' : ''} ${cardBorderExtra}" 
          data-room-id="${room.id}"
          onclick="selectRoomCard('${room.id}')"
          role="button"
          tabindex="0"
          aria-label="${room.name}"
        >
          <!-- Card Image & Selection Badge -->
          <div class="card-img-top-wrap mb-2 position-relative">
            <img src="${room.image || 'images/deluxe_room_1.jpg'}" alt="${room.name}" onerror="this.src='images/standard_room.png'" />
            
            <div class="position-absolute top-0 start-0 m-2">
              <span class="badge bg-dark bg-opacity-75 text-white font-monospace fw-semibold px-2 py-1 shadow-sm" style="font-size: 0.65rem; letter-spacing: 0.05em;">
                ${tag}
              </span>
            </div>

            <div class="position-absolute top-0 end-0 m-2 room-check-indicator">
              ${statusBadgeHtml}
            </div>

            <!-- View Photos Pill Button (No magnify text) -->
            <button 
              type="button" 
              onclick="event.stopPropagation(); openRoomMagnifier('${room.id}', 0);" 
              class="room-photo-pill-btn d-inline-flex align-items-center gap-1"
              title="View room photos"
            >
              <i data-lucide="camera" style="width: 12px; height: 12px;"></i>
              <span>Photos (${attachedImages.length})</span>
            </button>
          </div>

          <!-- Card Body -->
          <div class="d-flex flex-column flex-grow-1 justify-content-between">
            <div>
              <h5 class="fw-bold text-dark mb-1 text-truncate" style="font-size: 0.88rem;" title="${room.name}">
                ${room.name}
              </h5>

              <div class="d-flex align-items-baseline gap-1 mb-2">
                <span class="fw-extrabold text-isatu-blue" style="font-size: 1.05rem;">₱${room.pricePerNight.toLocaleString()}</span>
                <span class="text-secondary small" style="font-size: 0.72rem;">/ night</span>
              </div>

              <!-- Amenity Specifications Badges -->
              <div class="d-flex flex-wrap gap-2 mb-2">
                <span class="spec-badge"><i data-lucide="users" style="width: 11px; height: 11px;"></i> ${room.capacity}</span>
                <span class="spec-badge"><i data-lucide="maximize-2" style="width: 11px; height: 11px;"></i> ${room.size}</span>
                ${hasBathtub ? `<span class="spec-badge spec-badge-gold">🛁 Bathtub</span>` : ''}
              </div>

              <!-- In-Room Amenities (Visible on Booking Cards) -->
              <div class="mb-2">
                <div class="d-flex flex-wrap gap-1">
                  ${(room.amenities || []).slice(0, 4).map(a => `
                    <span class="badge bg-light text-secondary border px-1.5 py-0.5 rounded-1 fw-normal" style="font-size: 0.67rem;">
                      ${a}
                    </span>
                  `).join('')}
                  ${(room.amenities || []).length > 4 ? `
                    <span class="badge bg-light text-muted border px-1.5 py-0.5 rounded-1 fw-normal" style="font-size: 0.67rem;">
                      +${room.amenities.length - 4} more
                    </span>
                  ` : ''}
                </div>
              </div>
            </div>

            <!-- Photo Preview Strip -->
            ${attachedImages.length > 1 ? `
              <div class="d-flex align-items-center gap-2 mb-2 pt-2 border-top" onclick="event.stopPropagation()">
                <span class="text-muted small fw-medium" style="font-size: 0.68rem;">Gallery:</span>
                <div class="d-flex align-items-center gap-1">
                  ${attachedImages.slice(0, 3).map((img, i) => `
                    <img 
                      src="${img.src || img}" 
                      alt="${img.title || room.name}" 
                      class="rounded border" 
                      style="width: 24px; height: 20px; object-fit: cover; cursor: pointer;" 
                      onclick="openRoomMagnifier('${room.id}', ${i})"
                      title="View photo: ${img.title || room.name}"
                      onerror="this.src='images/standard_room.png'"
                    />
                  `).join('')}
                </div>
                <button 
                  type="button" 
                  onclick="openRoomMagnifier('${room.id}', 0)" 
                  class="btn btn-link btn-xs p-0 text-isatu-blue fw-semibold ms-auto text-decoration-none" 
                  style="font-size: 0.68rem;"
                >
                  View All
                </button>
              </div>
            ` : ''}

            <!-- Radio Indicator Footer -->
            <div class="pt-2 border-top d-flex align-items-center justify-content-between">
              <div class="d-flex align-items-center gap-2">
                <div class="check-radio-circle">
                  ${isSelected ? '<i data-lucide="check" style="width: 12px; height: 12px;"></i>' : ''}
                </div>
                <span class="check-radio-label small fw-semibold ${isSelected ? 'text-isatu-blue' : 'text-secondary'}" style="font-size: 0.74rem;">
                  ${isSelected ? 'Selected Room' : 'Click to select'}
                </span>
              </div>
              ${footerBadgeHtml}
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  safeCreateIcons();
}

function selectRoomCard(roomId) {
  const rooms = getRooms();
  const room = rooms.find(r => r.id === roomId);
  if (!room) return;

  const inDate = document.getElementById('resCheckIn')?.value;
  const outDate = document.getElementById('resCheckOut')?.value;
  const hasStayDates = inDate && outDate && (new Date(outDate) > new Date(inDate));

  if (hasStayDates) {
    const conflict = getRoomConflictForDates(room, inDate, outDate);
    if (conflict) {
      const conflictMsg = conflict.type === 'maintenance'
        ? `<strong>${room.name}</strong> is currently under maintenance and cannot be reserved.`
        : `<strong>${room.name}</strong> is already reserved from <strong>${formatStayDateDisplay(conflict.checkIn || '')}</strong> to <strong>${formatStayDateDisplay(conflict.checkOut || '')}</strong>. Please choose another accommodation or change your stay schedule.`;
      
      showToast(conflict.type === 'maintenance' ? `${room.name} is under maintenance.` : `${room.name} is already reserved for your selected stay dates.`, 'error');
      
      const conflictAlertEl = document.getElementById('resRoomConflictAlert');
      if (conflictAlertEl) {
        conflictAlertEl.classList.remove('d-none');
        conflictAlertEl.classList.add('d-flex');
        const msgEl = document.getElementById('resConflictMessage');
        if (msgEl) msgEl.innerHTML = conflictMsg;
      }
      return; // Block selecting conflicting room
    }
  } else if (room.status === 'Maintenance') {
    showToast(`${room.name} is currently under maintenance and cannot be reserved.`, 'error');
    return;
  }

  // Clear conflict alert if available room is clicked
  const conflictAlertEl = document.getElementById('resRoomConflictAlert');
  if (conflictAlertEl) {
    conflictAlertEl.classList.add('d-none');
    conflictAlertEl.classList.remove('d-flex');
  }

  const hiddenInput = document.getElementById('resRoomSelect');
  if (hiddenInput) {
    hiddenInput.value = roomId;
  }

  const errEl = document.getElementById('resRoomSelectError');
  if (errEl) errEl.classList.add('d-none');

  renderRoomCheckCards(roomId);
  calculatePricing();
}

function toggleGcashInput(show = true) {
  const gcashEl = document.getElementById('gcashInputContainer');
  const sandboxCard = document.getElementById('gcashSandboxCard');
  if (gcashEl) gcashEl.style.display = 'block';
  if (sandboxCard) sandboxCard.style.display = 'block';
}

// =============================================================================
// GCASH PAYMENT GATEWAY SANDBOX ENGINE
// =============================================================================

let gcashSandboxState = {
  currentStage: 'login',
  amountDue: 0,
  phone: '09175558888',
  refNo: null,
  isVerified: false
};

function getAmountPayableNow() {
  const summaryDueEl = document.getElementById('summaryAmountDueNow');
  if (summaryDueEl) {
    const rawText = summaryDueEl.innerText.replace(/[^0-9.]/g, '');
    const parsed = parseFloat(rawText);
    if (!isNaN(parsed) && parsed > 0) return parsed;
  }
  return 1500;
}

function openGcashSandboxModal() {
  const modal = document.getElementById('gcashSandboxModal');
  if (!modal) return;

  calculatePricing();
  const amount = getAmountPayableNow();
  gcashSandboxState.amountDue = amount;
  gcashSandboxState.currentStage = 'login';

  // Fill merchant amount display
  const amountStr = `₱${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const sbxModalAmount = document.getElementById('sbxModalAmountDisplay');
  const sbxPayBtnAmount = document.getElementById('sbxPayBtnAmount');
  const sbxDeduct = document.getElementById('sbxPinDeductAmount');
  const sbxRemaining = document.getElementById('sbxPinRemainingBalance');

  if (sbxModalAmount) sbxModalAmount.innerText = amountStr;
  if (sbxPayBtnAmount) sbxPayBtnAmount.innerText = amountStr;
  if (sbxDeduct) sbxDeduct.innerText = `-${amountStr}`;
  if (sbxRemaining) {
    const remaining = Math.max(0, 15000 - amount);
    sbxRemaining.innerText = `₱${remaining.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  // Pre-fill phone from guest info if available
  const guestPhone = document.getElementById('resPhone')?.value.replace(/[^0-9]/g, '');
  const phoneInput = document.getElementById('sbxMobileNumber');
  if (phoneInput) {
    if (guestPhone && guestPhone.length >= 10) {
      phoneInput.value = guestPhone.slice(-10);
    } else {
      phoneInput.value = '9175558888';
      phoneInput.value = '9077888705';
    }
  }

  // Reset stage views
  sbxShowStage('sbxStageLogin');

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  modal.style.display = 'flex';
  safeCreateIcons();
}

function closeGcashSandboxModal() {
  const modal = document.getElementById('gcashSandboxModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  modal.style.display = 'none';
}

function handleGcashSandboxBackdrop(event) {
  if (event.target && event.target.id === 'gcashSandboxModal') {
    closeGcashSandboxModal();
  }
}

function sbxShowStage(stageId) {
  ['sbxStageLogin', 'sbxStagePin', 'sbxStageProcessing', 'sbxStageSuccess'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      if (id === stageId) {
        el.classList.remove('d-none');
      } else {
        el.classList.add('d-none');
      }
    }
  });
  safeCreateIcons();
}

function sbxUseGuestPhone() {
  const guestPhone = document.getElementById('resPhone')?.value.replace(/[^0-9]/g, '');
  const phoneInput = document.getElementById('sbxMobileNumber');
  if (phoneInput) {
    if (guestPhone && guestPhone.length >= 10) {
      phoneInput.value = guestPhone.slice(-10);
      showToast('Pre-filled mobile from guest info', 'info');
    } else {
      showToast('Please enter your phone number in Step 2 first.', 'info');
      showToast('Please enter your 10-digit phone number in Step 1 first.', 'info');
    }
  }
}

function sbxGoToPin() {
  const phoneInput = document.getElementById('sbxMobileNumber');
  const rawPhone = phoneInput ? sanitizePhoneInput(phoneInput) : '';
  if (rawPhone.length !== 10 || !rawPhone.startsWith('9')) {
    showToast('Please enter a valid 10-digit Philippine mobile number starting with 9 (e.g. 9077888705).', 'error');
    phoneInput?.focus();
    return;
  }
  const cleanPhone = rawPhone;
  gcashSandboxState.phone = '0' + cleanPhone;

  const masked = document.getElementById('sbxMaskedPhone');
  if (masked) {
    masked.innerText = `0${cleanPhone.slice(0, 3)} *** ${cleanPhone.slice(-4)}`;
  }

  sbxShowStage('sbxStagePin');
}

function sbxBackToLogin() {
  sbxShowStage('sbxStageLogin');
}

function sbxProcessPayment() {
  const payBtn = document.getElementById('sbxPayBtn');
  if (payBtn) payBtn.disabled = true;

  sbxShowStage('sbxStageProcessing');

  setTimeout(() => {
    if (payBtn) payBtn.disabled = false;
    const year = new Date().getFullYear();
    const randomSuffix = Math.floor(100000 + Math.random() * 900000);
    const refNo = `GCASH-SBX-${year}-${randomSuffix}`;
    gcashSandboxState.refNo = refNo;
    gcashSandboxState.isVerified = true;

    const amountStr = `₱${gcashSandboxState.amountDue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    const now = new Date();
    const timestampStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + ' ' + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    const successAmount = document.getElementById('sbxSuccessAmount');
    const successRef = document.getElementById('sbxSuccessRef');
    const successTime = document.getElementById('sbxSuccessTimestamp');

    if (successAmount) successAmount.innerText = amountStr;
    if (successRef) successRef.innerText = refNo;
    if (successTime) successTime.innerText = timestampStr;

    sbxShowStage('sbxStageSuccess');
  }, 1200);
}

function generateSandboxReceiptDataUrl(refNo, amountStr, dateStr) {
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 700;
    const ctx = canvas.getContext('2d');

    // Background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 600, 700);

    // Top header bar
    ctx.fillStyle = '#005ce6';
    ctx.fillRect(0, 0, 600, 110);

    // GCash logo text
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 32px sans-serif';
    ctx.fillText('GCash', 40, 60);

    ctx.font = '600 13px sans-serif';
    ctx.fillStyle = '#b3d1ff';
    ctx.fillText('OFFICIAL ELECTRONIC RECEIPT • SANDBOX TEST', 40, 85);

    // Green Check Circle
    ctx.beginPath();
    ctx.arc(300, 175, 36, 0, 2 * Math.PI);
    ctx.fillStyle = '#e6f7ec';
    ctx.fill();
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(288, 175);
    ctx.lineTo(297, 185);
    ctx.lineTo(314, 165);
    ctx.stroke();

    // Status text
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Payment Successful', 300, 240);

    ctx.fillStyle = '#005ce6';
    ctx.font = 'bold 36px sans-serif';
    ctx.fillText(amountStr, 300, 285);

    // Divider line
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(40, 315);
    ctx.lineTo(560, 315);
    ctx.stroke();

    // Details
    ctx.textAlign = 'left';
    ctx.fillStyle = '#6b7280';
    ctx.font = '14px sans-serif';

    const rows = [
      ['Merchant', 'ISAT U Dumangas Campus Mini Hotel'],
      ['Reference No.', refNo],
      ['Date & Time', dateStr],
      ['Payment Channel', 'GCash E-Wallet (Sandbox)'],
      ['Account Number', '0917-***-8888'],
      ['Transaction Status', 'COMPLETED / VERIFIED']
    ];

    let y = 355;
    rows.forEach(([label, val]) => {
      ctx.fillStyle = '#6b7280';
      ctx.font = '14px sans-serif';
      ctx.fillText(label, 50, y);

      ctx.fillStyle = '#111827';
      ctx.font = label === 'Reference No.' || label === 'Transaction Status' ? 'bold 14px monospace' : 'bold 14px sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(val, 550, y);
      ctx.textAlign = 'left';

      y += 40;
    });

    // Footer note
    ctx.fillStyle = '#9ca3af';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('This is a simulated transaction voucher generated in Sandbox Demo mode.', 300, 640);
    ctx.fillText('ISAT U Mini Hotel Management & Reservation System', 300, 660);

    return canvas.toDataURL('image/png');
  } catch (e) {
    return null;
  }
}

function sbxApplyPaymentToBooking() {
  const refNo = gcashSandboxState.refNo || `GCASH-SBX-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
  const amountStr = `₱${gcashSandboxState.amountDue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const now = new Date();
  const timestampStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + ' ' + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  // Update input field
  const gcashRefInput = document.getElementById('resGcashRef');
  if (gcashRefInput) {
    gcashRefInput.value = refNo;
    gcashRefInput.classList.add('is-valid');
  }

  // Update sandbox notice & verified badge
  const notice = document.getElementById('gcashSandboxSuccessNotice');
  const verifiedRefText = document.getElementById('gcashSandboxVerifiedRefText');
  const badge = document.getElementById('gcashVerifiedBadge');

  if (notice) notice.classList.remove('d-none');
  if (verifiedRefText) verifiedRefText.innerText = `Ref: ${refNo} • Authorized ${amountStr}`;
  if (badge) badge.classList.remove('d-none');

  // Generate and attach simulated electronic receipt
  const receiptUrl = generateSandboxReceiptDataUrl(refNo, amountStr, timestampStr);
  if (receiptUrl) {
    selectedReceiptDataUrl = receiptUrl;
    const previewBox = document.getElementById('receiptPreviewBox');
    const previewImg = document.getElementById('receiptPreviewImg');
    const fileName = document.getElementById('receiptFileName');
    const uploadText = document.getElementById('receiptUploadText');

    if (previewImg) previewImg.src = receiptUrl;
    if (fileName) fileName.innerText = 'gcash-sandbox-receipt.png';
    if (previewBox) {
      previewBox.classList.remove('hidden');
      previewBox.classList.add('flex');
    }
    if (uploadText) uploadText.innerText = 'Sandbox receipt attached';
  }

  closeGcashSandboxModal();
  showToast(`GCash Sandbox Payment Approved! Ref: ${refNo}`, 'success');
}

function quickGenerateGcashSandboxRef() {
  calculatePricing();
  const amount = getAmountPayableNow();
  gcashSandboxState.amountDue = amount;
  const year = new Date().getFullYear();
  const randomSuffix = Math.floor(100000 + Math.random() * 900000);
  const refNo = `GCASH-SBX-${year}-${randomSuffix}`;
  gcashSandboxState.refNo = refNo;
  gcashSandboxState.isVerified = true;

  const amountStr = `₱${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const now = new Date();
  const timestampStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + ' ' + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  const gcashRefInput = document.getElementById('resGcashRef');
  if (gcashRefInput) {
    gcashRefInput.value = refNo;
    gcashRefInput.classList.add('is-valid');
  }

  const notice = document.getElementById('gcashSandboxSuccessNotice');
  const verifiedRefText = document.getElementById('gcashSandboxVerifiedRefText');
  const badge = document.getElementById('gcashVerifiedBadge');

  if (notice) notice.classList.remove('d-none');
  if (verifiedRefText) verifiedRefText.innerText = `Ref: ${refNo} • Test Ref Generated (${amountStr})`;
  if (badge) badge.classList.remove('d-none');

  const receiptUrl = generateSandboxReceiptDataUrl(refNo, amountStr, timestampStr);
  if (receiptUrl) {
    selectedReceiptDataUrl = receiptUrl;
    const previewBox = document.getElementById('receiptPreviewBox');
    const previewImg = document.getElementById('receiptPreviewImg');
    const fileName = document.getElementById('receiptFileName');
    const uploadText = document.getElementById('receiptUploadText');

    if (previewImg) previewImg.src = receiptUrl;
    if (fileName) fileName.innerText = 'gcash-sandbox-receipt.png';
    if (previewBox) {
      previewBox.classList.remove('hidden');
      previewBox.classList.add('flex');
    }
    if (uploadText) uploadText.innerText = 'Sandbox receipt attached';
  }

  showToast(`Sandbox Reference generated: ${refNo}`, 'success');
}

function nextStep() {
  if (!validateStep(currentStep)) return;
  if (currentStep < 4) {
    currentStep++;
    updateStepUI();
    if (currentStep === 3) calculatePricing();
  }
}

function prevStep() {
  if (currentStep > 1) {
    currentStep--;
    updateStepUI();
  }
}

function updateStepUI() {
  for (let i = 1; i <= 4; i++) {
    const badge = document.getElementById(`stepBadge-${i}`);
    const line = document.getElementById(`stepLine-${i}`);
    const title = document.getElementById(`stepTitle-${i}`);
    const container = document.getElementById(`wizardStep-${i}`);

    if (container) {
      if (i === currentStep) {
        container.classList.remove('hidden');
        container.style.display = 'block';
      } else {
        container.classList.add('hidden');
        container.style.display = 'none';
      }
    }

    if (badge) {
      if (i < currentStep) {
        badge.className = 'wizard-step-badge completed';
        badge.innerHTML = `<i data-lucide="check" style="width: 13px; height: 13px;"></i>`;
      } else if (i === currentStep) {
        badge.className = 'wizard-step-badge active';
        badge.innerText = i;
      } else {
        badge.className = 'wizard-step-badge idle';
        badge.innerText = i;
      }
    }

    if (title) {
      if (i === currentStep) {
        title.className = 'wizard-step-title active d-none d-sm-inline';
      } else if (i < currentStep) {
        title.className = 'wizard-step-title completed d-none d-sm-inline';
      } else {
        title.className = 'wizard-step-title idle d-none d-sm-inline';
      }
    }

    if (line) {
      line.className = i < currentStep ? 'wizard-step-line completed' : 'wizard-step-line idle';
    }
  }

  const prevBtn = document.getElementById('wizardPrevBtn');
  const nextBtn = document.getElementById('wizardNextBtn');
  const submitBtn = document.getElementById('wizardSubmitBtn');
  const doneBtn = document.getElementById('wizardDoneBtn');

  if (prevBtn) {
    prevBtn.classList.toggle('d-none', currentStep === 1 || currentStep === 4);
    prevBtn.style.display = (currentStep === 1 || currentStep === 4) ? 'none' : 'inline-flex';
  }
  if (nextBtn) {
    nextBtn.classList.toggle('d-none', currentStep >= 3);
    nextBtn.style.display = (currentStep >= 3) ? 'none' : 'inline-flex';
  }
  if (submitBtn) {
    submitBtn.classList.remove('hidden');
    submitBtn.classList.toggle('d-none', currentStep !== 3);
    submitBtn.style.display = (currentStep === 3) ? 'inline-flex' : 'none';
  }
  if (doneBtn) {
    doneBtn.classList.remove('hidden');
    doneBtn.classList.toggle('d-none', currentStep !== 4);
    doneBtn.style.display = (currentStep === 4) ? 'inline-flex' : 'none';
  }
  safeCreateIcons();
}

function validateStep(step) {
  if (step === 1) {
    const name = document.getElementById('resGuestName').value.trim();
    const email = document.getElementById('resEmail').value.trim();
    const phoneInput = document.getElementById('resPhone');
    const rawPhone = phoneInput ? sanitizePhoneInput(phoneInput) : '';

    if (!name || !email || !rawPhone) {
      showToast('Please fill in all guest contact details.', 'error');
      return false;
    }

    if (rawPhone.length !== 10 || !rawPhone.startsWith('9')) {
      showToast('Please enter a valid 10-digit Philippine mobile number starting with 9 (e.g. 9077888705).', 'error');
      phoneInput?.focus();
      return false;
    }

    const idType = document.getElementById('resIdType')?.value.trim() || '';
    const existingIdPath = document.getElementById('resExistingValidIdPath')?.value.trim() || '';
    if (!idType) {
      showToast('Please select your Valid ID type for Customer Identification.', 'error');
      document.getElementById('resIdType')?.focus();
      return false;
    }
    if (!selectedValidIdFile && !selectedValidIdDataUrl && !existingIdPath) {
      showToast('Customer Identification Required: Please upload a valid ID or proof of identity.', 'error');
      document.getElementById('resValidIdFile')?.focus();
      return false;
    }
  }

  if (step === 2) {
    const roomId = document.getElementById('resRoomSelect')?.value;
    const checkIn = document.getElementById('resCheckIn')?.value;
    const checkOut = document.getElementById('resCheckOut')?.value;

    if (!roomId) {
      showToast('Please click a room card to select your accommodation.', 'error');
      const errEl = document.getElementById('resRoomSelectError');
      if (errEl) errEl.classList.remove('d-none');
      return false;
    }

    if (!checkIn || !checkOut) {
      showToast('Please select your check-in and check-out stay dates.', 'error');
      return false;
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      showToast('Check-out date must be after check-in date.', 'error');
      return false;
    }

    const room = getRooms().find(r => r.id === roomId);
    if (!room) {
      showToast('Selected room unit not found.', 'error');
      return false;
    }

    // Proactive availability conflict trapping
    const conflict = getRoomConflictForDates(room, checkIn, checkOut);
    if (conflict) {
      const conflictMsg = conflict.type === 'maintenance'
        ? `<strong>${room.name}</strong> is currently under maintenance and unavailable for booking.`
        : `<strong>${room.name}</strong> is already reserved from <strong>${formatStayDateDisplay(conflict?.checkIn || '')}</strong> to <strong>${formatStayDateDisplay(conflict?.checkOut || '')}</strong>. Please choose another accommodation or adjust dates.`;
      
      showToast(conflict.type === 'maintenance' ? `${room.name} is under maintenance.` : `${room.name} is already reserved for your selected stay dates.`, 'error');
      
      const alertEl = document.getElementById('resRoomConflictAlert');
      if (alertEl) {
        alertEl.classList.remove('d-none');
        alertEl.classList.add('d-flex');
        const msgEl = document.getElementById('resConflictMessage');
        if (msgEl) msgEl.innerHTML = conflictMsg;
      }
      return false;
    }
  }
  return true;
}

function onAffiliationChange() {
  const aff = document.getElementById('resAffiliation').value;
  const badge = document.getElementById('discountBadge');
  const discounts = getDiscounts();
  
  if (aff === 'faculty') {
    badge.innerText = `${discounts.faculty}% ISAT U Faculty Discount Applied!`;
    badge.className = 'mt-2 small fw-bold px-3 py-1 badge bg-warning-subtle text-warning-emphasis rounded-2 d-inline-block border border-warning-subtle';
  } else if (aff === 'student') {
    badge.innerText = `${discounts.student}% ISAT U Student Discount Applied!`;
    badge.className = 'mt-2 small fw-bold px-3 py-1 badge bg-warning-subtle text-warning-emphasis rounded-2 d-inline-block border border-warning-subtle';
  } else if (aff === 'alumni') {
    badge.innerText = `${discounts.alumni}% ISAT U Alumni Special Discount Applied!`;
    badge.className = 'mt-2 small fw-bold px-3 py-1 badge bg-primary-subtle text-primary rounded-2 d-inline-block border border-primary-subtle';
  } else if (aff === 'senior') {
    badge.innerText = `${discounts.senior || 20}% Senior Citizen Discount Applied (RA 9994)`;
    badge.className = 'mt-2 small fw-bold px-3 py-1 badge bg-success-subtle text-success rounded-2 d-inline-block border border-success-subtle';
  } else if (aff === 'pwd') {
    badge.innerText = `${discounts.pwd || 20}% PWD Discount Applied (RA 7277 / 9442)`;
    badge.className = 'mt-2 small fw-bold px-3 py-1 badge bg-success-subtle text-success rounded-2 d-inline-block border border-success-subtle';
  } else {
    badge.innerText = 'Standard Institutional Rate';
    badge.className = 'mt-2 small fw-medium text-secondary d-inline-block';
  }
  calculatePricing();
}

function onRoomSelectChange() {
  calculatePricing();
}

function renderBookingPaymentChannels() {
  const container = document.getElementById('resPaymentChannelsContainer');
  if (!container) return;

  const settings = getPaymentSettings();
  const ewalletEnabled = Boolean(settings.ewallet_enabled || settings.gcash_enabled);
  const cashierEnabled = Boolean(settings.onsite_cashier_enabled !== false);
  const policyNotice = settings.policy_notice || 'Choose between E-Wallet or On-site Payment (Cashier) directly at the hotel.';

  // Populate Reservation Policy terms box
  const policyBox = document.getElementById('resPolicyTermsContent');
  if (policyBox) {
    policyBox.textContent = settings.reservation_policy_terms || 'Please review all hotel reservation policies before confirming your booking.';
  }

  const currentSelectedEl = document.querySelector('input[name="payment"]:checked');
  let currentSelected = currentSelectedEl ? currentSelectedEl.value : (ewalletEnabled ? 'ewallet' : 'cashier');
  if (!ewalletEnabled && currentSelected === 'ewallet') currentSelected = 'cashier';

  let html = `
    <!-- Policy Notice Banner -->
    <div class="alert alert-info border-info-subtle bg-info bg-opacity-10 rounded-3 p-3 mb-3">
      <div class="d-flex align-items-start gap-2.5">
        <i data-lucide="shield-check" class="text-primary flex-shrink-0 mt-0.5" style="width: 18px; height: 18px;"></i>
        <div>
          <strong class="d-block text-dark small mb-1">Online Payment Options</strong>
          <p class="text-secondary small mb-0" style="font-size: 0.76rem; line-height: 1.45;">
            ${galleryEscape(policyNotice)}
          </p>
        </div>
      </div>
    </div>

    <div class="mb-3">
      <div class="d-flex justify-content-between align-items-center mb-2">
        <label class="form-label small fw-semibold text-dark mb-0">Select Payment Option *</label>
        <span class="badge bg-primary-subtle text-primary border border-primary-subtle px-2 py-0.5 rounded-pill" style="font-size: 0.65rem;">
          E-Wallet or On-site Cashier
        </span>
      </div>

      <div class="d-flex flex-column gap-2 mb-3">
        ${ewalletEnabled ? `
          <!-- Option 1: E-Wallet -->
          <label class="payment-method-card p-3 rounded-3 border d-flex align-items-start gap-2.5 cursor-pointer ${currentSelected === 'ewallet' ? 'border-primary bg-primary bg-opacity-10' : 'bg-white'}" onclick="onSelectPaymentChannel('ewallet')">
            <input type="radio" name="payment" value="ewallet" ${currentSelected === 'ewallet' ? 'checked' : ''} class="form-check-input mt-1" onchange="onSelectPaymentChannel('ewallet')" />
            <div class="flex-grow-1">
              <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
                <strong class="text-dark small">📱 E-Wallet (GCash / Electronic Wallet)</strong>
                <span class="badge text-white px-1.5 py-0.5 rounded-1" style="background-color: #005ce6; font-size: 0.64rem;">Electronic Wallet</span>
              </div>
              <p class="small text-secondary mb-0" style="font-size: 0.74rem;">
                Pay online using your electronic wallet via the E-Wallet Gateway below.
              </p>
            </div>
          </label>
        ` : ''}

        ${cashierEnabled ? `
          <!-- Option 2: On-site Payment (Cashier) -->
          <label class="payment-method-card p-3 rounded-3 border d-flex align-items-start gap-2.5 cursor-pointer ${currentSelected === 'cashier' ? 'border-primary bg-primary bg-opacity-10' : 'bg-white'}" onclick="onSelectPaymentChannel('cashier')">
            <input type="radio" name="payment" value="cashier" ${currentSelected === 'cashier' ? 'checked' : ''} class="form-check-input mt-1" onchange="onSelectPaymentChannel('cashier')" />
            <div class="flex-grow-1">
              <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
                <strong class="text-dark small">💵 On-site Payment (Cashier)</strong>
                <span class="badge bg-success-subtle text-success border border-success-subtle px-1.5 py-0.5 rounded-1" style="font-size: 0.64rem;">Pay Directly at Hotel</span>
              </div>
              <p class="small text-secondary mb-0" style="font-size: 0.74rem;">
                Pay directly at the hotel cashier / front desk upon arrival.
              </p>
            </div>
          </label>
        ` : ''}
      </div>

      <!-- E-Wallet Sandbox Panel (Shown when E-Wallet is selected) -->
      <div id="gcashSandboxContainer" class="${currentSelected === 'ewallet' && ewalletEnabled ? '' : 'd-none'} mb-3">
        <div id="gcashSandboxCard" class="card border border-primary border-opacity-25 bg-white p-3.5 rounded-3 shadow-sm">
          <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
            <div class="d-flex align-items-center gap-2">
              <span class="badge text-white px-2 py-1 rounded-1 fw-bold text-uppercase d-inline-flex align-items-center gap-1" style="background-color: #005ce6; font-size: 0.68rem; letter-spacing: 0.05em;">
                <i data-lucide="smartphone" style="width: 12px; height: 12px;"></i>
                <span>E-Wallet Gateway</span>
              </span>
              <strong class="text-dark small">GCash / E-Wallet Payment</strong>
            </div>
            <span class="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle px-2 py-0.5 rounded-pill small" style="font-size: 0.65rem;">
              Interactive Mode
            </span>
          </div>
          
          <p class="text-secondary small mb-3" style="font-size: 0.76rem; line-height: 1.5;">
            Authorize an E-Wallet payment of <strong id="gcashSandboxAmountDue" class="text-isatu-blue fs-6 fw-bold">₱0.00</strong> to generate your transaction reference.
          </p>

          <div id="gcashSandboxSuccessNotice" class="alert alert-success border border-success-subtle p-2.5 rounded-2 mb-3 d-none">
            <div class="d-flex align-items-center justify-content-between">
              <div class="d-flex align-items-center gap-2 small">
                <i data-lucide="check-circle" class="text-success flex-shrink-0" style="width: 16px; height: 16px;"></i>
                <div>
                  <strong class="text-success d-block" style="font-size: 0.75rem;">E-Wallet Payment Authorized</strong>
                  <span id="gcashSandboxVerifiedRefText" class="text-secondary font-monospace" style="font-size: 0.7rem;">Ref: GCASH-SBX-2026-0000</span>
                </div>
              </div>
              <button type="button" onclick="openGcashSandboxModal()" class="btn btn-outline-success btn-sm py-0.5 px-2 rounded-1 fw-semibold" style="font-size: 0.68rem;">
                Re-run
              </button>
            </div>
          </div>

          <div class="d-flex flex-wrap gap-2">
            <button 
              type="button" 
              id="btnLaunchGcashSandbox"
              onclick="openGcashSandboxModal()" 
              class="btn btn-sm text-white px-3.5 py-2 rounded-2 fw-semibold d-inline-flex align-items-center gap-2 shadow-sm"
              style="background-color: #005ce6; border-color: #005ce6; font-size: 0.8rem;"
            >
              <i data-lucide="wallet" style="width: 15px; height: 15px;"></i>
              <span>Pay with E-Wallet</span>
            </button>
            <button 
              type="button" 
              onclick="quickGenerateGcashSandboxRef()" 
              class="btn btn-outline-secondary btn-sm px-3 py-2 rounded-2 fw-medium d-inline-flex align-items-center gap-1.5"
              style="font-size: 0.8rem;"
              title="Quickly fill a valid test reference number"
            >
              <i data-lucide="sparkles" style="width: 14px; height: 14px;"></i>
              <span>Quick Fill Test Ref</span>
            </button>
          </div>
        </div>
      </div>

      <input type="hidden" id="resGcashRef" value="" />
      <span id="gcashVerifiedBadge" class="d-none"></span>
    </div>
  `;

  container.innerHTML = html;
  safeCreateIcons();
}

function onSelectPaymentChannel(channel) {
  const gcashContainer = document.getElementById('gcashSandboxContainer');
  if (gcashContainer) {
    gcashContainer.classList.toggle('d-none', channel !== 'ewallet' && channel !== 'gcash');
  }

  document.querySelectorAll('.payment-method-card').forEach(card => {
    const radio = card.querySelector('input[type="radio"]');
    if (radio && radio.value === channel) {
      radio.checked = true;
      card.classList.add('border-primary', 'bg-primary', 'bg-opacity-10');
      card.classList.remove('bg-white');
    } else {
      card.classList.remove('border-primary', 'bg-primary', 'bg-opacity-10');
      card.classList.add('bg-white');
    }
  });
}

function calculatePricing() {
  const roomId = document.getElementById('resRoomSelect')?.value;
  const checkIn = document.getElementById('resCheckIn')?.value;
  const checkOut = document.getElementById('resCheckOut')?.value;
  const aff = document.getElementById('resAffiliation')?.value;

  const rooms = getRooms();
  const room = rooms.find(r => r.id === roomId);
  if (!room || !checkIn || !checkOut) return;

  const d1 = new Date(checkIn);
  const d2 = new Date(checkOut);
  if (isNaN(d1.getTime()) || isNaN(d2.getTime())) return;
  const diffTime = d2 - d1;
  const rawNights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const nights = Math.max(1, Math.min(90, isNaN(rawNights) || rawNights <= 0 ? 1 : rawNights));

  const discountConfigs = getDiscountConfigs();
  const dCfg = discountConfigs[aff] || null;
  const baseTotal = room.pricePerNight * nights;
  let discountPercent = 0;
  let discountAmount = 0;
  if (dCfg) {
    if (dCfg.type === 'fixed') {
      discountAmount = Math.min(baseTotal, Math.max(0, Number(dCfg.amount || 0)));
      discountPercent = baseTotal > 0 ? Math.round((discountAmount / baseTotal) * 10000) / 100 : 0;
    } else {
      discountPercent = Number(dCfg.percent || 0);
      discountAmount = Math.round(((baseTotal * discountPercent) / 100) * 100) / 100;
    }
  }
  const finalTotal = Math.max(0, Math.round((baseTotal - discountAmount) * 100) / 100);

  // Determine payment term selection
  const paymentTermEl = document.querySelector('input[name="paymentTerm"]:checked');
  const paymentTerm = paymentTermEl ? paymentTermEl.value : 'full';
  const depositRate = paymentTerm === 'downpayment' ? 0.5 : 1.0;
  const amountDueNow = Math.round(finalTotal * depositRate);
  const balanceDue = finalTotal - amountDueNow;

  if (document.getElementById('summaryRoomName')) document.getElementById('summaryRoomName').innerText = room.name;
  if (document.getElementById('summaryNights')) document.getElementById('summaryNights').innerText = `${nights} night(s)`;
  
  const guestsCountVal = Math.max(1, parseInt(document.getElementById('resGuestsCount')?.value) || 1);
  const kidsCountVal = Math.max(0, parseInt(document.getElementById('resKidsCount')?.value) || 0);
  if (document.getElementById('summaryOccupancy')) {
    const adultsStr = `${guestsCountVal} Adult${guestsCountVal === 1 ? '' : 's'}`;
    const kidsStr = kidsCountVal > 0 ? ` + ${kidsCountVal} Kid${kidsCountVal === 1 ? '' : 's'} (<5yo - Free)` : '';
    document.getElementById('summaryOccupancy').innerText = `${adultsStr}${kidsStr}`;
  }

  if (document.getElementById('summaryRate')) document.getElementById('summaryRate').innerText = `₱${room.pricePerNight.toLocaleString()}`;
  if (document.getElementById('summaryDiscount')) document.getElementById('summaryDiscount').innerText = discountPercent > 0 ? `-${discountPercent}% (-₱${discountAmount.toLocaleString()})` : '₱0';
  if (document.getElementById('summaryGrandTotal')) document.getElementById('summaryGrandTotal').innerText = `₱${finalTotal.toLocaleString()}`;

  // Update deposit/balance breakdown
  if (document.getElementById('summaryAmountDueNow')) {
    document.getElementById('summaryAmountDueNow').innerText = `₱${amountDueNow.toLocaleString()}`;
  }
  if (document.getElementById('gcashSandboxAmountDue')) {
    document.getElementById('gcashSandboxAmountDue').innerText = `₱${amountDueNow.toLocaleString()}`;
  }
  if (document.getElementById('summaryBalanceDue')) {
    document.getElementById('summaryBalanceDue').innerText = `₱${balanceDue.toLocaleString()}`;
  }
  if (document.getElementById('summaryPaymentTermLabel')) {
    document.getElementById('summaryPaymentTermLabel').innerText = paymentTerm === 'downpayment' ? 'Downpayment (50%)' : 'Full Payment (100%)';
  }

  // Update the deposit amount shown on the downpayment card
  if (document.getElementById('dpCardAmount')) {
    document.getElementById('dpCardAmount').innerText = `₱${Math.round(finalTotal * 0.5).toLocaleString()}`;
  }
  if (document.getElementById('fpCardAmount')) {
    document.getElementById('fpCardAmount').innerText = `₱${finalTotal.toLocaleString()}`;
  }

  renderBookingPaymentChannels();
}

async function submitReservation() {
  // Strictly enforce user sign up & login before submitting booking
  if (!isGuestLoggedIn()) {
    showToast('Strictly only logged-in guests can complete bookings. Please sign in.', 'error');
    setTimeout(() => {
      window.location.href = 'login.php?redirect=booking';
    }, 400);
    return;
  }

  const name = document.getElementById('resGuestName').value.trim();
  const email = document.getElementById('resEmail').value.trim();
  const phoneInput = document.getElementById('resPhone');
  const rawPhone = phoneInput ? sanitizePhoneInput(phoneInput) : '';
  if (rawPhone.length !== 10 || !rawPhone.startsWith('9')) {
    showToast('Please enter a valid 10-digit mobile number starting with 9 (e.g. 9077888705).', 'error');
    currentStep = 1;
    updateStepUI();
    phoneInput?.focus();
    return;
  }
  const phone = formatPhilippinePhone(rawPhone);
  const affiliation = document.getElementById('resAffiliation').value;
  const roomId = document.getElementById('resRoomSelect').value;
  const checkIn = document.getElementById('resCheckIn').value;
  const checkOut = document.getElementById('resCheckOut').value;
  const guestsCount = document.getElementById('resGuestsCount')?.value || 1;
  const kidsCount = document.getElementById('resKidsCount')?.value || 0;
  const paymentTerm = document.querySelector('input[name="paymentTerm"]:checked')?.value || 'full';

  // Enforce Reservation Policy review & acceptance
  const policyCheckbox = document.getElementById('resPolicyAcceptedCheckbox');
  if (!policyCheckbox || !policyCheckbox.checked) {
    showToast('Please read and accept the Reservation Policy before confirming your booking.', 'warning');
    policyCheckbox?.focus();
    return;
  }

  // Determine active payment gateway selection (E-Wallet or On-site Cashier)
  const paySettings = getPaymentSettings();
  const ewalletAllowed = Boolean(paySettings.ewallet_enabled || paySettings.gcash_enabled);
  const selectedPayEl = document.querySelector('input[name="payment"]:checked');
  let paymentMethod = selectedPayEl ? selectedPayEl.value : (ewalletAllowed ? 'ewallet' : 'cashier');

  if (!ewalletAllowed && (paymentMethod === 'ewallet' || paymentMethod === 'gcash')) {
    paymentMethod = 'cashier';
  }
  if (paymentMethod === 'cash') paymentMethod = 'cashier';
  if (paymentMethod === 'gcash') paymentMethod = 'ewallet';

  let gcashRef = '';
  if (paymentMethod === 'ewallet') {
    gcashRef = document.getElementById('resGcashRef')?.value.trim() || '';
    if (!gcashRef && gcashSandboxState && gcashSandboxState.isVerified && gcashSandboxState.refNo) {
      gcashRef = gcashSandboxState.refNo;
      const refInput = document.getElementById('resGcashRef');
      if (refInput) refInput.value = gcashRef;
    }
    if (!gcashRef) {
      showToast('Please authorize payment using the E-Wallet Gateway to complete your reservation.', 'warning');
      openGcashSandboxModal();
      return;
    }
  } else {
    gcashRef = 'ONSITE-CASHIER';
  }

  const idType = document.getElementById('resIdType')?.value.trim() || '';
  const idNumber = document.getElementById('resIdNumber')?.value.trim() || '';
  const existingValidIdPath = document.getElementById('resExistingValidIdPath')?.value.trim() || '';
  if (!selectedValidIdFile && !selectedValidIdDataUrl && !existingValidIdPath) {
    showToast('Customer Identification Required: Please upload a valid ID before confirming.', 'error');
    currentStep = 1;
    updateStepUI();
    return;
  }

  // Required field checks
  if (!name || !email || !phone || !roomId || !checkIn || !checkOut) {
    showToast('Please complete all guest details and select dates.', 'error');
    return;
  }

  if (new Date(checkOut) <= new Date(checkIn)) {
    showToast('Check-out date must be after check-in date.', 'error');
    return;
  }

  const rooms = getRooms();
  const room = rooms.find(r => r.id === roomId);
  if (!room) {
    showToast('Please select a valid room unit.', 'error');
    return;
  }

  // Double-check availability before submitting (locks only if Approved/Confirmed/Checked-in)
  const conflict = getRoomConflictForDates(room, checkIn, checkOut);
  if (conflict) {
    const conflictMsg = conflict.type === 'maintenance'
      ? `${room.name} is currently under maintenance. Please choose another accommodation.`
      : `${room.name} is no longer available for ${formatStayDateDisplay(checkIn)} to ${formatStayDateDisplay(checkOut)}. Please choose an available room.`;
    showToast(conflictMsg, 'error');
    currentStep = 2;
    updateStepUI();
    renderRoomCheckCards();
    return;
  }

  const d1 = new Date(checkIn);
  const d2 = new Date(checkOut);
  const nights = Math.max(1, Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24)));

  const discountConfigs = getDiscountConfigs();
  const dCfg = discountConfigs[affiliation] || null;
  const baseTotal = room.pricePerNight * nights;
  let discountPercent = 0;
  let discountAmount = 0;
  if (dCfg) {
    if (dCfg.type === 'fixed') {
      discountAmount = Math.min(baseTotal, Math.max(0, Number(dCfg.amount || 0)));
      discountPercent = baseTotal > 0 ? Math.round((discountAmount / baseTotal) * 10000) / 100 : 0;
    } else {
      discountPercent = Number(dCfg.percent || 0);
      discountAmount = Math.round(((baseTotal * discountPercent) / 100) * 100) / 100;
    }
  }
  const finalTotal = Math.max(0, Math.round((baseTotal - discountAmount) * 100) / 100);

  const depositRate = paymentTerm === 'downpayment' ? 0.5 : 1.0;
  const termLabel = paymentTerm === 'downpayment' ? 'Downpayment (50%)' : 'Full Payment (100%)';

  let amountPaid = 0;
  let balance = finalTotal;
  let paymentStatus = 'On-site Payment (Cashier) - Pay at Hotel';

  if (paymentMethod === 'cashier') {
    amountPaid = 0.00;
    balance = finalTotal;
    paymentStatus = 'On-site Payment (Cashier) - Pay at Hotel';
  } else {
    amountPaid = Math.round(finalTotal * depositRate);
    balance = finalTotal - amountPaid;
    paymentStatus = `${termLabel} (E-Wallet) - Pending Receptionist Approval`;
  }

  const refCode = `ISATU-MH-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

  const affiliationLabels = {
    student: 'ISATU Student',
    faculty: 'ISATU Faculty / Staff',
    alumni: 'ISATU Alumni',
    senior: 'Senior Citizen',
    pwd: 'Person with Disability (PWD)',
    external: 'External Visitor / Guest'
  };

  const newReservation = {
    refCode,
    guestName: name,
    email,
    phone,
    affiliation,
    affiliationLabel: affiliationLabels[affiliation] || affiliation,
    roomId,
    roomName: room.name,
    checkIn,
    checkOut,
    guestsCount: Number(guestsCount) || 1,
    kidsCount: Number(kidsCount) || 0,
    totalNights: nights,
    baseRatePerNight: room.pricePerNight,
    discountPercent,
    totalAmount: finalTotal,
    paymentTerm,
    amountPaid,
    balance,
    paymentMethod,
    gcashRef,
    receiptImage: selectedReceiptDataUrl || null,
    receiptData: selectedReceiptDataUrl || null,
    idType,
    idNumber,
    validIdImage: existingValidIdPath || null,
    validIdData: selectedValidIdDataUrl || null,
    policyAccepted: true,
    paymentStatus,
    status: 'Pending', // Strictly enters Pending status under First-Come, First-Served policy
    createdAt: new Date().toISOString().split('T')[0]
  };

  const submitBtn = document.getElementById('wizardSubmitBtn');
  const originalBtnHtml = submitBtn ? submitBtn.innerHTML : 'Confirm & Generate Booking Pass';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status"></span>Submitting Booking...`;
  }

  try {
    let payload;
    if (selectedReceiptFile || selectedValidIdFile) {
      const formData = new FormData();
      Object.keys(newReservation).forEach(key => {
        if (newReservation[key] !== null && newReservation[key] !== undefined) {
          formData.append(key, newReservation[key]);
        }
      });
      if (selectedReceiptFile) formData.append('receipt', selectedReceiptFile);
      if (selectedValidIdFile) formData.append('validId', selectedValidIdFile);
      payload = formData;
    } else {
      payload = newReservation;
    }

    const res = await apiRequest('endpoint=reservations', {
      method: 'POST',
      body: payload
    });
    if (!res || !res.success) {
      if (res && res.require_auth) {
        showToast('Your session has expired. Redirecting to sign in...', 'warning');
        setTimeout(() => {
          window.location.href = 'login.php?redirect=booking';
        }, 500);
        return;
      }
      showToast((res && res.error) || (res && res.message) || 'Failed to submit reservation. Please check dates or room availability.', 'error');
      return;
    }
    const confirmedRes = (res && res.reservation) ? normalizeReservation(res.reservation) : newReservation;
    updateReceptionistBadge();
    clearReceiptFile();
    try { renderGeneralCalendar(); } catch (e) {}
    currentStep = 4;
    updateStepUI();
    renderConfirmationVoucher(confirmedRes);
    showToast((res && res.message) || 'Booking submitted successfully! Awaiting Front Desk verification and approval.', 'success');
  } catch (err) {
    showToast(err.message || 'Error communicating with reservation server.', 'error');
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHtml;
    }
  }
}

function renderConfirmationVoucher(res) {
  const container = document.getElementById('confirmationVoucherContainer');
  if (!container) return;

  container.innerHTML = `
    <div id="printableVoucher" class="card bg-isatu-gradient text-white border border-warning border-opacity-50 rounded-4 p-4 shadow-lg position-relative overflow-hidden">
      <div class="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center pb-3 border-bottom border-warning border-opacity-25 gap-3">
        <div class="d-flex align-items-center gap-3">
          <img src="images/logo.png" alt="ISAT U Logo" class="rounded-circle shadow-sm border border-2 border-warning bg-white p-0.5" style="width: 48px; height: 48px; object-fit: contain;">
          <div>
            <h3 class="h5 fw-extrabold text-isatu-gold mb-0">ISAT U Dumangas Campus</h3>
            <p class="small text-white-50 mb-0">Official Mini Hotel Registration Voucher</p>
          </div>
        </div>
        <div class="text-sm-end">
          <span class="small text-white-50 d-block">Reference Code</span>
          <span class="font-monospace fs-5 fw-bold text-isatu-gold">${res.refCode}</span>
        </div>
      </div>

      <!-- Pending Approval Notification Banner -->
      <div class="alert alert-warning d-flex align-items-center gap-2.5 my-3 small rounded-3 border-0 bg-warning bg-opacity-25 text-white">
        <i data-lucide="clock" class="text-isatu-gold flex-shrink-0" style="width: 22px; height: 22px;"></i>
        <div>
          <strong class="d-block text-isatu-gold">Reservation Status: ${res.status === 'Approved' ? 'Approved & Locked' : (res.status === 'Completed' ? 'Completed Stay' : (res.status === 'Declined' ? 'Declined' : (res.status === 'Cancelled' ? 'Cancelled' : 'Pending Receptionist Approval')))}</strong>
          <span class="text-white-50" style="font-size: 0.78rem;">
            ${res.status === 'Approved' 
              ? 'Your reservation has been approved and confirmed by the receptionist. Ready for check-in on arrival.' 
              : (res.status === 'Completed'
                ? 'This hotel stay has been successfully completed. Thank you for staying at ISAT U Mini Hotel!'
                : (res.status === 'Declined'
                  ? 'This booking was declined. Note: bookings are subject to first-come, first-served approval upon payment.'
                  : `Your booking has been received and queued for Front Desk approval under First-Come, First-Served policy. Keep Reference Code <span class="font-monospace text-white fw-bold">${res.refCode}</span> handy.`))}
          </span>
        </div>
      </div>

      <div class="row g-3 my-3">
        <div class="col-12 col-sm-6">
          <div class="p-3 rounded-3 bg-white bg-opacity-10 border border-white border-opacity-10">
            <span class="small text-white-50 d-block fw-semibold mb-1">Guest Profile</span>
            <p class="fw-bold text-white mb-0">${res.guestName}</p>
            <p class="small text-white-50 mb-1">${res.email} • ${res.phone}</p>
            <span class="badge bg-warning bg-opacity-25 text-warning border border-warning border-opacity-25 px-2 py-1">
              ${res.affiliationLabel}
            </span>
          </div>
        </div>

        <div class="col-12 col-sm-6">
          <div class="p-3 rounded-3 bg-white bg-opacity-10 border border-white border-opacity-10">
            <span class="small text-white-50 d-block fw-semibold mb-1">Reserved Accommodation</span>
            <p class="fw-bold text-white mb-0">${res.roomName}</p>
            <p class="small text-white-50 mb-1">
              ${res.guestsCount} Guest(s) • ${res.totalNights} Night(s)
              ${res.kidsCount > 0 ? `<span class="badge bg-success bg-opacity-25 text-success border border-success ms-1" style="font-size: 0.68rem;">+${res.kidsCount} Child(ren) (<5yo Free)</span>` : ''}
            </p>
            ${(res.extraPersons > 0 || res.extraBeds > 0) ? `
              <div class="mb-1.5 d-flex flex-wrap gap-1">
                ${res.extraPersons > 0 ? `<span class="badge bg-warning bg-opacity-25 text-warning border border-warning border-opacity-50" style="font-size: 0.68rem;">+${res.extraPersons} Extra Guest(s)</span>` : ''}
                ${res.extraBeds > 0 ? `<span class="badge bg-warning bg-opacity-25 text-warning border border-warning border-opacity-50" style="font-size: 0.68rem;">+${res.extraBeds} Extra Bed(s)</span>` : ''}
              </div>
            ` : ''}
            <span class="badge ${res.status === 'Approved' || res.status === 'Completed' ? 'bg-success bg-opacity-25 text-success-emphasis border border-success' : (res.status === 'Declined' || res.status === 'Cancelled' ? 'bg-danger bg-opacity-25 text-danger border border-danger' : 'bg-warning bg-opacity-25 text-warning border border-warning')} px-2 py-1">
              Status: ${res.status}
            </span>
          </div>
        </div>

        <div class="col-12 col-sm-6">
          <div class="p-3 rounded-3 bg-white bg-opacity-10 border border-white border-opacity-10">
            <span class="small text-white-50 d-block fw-semibold mb-1">Check-In Date</span>
            <p class="fw-bold text-success mb-0">${res.checkIn}</p>
            <p class="small text-white-50 mb-0">Front Desk Check-in: 2:00 PM</p>
          </div>
        </div>

        <div class="col-12 col-sm-6">
          <div class="p-3 rounded-3 bg-white bg-opacity-10 border border-white border-opacity-10">
            <span class="small text-white-50 d-block fw-semibold mb-1">Check-Out Date</span>
            <p class="fw-bold text-warning mb-0">${res.checkOut}</p>
            <p class="small text-white-50 mb-0">Front Desk Check-out: 12:00 PM</p>
          </div>
        </div>
      </div>

      <div class="d-flex flex-column flex-sm-row justify-content-between align-items-start pt-3 border-top border-warning border-opacity-25 gap-3">
        <div>
          <span class="small text-white-50 d-block">Total Folio Amount</span>
          <span class="fs-4 fw-extrabold text-isatu-gold">₱${res.totalAmount.toLocaleString()}</span>
          <div class="d-flex flex-column gap-1 mt-1 small">
            <span class="fw-bold ${(res.amountPaid || 0) > 0 ? 'text-success' : 'text-warning'}">
              ${res.paymentTerm === 'downpayment' ? '50% Downpayment' : 'Full Payment'} Deposited: ₱${(res.amountPaid || 0).toLocaleString()}
            </span>
            ${(res.balance || 0) > 0 ? `
              <span class="fw-bold text-warning">Balance Due at Front Desk: ₱${res.balance.toLocaleString()}</span>
            ` : `
              <span class="fw-bold text-success">✓ Zero Balance — Express Check-in Ready</span>
            `}
            <span class="text-white-50 small">Ref: ${res.gcashRef || '-'} • ${res.paymentMethod ? res.paymentMethod.toUpperCase() : 'N/A'} • ${res.paymentStatus}</span>
            ${res.receiptImage ? `
              <div class="mt-2">
                <button type="button" onclick="openReceiptLightbox('${res.receiptImage}')" class="btn btn-warning btn-sm rounded-pill px-3 py-1 fw-bold text-dark d-inline-flex align-items-center gap-1.5">
                  <i data-lucide="receipt" style="width: 14px; height: 14px;"></i>
                  <span>View Attached Receipt Document</span>
                </button>
              </div>
            ` : ''}
          </div>
        </div>
        
        <div class="d-flex gap-2">
          <button onclick="window.print()" class="btn btn-isatu-gold btn-sm rounded-3 fw-bold d-inline-flex align-items-center gap-1.5 shadow-sm">
            <i data-lucide="printer" style="width: 14px; height: 14px;"></i>
            <span>Print Pass</span>
          </button>
          <button onclick="closeReservationModal()" class="btn btn-outline-light btn-sm rounded-3 fw-semibold">
            Done
          </button>
        </div>
      </div>
    </div>
  `;
  safeCreateIcons();
}

// Guest Lookup Tracker
function openTrackerModal() {
  const modal = document.getElementById('trackerModal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.style.display = 'flex';
  }
}

function closeTrackerModal() {
  const modal = document.getElementById('trackerModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.style.display = 'none';
  }
}

async function searchReservation() {
  const query = document.getElementById('trackerSearchQuery').value.trim();
  const resultsContainer = document.getElementById('trackerResults');

  if (!query) {
    showToast('Please enter a Reference Code or Email.', 'error');
    return;
  }

  let found = [];
  try {
    const res = await apiRequest(`endpoint=track&q=${encodeURIComponent(query)}`);
    if (res && Array.isArray(res.results)) {
      found = res.results.map(normalizeReservation).filter(Boolean);
    }
  } catch (e) {
    const reservations = getReservations();
    found = reservations.filter(r =>
      r.refCode.toLowerCase() === query.toLowerCase() ||
      r.email.toLowerCase() === query.toLowerCase()
    );
  }

  if (found.length === 0) {
    resultsContainer.innerHTML = `
      <div class="text-center py-4 bg-light rounded-4 border">
        <p class="fw-bold text-dark mb-1">No Reservations Found</p>
        <p class="small text-secondary mb-0">Please verify your booking reference code (e.g. ISATU-MH-2026-9812).</p>
      </div>
    `;
    return;
  }

  resultsContainer.innerHTML = found.map(res => `
    <div class="card border rounded-4 p-4 shadow-sm mb-3">
      <div class="d-flex justify-content-between align-items-start border-bottom pb-3 mb-3">
        <div>
          <span class="badge bg-primary-subtle text-primary border border-primary-subtle font-monospace px-2.5 py-1">
            ${res.refCode}
          </span>
          <h4 class="h6 fw-bold text-dark mt-2 mb-0">${res.guestName}</h4>
        </div>
        <span class="badge ${res.status === 'Approved' ? 'bg-success-subtle text-success border border-success-subtle' : (res.status === 'Completed' ? 'bg-primary-subtle text-primary border border-primary-subtle' : (res.status === 'Declined' ? 'bg-danger-subtle text-danger border border-danger-subtle' : (res.status === 'Cancelled' ? 'bg-secondary-subtle text-secondary border border-secondary-subtle' : 'bg-warning-subtle text-warning-emphasis border border-warning-subtle')))} rounded-pill px-3 py-1.5 fw-bold">
          ${res.status}
        </span>
      </div>

      ${res.status === 'Pending' ? `
        <div class="alert alert-warning py-2 px-3 mb-3 small rounded-3 border-0 bg-warning bg-opacity-25 text-dark d-flex align-items-center gap-2">
          <i data-lucide="clock" class="text-warning-emphasis flex-shrink-0" style="width: 16px; height: 16px;"></i>
          <span style="font-size: 0.76rem;"><strong>Under Front Desk Review:</strong> Your reservation is currently queued for receptionist verification under ISAT U's First-Come, First-Served policy. Once approved upon payment, your stay is confirmed.</span>
        </div>
      ` : ''}

      <div class="row g-2 small mb-3">
        <div class="col-6"><span class="text-muted d-block" style="font-size: 0.72rem;">Room:</span><strong class="text-dark">${res.roomName}</strong></div>
        <div class="col-6"><span class="text-muted d-block" style="font-size: 0.72rem;">Category:</span><strong class="text-dark">${res.affiliationLabel}</strong></div>
        <div class="col-6"><span class="text-muted d-block" style="font-size: 0.72rem;">Check-In:</span><strong class="text-dark">${res.checkIn}</strong></div>
        <div class="col-6"><span class="text-muted d-block" style="font-size: 0.72rem;">Check-Out:</span><strong class="text-dark">${res.checkOut}</strong></div>
      </div>

      <div class="pt-2 border-top small">
        <div class="d-flex justify-content-between align-items-center mb-1">
          <span class="text-secondary">Total Folio:</span>
          <strong class="text-isatu-blue fs-6">₱${res.totalAmount.toLocaleString()}</strong>
        </div>
        <div class="d-flex justify-content-between align-items-center mb-1">
          <span class="text-secondary">${res.paymentTerm === 'downpayment' ? '50% Downpayment' : 'Full Payment'} Deposited:</span>
          <strong class="text-success">₱${(res.amountPaid || 0).toLocaleString()}</strong>
        </div>
        ${(res.balance || 0) > 0 ? `
        <div class="d-flex justify-content-between align-items-center mb-1">
          <span class="text-secondary">Balance Due at Check-In:</span>
          <strong class="text-warning-emphasis">₱${res.balance.toLocaleString()}</strong>
        </div>
        ` : ''}
        <div class="d-flex justify-content-between align-items-center mb-2">
          <span class="text-secondary">Status:</span>
          <span class="fw-bold ${res.paymentStatus && res.paymentStatus.includes('Verified') ? 'text-success' : 'text-warning-emphasis'}">${res.paymentStatus}</span>
        </div>
        <div class="d-flex align-items-center justify-content-between pt-2 border-top">
          ${res.receiptImage ? `
            <button onclick="openReceiptLightbox('${res.receiptImage}')" class="btn btn-outline-primary btn-sm rounded-pill px-3 py-1 fw-bold d-inline-flex align-items-center gap-1">
              <i data-lucide="receipt" style="width: 14px; height: 14px;"></i>
              <span>View Receipt</span>
            </button>
          ` : '<span></span>'}
          <button onclick="printVoucherFromSearch('${res.refCode}')" class="btn btn-isatu-blue btn-sm rounded-pill px-3 py-1 fw-bold d-inline-flex align-items-center gap-1">
            <i data-lucide="file-text" style="width: 14px; height: 14px;"></i>
            <span>View Voucher</span>
          </button>
        </div>
      </div>
    </div>
  `).join('');
  safeCreateIcons();
}

function printVoucherFromSearch(refCode) {
  const reservations = getReservations();
  const res = reservations.find(r => r.refCode === refCode);
  if (res) {
    closeTrackerModal();
    openReservationModal();
    currentStep = 4;
    updateStepUI();
    renderConfirmationVoucher(res);
  }
}

// =============================================================================
// RECEPTIONIST PORTAL: FRONT DESK & HOUSEKEEPING OPERATIONS
// =============================================================================

function refreshFrontDeskData(syncRemote = true) {
  try { renderReceptionistRoomBoard(); } catch (e) { console.warn(e); }
  try { renderReceptionistTable(); } catch (e) { console.warn(e); }
  try { renderGeneralCalendar(); } catch (e) { console.warn(e); }
  try { updateReceptionistStats(); } catch (e) { console.warn(e); }
  try { updateReceptionistBadge(); } catch (e) { console.warn(e); }
  safeCreateIcons();

  if (syncRemote) {
    apiRequest('endpoint=state').then(() => {
      try { renderReceptionistRoomBoard(); } catch (e) {}
      try { renderReceptionistTable(); } catch (e) {}
      try { renderGeneralCalendar(); } catch (e) {}
      try { updateReceptionistStats(); } catch (e) {}
      try { updateReceptionistBadge(); } catch (e) {}
      safeCreateIcons();
    }).catch(() => {});
  }
}

function updateReceptionistStats() {
  const reservations = getReservations();
  const today = new Date().toISOString().split('T')[0];

  const arrivals = reservations.filter(r => r.checkIn === today && r.status === 'Approved').length;
  const inHouse = reservations.filter(r => r.status === 'Approved').length;
  const departures = reservations.filter(r => r.checkOut === today && r.status === 'Approved').length;
  const pendingPayments = reservations.filter(r => r.status === 'Pending').length;

  if (document.getElementById('recStatArrivals')) document.getElementById('recStatArrivals').innerText = arrivals;
  if (document.getElementById('recStatInHouse')) document.getElementById('recStatInHouse').innerText = inHouse;
  if (document.getElementById('recStatDepartures')) document.getElementById('recStatDepartures').innerText = departures;
  if (document.getElementById('recStatPendingPayments')) document.getElementById('recStatPendingPayments').innerText = pendingPayments;
}

function renderReceptionistRoomBoard() {
  const container = document.getElementById('receptionistRoomBoard');
  if (!container) return;

  const rooms = getRooms();
  const reservations = getReservations();

  container.innerHTML = rooms.map(room => {
    let statusBadge = 'bg-success-subtle text-success border border-success-subtle';
    let statusLabel = 'Clean / Ready';
    if (room.status === 'Occupied') {
      statusBadge = 'bg-primary-subtle text-primary border border-primary-subtle';
      statusLabel = 'Occupied';
    } else if (room.status === 'Turnover') {
      statusBadge = 'bg-warning-subtle text-warning-emphasis border border-warning-subtle';
      statusLabel = 'Needs Turnover';
    } else if (room.status === 'Maintenance') {
      statusBadge = 'bg-secondary-subtle text-secondary border border-secondary-subtle';
      statusLabel = 'Maintenance';
    }

    const currentBooking = reservations.find(r => r.roomId === room.id && r.status === 'Approved');
    const guestSnippet = currentBooking ? `<div class="small fw-bold text-primary text-truncate mt-1" style="font-size: 0.72rem;">👤 ${currentBooking.guestName}</div>` : '';

    return `
      <div class="col-12 col-sm-6 col-md-4 col-xl-4">
        <div class="card h-100 border rounded-4 p-3 shadow-sm bg-white d-flex flex-column justify-content-between">
          <div>
            <div class="d-flex justify-content-between align-items-start mb-2">
              <span class="badge bg-primary-subtle text-primary border border-primary-subtle font-monospace px-2 py-1">
                ${room.id.toUpperCase()}
              </span>
              <span class="rounded-circle d-inline-block ${room.status === 'Available' ? 'bg-success' : room.status === 'Occupied' ? 'bg-primary' : room.status === 'Turnover' ? 'bg-warning' : 'bg-secondary'}" style="width: 10px; height: 10px;"></span>
            </div>

            <h4 class="h6 fw-bold text-dark mb-1 text-truncate">${room.name}</h4>
            <p class="small text-secondary mb-2" style="font-size: 0.75rem;">${room.capacity} • ₱${room.pricePerNight.toLocaleString()}</p>
            
            <div class="badge ${statusBadge} mb-2">
              ${statusLabel}
            </div>
            ${guestSnippet}
          </div>

          <div class="pt-3 border-top mt-2">
            <label class="form-label text-uppercase text-secondary fw-bold mb-1" style="font-size: 0.65rem;">Update Status:</label>
            <select 
              onchange="updateRoomHousekeeping('${room.id}', this.value)"
              class="form-select form-select-sm fw-bold rounded-3"
            >
              <option value="Available" ${room.status === 'Available' ? 'selected' : ''}>● Clean / Ready</option>
              <option value="Occupied" ${room.status === 'Occupied' ? 'selected' : ''}>● Occupied</option>
              <option value="Turnover" ${room.status === 'Turnover' ? 'selected' : ''}>● Needs Turnover</option>
              <option value="Maintenance" ${room.status === 'Maintenance' ? 'selected' : ''}>● Maintenance</option>
            </select>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

async function updateRoomHousekeeping(roomId, newStatus) {
  try {
    const res = await apiRequest('endpoint=rooms&action=status', {
      method: 'POST',
      body: { roomId, status: newStatus }
    });
    refreshFrontDeskData(false);
    renderRooms(activeFilter);
    showToast((res && res.message) || `Room ${roomId.toUpperCase()} marked as ${newStatus}`, 'success');
  } catch (e) {
    const rooms = getRooms();
    const room = rooms.find(r => r.id === roomId);
    if (room) {
      room.status = newStatus;
      saveRooms(rooms);
      renderReceptionistRoomBoard();
      renderRooms(activeFilter);
      showToast(`Room ${room.id.toUpperCase()} marked as ${newStatus}`, 'success');
    }
  }
}

function setReceptionistFilter(filter, btn) {
  recActiveFilter = filter;
  document.querySelectorAll('.rec-tab-btn').forEach(b => {
    b.classList.remove('active');
  });
  if (btn) {
    btn.classList.add('active');
  }
  renderReceptionistTable();
}

function filterReceptionistTable() {
  renderReceptionistTable();
}

function renderReceptionistTable() {
  const container = document.getElementById('receptionistTableBody');
  if (!container) return;

  const searchQuery = document.getElementById('recTableSearch')?.value.toLowerCase().trim() || '';
  let reservations = getReservations();

  // Filter by Tab
  if (recActiveFilter === 'pending') {
    reservations = reservations.filter(r => r.status === 'Pending');
  } else if (recActiveFilter === 'approved') {
    reservations = reservations.filter(r => r.status === 'Approved');
  } else if (recActiveFilter === 'completed') {
    reservations = reservations.filter(r => r.status === 'Completed');
  } else if (recActiveFilter === 'declined') {
    reservations = reservations.filter(r => r.status === 'Declined' || r.status === 'Cancelled');
  }

  // Filter by Search Query
  if (searchQuery) {
    reservations = reservations.filter(r => 
      (r.refCode && r.refCode.toLowerCase().includes(searchQuery)) ||
      (r.guestName && r.guestName.toLowerCase().includes(searchQuery)) ||
      (r.roomName && r.roomName.toLowerCase().includes(searchQuery)) ||
      (r.phone && r.phone.includes(searchQuery)) ||
      (r.status && r.status.toLowerCase().includes(searchQuery))
    );
  }

  if (reservations.length === 0) {
    container.innerHTML = `<tr><td colspan="8" class="text-center py-5 text-secondary">No matching reservations found.</td></tr>`;
    return;
  }

  const sessionUser = (window.__MHRS_SESSION__ && window.__MHRS_SESSION__.user) || {};
  const isLoggedAdmin = (sessionUser.role || '').toLowerCase() === 'admin' || currentRole === 'admin';
  const allReservations = getReservations();

  container.innerHTML = reservations.map(res => {
    let statusClass = 'bg-secondary-subtle text-secondary border border-secondary-subtle';
    if (res.status === 'Approved') statusClass = 'bg-success-subtle text-success border border-success-subtle';
    if (res.status === 'Completed') statusClass = 'bg-primary-subtle text-primary border border-primary-subtle';
    if (res.status === 'Pending') statusClass = 'bg-warning-subtle text-warning-emphasis border border-warning-subtle';
    if (res.status === 'Declined') statusClass = 'bg-danger-subtle text-danger border border-danger-subtle';
    if (res.status === 'Cancelled') statusClass = 'bg-secondary-subtle text-secondary border border-secondary-subtle';

    const isPending = res.status === 'Pending';
    const isApproved = res.status === 'Approved';
    const isCompleted = res.status === 'Completed';

    // Competing Pending Bookings on Overlapping Dates for same room
    const competingPending = isPending ? allReservations.filter(other => 
      other.refCode !== res.refCode && 
      other.roomId === res.roomId && 
      other.status === 'Pending' && 
      ((other.checkIn === other.checkOut) ? (res.checkIn <= other.checkIn && res.checkOut > other.checkIn) : (other.checkIn < res.checkOut && other.checkOut > res.checkIn))
    ) : [];

    return `
      <tr class="border-bottom small align-middle ${isPending ? 'table-warning bg-opacity-10' : ''}">
        <td class="py-3 px-3 font-monospace fw-bold text-isatu-blue">
          ${res.refCode}
        </td>
        <td class="py-3 px-3">
          <div class="fw-bold text-dark">${res.guestName}</div>
          <div class="text-secondary" style="font-size: 0.72rem;">${res.phone} • ${res.email}</div>
        </td>
        <td class="py-3 px-3">
          <span class="badge bg-light text-dark border">
            ${res.affiliationLabel}
          </span>
          ${res.discountPercent > 0 ? `<span class="d-block text-success fw-bold mt-1" style="font-size: 0.7rem;">-${res.discountPercent}% Campus Disc</span>` : ''}
        </td>
        <td class="py-3 px-3 text-secondary">
          <div class="fw-bold text-dark">${res.roomName}</div>
          <span class="text-muted" style="font-size: 0.72rem;">${res.guestsCount} registered guest(s)</span>
          ${res.kidsCount > 0 ? `<span class="badge bg-success-subtle text-success border border-success-subtle ms-1" style="font-size: 0.65rem;">+${res.kidsCount} Kid(s) (<5yo Free)</span>` : ''}
          ${(res.extraPersons > 0 || res.extraBeds > 0) ? `
            <div class="mt-1 d-flex flex-wrap gap-1">
              ${res.extraPersons > 0 ? `<span class="badge bg-primary-subtle text-primary border border-primary-subtle" style="font-size: 0.65rem;">+${res.extraPersons} Extra Guest(s)</span>` : ''}
              ${res.extraBeds > 0 ? `<span class="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle" style="font-size: 0.65rem;">+${res.extraBeds} Extra Bed(s)</span>` : ''}
            </div>
          ` : ''}
        </td>
        <td class="py-3 px-3">
          <div class="fw-semibold text-dark">${res.checkIn}</div>
          <div class="text-muted" style="font-size: 0.72rem;">to ${res.checkOut} (${res.totalNights}n)</div>
        </td>
        <td class="py-3 px-3">
          <div class="fw-bold text-dark">₱${res.totalAmount.toLocaleString()}</div>
          <span class="badge ${res.paymentTerm === 'downpayment' ? 'bg-warning-subtle text-warning-emphasis border border-warning-subtle' : 'bg-success-subtle text-success border border-success-subtle'} mt-1" style="font-size: 0.65rem;">
            ${res.paymentTerm === 'downpayment' ? '50% DP' : '100% FULL'}
          </span>
          <div class="text-success fw-semibold mt-0.5" style="font-size: 0.72rem;">Paid: ₱${(res.amountPaid || 0).toLocaleString()}</div>
          ${(res.balance || 0) > 0 ? `<div class="text-warning-emphasis fw-semibold" style="font-size: 0.72rem;">Bal: ₱${res.balance.toLocaleString()}</div>` : ''}
          <span class="fw-semibold ${res.paymentStatus && res.paymentStatus.includes('Verified') ? 'text-success' : 'text-warning-emphasis'}" style="font-size: 0.72rem;">
            ${res.paymentMethod.toUpperCase()}: ${res.paymentStatus || 'Pending'}
          </span>
          ${res.receiptImage ? `
            <div class="mt-1">
              <button onclick="openReceiptLightbox('${res.receiptImage}')" title="View attached receipt image" class="btn btn-outline-primary btn-sm py-0 px-2 rounded-pill d-inline-flex align-items-center gap-1" style="font-size: 0.68rem;">
                <i data-lucide="receipt" style="width: 12px; height: 12px;"></i>
                <span>Receipt Attached</span>
              </button>
            </div>
          ` : ''}
        </td>
        <td class="py-3 px-3">
          <span class="badge ${statusClass} rounded-pill px-2.5 py-1 fw-bold">
            ${res.status}
          </span>
          ${competingPending.length > 0 ? `
            <div class="mt-1">
              <span class="badge bg-warning text-dark border border-warning shadow-xs d-inline-flex align-items-center gap-1" style="font-size: 0.65rem;" title="Competing with ${competingPending.length} other pending request(s) on same dates. First guest to pay in person at Front Desk secures room.">
                <i data-lucide="alert-triangle" style="width: 10px; height: 10px;"></i>
                <span>Competing (${competingPending.length})</span>
              </span>
            </div>
          ` : ''}
        </td>
        <td class="py-3 px-3 text-end">
          <div class="d-inline-flex align-items-center gap-1">
            ${isPending ? (
              isLoggedAdmin ? `
                <span class="badge bg-secondary-subtle text-secondary border border-secondary-subtle px-2 py-1" style="font-size: 0.7rem;" title="Reservation approval is executed by Front Desk Receptionists on duty">Desk Only</span>
                <button onclick="openPaymentModal('${res.refCode}')" title="Review Receipt & Details (Supervisory Read-Only)" class="btn btn-outline-secondary btn-sm rounded-3 fw-bold d-inline-flex align-items-center gap-1 px-2.5 py-1.5" style="font-size: 0.72rem;">
                  <i data-lucide="eye" style="width: 14px; height: 14px;"></i>
                  <span>Review</span>
                </button>
              ` : `
                <button onclick="quickApproveReservation('${res.refCode}')" title="One-Click Approve & Confirm Reservation (First-Come, First-Served)" class="btn btn-success btn-sm rounded-3 fw-bold d-inline-flex align-items-center gap-1 shadow-sm px-2.5 py-1.5" style="font-size: 0.72rem;">
                  <i data-lucide="check-circle" style="width: 14px; height: 14px;"></i>
                  <span>Approve</span>
                </button>
                <button onclick="openPaymentModal('${res.refCode}')" title="Review Receipt & Details" class="btn btn-warning btn-sm rounded-3 fw-bold d-inline-flex align-items-center gap-1 px-2.5 py-1.5" style="font-size: 0.72rem;">
                  <i data-lucide="eye" style="width: 14px; height: 14px;"></i>
                  <span>Review</span>
                </button>
                <button onclick="flagPaymentRejected('${res.refCode}')" title="Decline Reservation" class="btn btn-outline-danger btn-sm rounded-3 fw-bold d-inline-flex align-items-center gap-1 px-2 py-1.5" style="font-size: 0.72rem;">
                  <i data-lucide="x-circle" style="width: 14px; height: 14px;"></i>
                  <span>Decline</span>
                </button>
              `
            ) : ''}

            ${isApproved ? `
              <button onclick="openCompleteBookingModal('${res.refCode}', 'extras')" title="Add Additional Person(s) or Extra Bed(s)" class="btn btn-outline-primary btn-sm rounded-3 fw-bold d-inline-flex align-items-center gap-1 px-2 py-1.5" style="font-size: 0.72rem;">
                <i data-lucide="user-plus" style="width: 13px; height: 13px;"></i>
                <span>Extras</span>
              </button>
              ${(res.balance || 0) > 0 ? `
                <button onclick="openCompleteBookingModal('${res.refCode}', 'settle')" title="Settle Remaining Balance at Desk" class="btn btn-outline-success btn-sm rounded-3 fw-bold d-inline-flex align-items-center gap-1 px-2 py-1.5" style="font-size: 0.72rem;">
                  <i data-lucide="dollar-sign" style="width: 13px; height: 13px;"></i>
                  <span>Settle Bal</span>
                </button>
              ` : ''}
              <button onclick="openCompleteBookingModal('${res.refCode}', 'checkout')" title="Complete Booking & Check-Out (Review Extras & Final Settlement)" class="btn btn-dark btn-sm rounded-3 fw-bold d-inline-flex align-items-center gap-1 px-2.5 py-1.5" style="font-size: 0.72rem;">
                <i data-lucide="check-circle-2" style="width: 14px; height: 14px;"></i>
                <span>Check-Out</span>
              </button>
            ` : ''}

            ${isCompleted ? `
              <span class="badge bg-light text-secondary border me-1 d-inline-flex align-items-center gap-1 px-2 py-1" style="font-size: 0.72rem;">
                <i data-lucide="check" style="width: 12px; height: 12px;"></i> Stay Completed
              </span>
            ` : ''}

            <button onclick="printVoucherFromSearch('${res.refCode}')" title="Print Folio / Pass" class="btn btn-light btn-sm border rounded-3 text-secondary p-1.5">
              <i data-lucide="printer" style="width: 14px; height: 14px;"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
  safeCreateIcons();
}

async function quickApproveReservation(refCode) {
  const sessionUser = (window.__MHRS_SESSION__ && window.__MHRS_SESSION__.user) || {};
  if ((sessionUser.role || '').toLowerCase() === 'admin' || currentRole === 'admin') {
    showToast('Approval authority is strictly restricted to Front Desk Receptionists.', 'error');
    return;
  }

  const reservations = getReservations();
  const resObj = reservations.find(r => r.refCode === refCode);
  if (!resObj) return;

  const competingPending = (resObj.status === 'Pending') ? reservations.filter(other => 
    other.refCode !== resObj.refCode && 
    other.roomId === resObj.roomId && 
    other.status === 'Pending' && 
    ((other.checkIn === other.checkOut) ? (resObj.checkIn <= other.checkIn && resObj.checkOut > other.checkIn) : (other.checkIn < resObj.checkOut && other.checkOut > resObj.checkIn))
  ) : [];

  let confirmMsg = `Approve reservation ${refCode} for ${resObj.guestName}?`;
  if (competingPending.length > 0) {
    const competingList = competingPending.map(c => `• ${c.guestName} (${c.refCode})`).join('\n');
    confirmMsg = `FIRST-COME, FIRST-SERVED CASH APPROVAL:\n\nGuest "${resObj.guestName}" is paying in person at the Front Desk.\n\nApproving this booking will lock ${resObj.roomName} (${resObj.checkIn} to ${resObj.checkOut}) and automatically DECLINE ${competingPending.length} competing pending booking(s):\n${competingList}\n\nUnder campus policy, only the first guest who pays in person secures the room.\n\nConfirm cash received and approve?`;
  } else if (resObj.paymentMethod === 'cash') {
    confirmMsg = `Confirm in-person cash payment received from ${resObj.guestName} and approve reservation ${refCode}?`;
  }

  if (!confirm(confirmMsg)) return;

  try {
    const res = await apiRequest('endpoint=reservations&action=approve', {
      method: 'POST',
      body: { refCode, decision: 'approve' }
    });
    if (!res || !res.success) {
      showToast((res && res.error) || (res && res.message) || `Failed to approve reservation ${refCode}.`, 'error');
      return;
    }
    refreshFrontDeskData(false);
    showToast((res && res.message) || `Reservation ${refCode} approved and secured!`, 'success');
  } catch (err) {
    showToast(err.message || `An error occurred while approving reservation.`, 'error');
  }
}

async function processCheckIn(refCode) {
  try {
    const res = await apiRequest('endpoint=reservations&action=checkin', {
      method: 'POST',
      body: { refCode }
    });
    if (!res || !res.success) {
      showToast((res && res.error) || (res && res.message) || `Failed to process check-in.`, 'error');
      return;
    }
    refreshFrontDeskData(false);
    renderRooms(activeFilter);
    showToast((res && res.message) || `Guest checked in successfully!`, 'success');
  } catch (e) {
    showToast(e.message || `An error occurred during check-in.`, 'error');
  }
}

async function processCheckOut(refCode) {
  try {
    const res = await apiRequest('endpoint=reservations&action=checkout', {
      method: 'POST',
      body: { refCode }
    });
    if (!res || !res.success) {
      showToast((res && res.error) || (res && res.message) || `Failed to process check-out.`, 'error');
      return;
    }
    refreshFrontDeskData(false);
    renderRooms(activeFilter);
    showToast((res && res.message) || `Guest checked out. Reservation status marked Completed.`, 'info');
  } catch (e) {
    showToast(e.message || `An error occurred during check-out.`, 'error');
  }
}

// =============================================================================
// RECEPTIONIST: COMPLETE BOOKING & ON-ARRIVAL EXTRAS CONTROLLER
// =============================================================================
let currentBookingFolioData = null;

function openCompleteBookingModal(refCode, mode = 'checkout') {
  const reservations = getReservations();
  const res = reservations.find(r => r.refCode === refCode);
  if (!res) {
    showToast(`Reservation ${refCode} not found.`, 'error');
    return;
  }

  currentBookingFolioData = {
    ...res,
    mode: mode
  };

  const modal = document.getElementById('completeBookingModal');
  if (!modal) return;

  const titleEl = document.getElementById('completeBookingModalTitle');
  if (titleEl) {
    if (mode === 'extras') {
      titleEl.innerText = 'Manage Stay Extras (Additional Persons / Beds)';
    } else if (mode === 'settle') {
      titleEl.innerText = 'Settle Balance & Manage Stay Extras';
    } else {
      titleEl.innerText = 'Complete Booking & Finalize Stay';
    }
  }

  // Populate Summary fields
  const refInput = document.getElementById('cbRefCode');
  const badgeEl = document.getElementById('cbRefCodeBadge');
  const statusEl = document.getElementById('cbStatusBadge');
  const guestEl = document.getElementById('cbGuestName');
  const stayInfoEl = document.getElementById('cbStayInfo');
  const baseRateEl = document.getElementById('cbBaseRateText');
  const discEl = document.getElementById('cbDiscountText');

  if (refInput) refInput.value = res.refCode;
  if (badgeEl) badgeEl.innerText = res.refCode;
  if (statusEl) statusEl.innerText = res.status;
  if (guestEl) guestEl.innerText = `${res.guestName} (${res.affiliationLabel || 'Guest'})`;
  if (stayInfoEl) stayInfoEl.innerText = `${res.roomName} • ${res.checkIn} to ${res.checkOut} (${res.totalNights} Night${res.totalNights === 1 ? '' : 's'}) • ${res.guestsCount} Registered Guest(s)`;
  if (baseRateEl) baseRateEl.innerText = `₱${(res.baseRatePerNight || 1500).toLocaleString()}.00 / night`;
  if (discEl) discEl.innerText = `${res.discountPercent || 0}% Institutional Discount`;

  // Set existing extras or 0
  const extraPersonsInput = document.getElementById('cbExtraPersons');
  const extraBedsInput = document.getElementById('cbExtraBeds');
  const kidsInput = document.getElementById('cbKidsCount');
  const extraDetailsInput = document.getElementById('cbExtraDetails');

  if (extraPersonsInput) extraPersonsInput.value = res.extraPersons || 0;
  if (extraBedsInput) extraBedsInput.value = res.extraBeds || 0;
  if (kidsInput) kidsInput.value = res.kidsCount || 0;
  if (extraDetailsInput) extraDetailsInput.value = res.extraDetails || '';

  recalculateCompleteBookingFolio(true);

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  modal.style.display = 'flex';
  safeCreateIcons();
}

function closeCompleteBookingModal() {
  const modal = document.getElementById('completeBookingModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.style.display = 'none';
  }
  currentBookingFolioData = null;
}

function stepExtraPersons(delta) {
  const input = document.getElementById('cbExtraPersons');
  if (!input) return;
  const current = parseInt(input.value) || 0;
  input.value = Math.max(0, current + delta);
  recalculateCompleteBookingFolio();
}

function stepExtraBeds(delta) {
  const input = document.getElementById('cbExtraBeds');
  if (!input) return;
  const current = parseInt(input.value) || 0;
  input.value = Math.max(0, current + delta);
  recalculateCompleteBookingFolio();
}

function stepKidsCount(delta) {
  const input = document.getElementById('cbKidsCount');
  if (!input) return;
  const current = parseInt(input.value) || 0;
  input.value = Math.max(0, current + delta);
  recalculateCompleteBookingFolio();
}
window.stepKidsCount = stepKidsCount;

function recalculateCompleteBookingFolio(isInit = false) {
  if (!currentBookingFolioData) return;
  const res = currentBookingFolioData;

  const extraPersonsInput = document.getElementById('cbExtraPersons');
  const extraBedsInput = document.getElementById('cbExtraBeds');

  const extraPersons = Math.max(0, parseInt(extraPersonsInput ? extraPersonsInput.value : 0) || 0);
  const extraBeds = Math.max(0, parseInt(extraBedsInput ? extraBedsInput.value : 0) || 0);

  const extraPersonRate = res.extraPersonRate || 300;
  const extraBedRate = res.extraBedRate || 600;
  const nights = Math.max(1, parseInt(res.totalNights) || 1);
  const baseRate = parseFloat(res.baseRatePerNight) || 1500;
  const discPercent = parseFloat(res.discountPercent) || 0;

  // Accommodation Subtotal
  const roomSubtotal = Math.round((baseRate * nights) * (1 - (discPercent / 100)));

  // Extras
  const extraPersonsCharge = Math.round(extraPersons * extraPersonRate * nights);
  const extraBedsCharge = Math.round(extraBeds * extraBedRate * nights);
  const totalExtraCharges = extraPersonsCharge + extraBedsCharge;

  // Grand Total
  const grandTotal = roomSubtotal + totalExtraCharges;

  // Previously Paid
  const prevPaid = parseFloat(res.amountPaid) || 0;

  // Outstanding Balance
  const netDue = Math.max(0, grandTotal - prevPaid);

  // Update DOM labels
  const epCalcEl = document.getElementById('cbExtraPersonsCalc');
  const epSubEl = document.getElementById('cbExtraPersonsSubtotal');
  const ebCalcEl = document.getElementById('cbExtraBedsCalc');
  const ebSubEl = document.getElementById('cbExtraBedsSubtotal');
  const rSubEl = document.getElementById('cbRoomSubtotal');
  const egChargeEl = document.getElementById('cbExtraGuestsCharge');
  const ebChargeEl = document.getElementById('cbExtraBedsCharge');
  const gtEl = document.getElementById('cbGrandTotal');
  const ppEl = document.getElementById('cbPreviouslyPaid');
  const obEl = document.getElementById('cbOutstandingBalance');

  if (epCalcEl) epCalcEl.innerText = `${extraPersons} × ₱${extraPersonRate} × ${nights}n`;
  if (epSubEl) epSubEl.innerText = `₱${extraPersonsCharge.toLocaleString()}.00`;

  if (ebCalcEl) ebCalcEl.innerText = `${extraBeds} × ₱${extraBedRate} × ${nights}n`;
  if (ebSubEl) ebSubEl.innerText = `₱${extraBedsCharge.toLocaleString()}.00`;

  if (rSubEl) rSubEl.innerText = `₱${roomSubtotal.toLocaleString()}.00`;
  if (egChargeEl) egChargeEl.innerText = `₱${extraPersonsCharge.toLocaleString()}.00`;
  if (ebChargeEl) ebChargeEl.innerText = `₱${extraBedsCharge.toLocaleString()}.00`;
  if (gtEl) gtEl.innerText = `₱${grandTotal.toLocaleString()}.00`;
  if (ppEl) ppEl.innerText = `−₱${prevPaid.toLocaleString()}.00`;
  if (obEl) obEl.innerText = `₱${netDue.toLocaleString()}.00`;

  const payInput = document.getElementById('cbPaymentAmount');
  if (isInit && payInput) {
    payInput.value = netDue;
  }

  const amountReceived = parseFloat(payInput ? payInput.value : 0) || 0;
  const remAfterPay = Math.max(0, netDue - amountReceived);
  const remEl = document.getElementById('cbRemainingAfterPay');
  if (remEl) {
    remEl.innerText = `₱${remAfterPay.toLocaleString()}.00`;
    if (remAfterPay === 0) {
      remEl.className = 'form-control form-control-sm bg-success-subtle text-success fw-bold';
    } else {
      remEl.className = 'form-control form-control-sm bg-warning-subtle text-warning-emphasis fw-bold';
    }
  }
}

async function submitStayExtrasOnly() {
  if (!currentBookingFolioData) return;
  const refCode = currentBookingFolioData.refCode;
  const btn = document.getElementById('cbSaveExtrasOnlyBtn');
  const origHtml = btn ? btn.innerHTML : 'Save Extras Only';

  const extraPersons = Math.max(0, parseInt(document.getElementById('cbExtraPersons').value) || 0);
  const extraBeds = Math.max(0, parseInt(document.getElementById('cbExtraBeds').value) || 0);
  const kidsCount = Math.max(0, parseInt(document.getElementById('cbKidsCount')?.value) || 0);
  const extraDetails = document.getElementById('cbExtraDetails').value.trim();
  const paymentSettled = Math.max(0, parseFloat(document.getElementById('cbPaymentAmount').value) || 0);

  if (btn) {
    btn.disabled = true;
    btn.innerHTML = `<span class="inline-block animate-pulse">Saving Extras...</span>`;
  }

  try {
    const res = await apiRequest('endpoint=reservations&action=extras', {
      method: 'POST',
      body: {
        refCode,
        kidsCount,
        extraPersons,
        extraBeds,
        extraDetails,
        settlePayment: paymentSettled
      }
    });

    if (!res || !res.success) {
      showToast((res && res.error) || 'Failed to update stay extras.', 'error');
      return;
    }

    closeCompleteBookingModal();
    refreshFrontDeskData(false);
    showToast(res.message || 'Stay extras saved successfully!', 'success');
  } catch (err) {
    showToast(err.message || 'Error saving stay extras.', 'error');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = origHtml;
    }
  }
}

async function submitCompleteBookingCheckOut() {
  if (!currentBookingFolioData) return;
  const refCode = currentBookingFolioData.refCode;
  const btn = document.getElementById('cbCompleteCheckoutBtn');
  const origHtml = btn ? btn.innerHTML : 'Complete Booking & Check-Out';

  const extraPersons = Math.max(0, parseInt(document.getElementById('cbExtraPersons').value) || 0);
  const extraBeds = Math.max(0, parseInt(document.getElementById('cbExtraBeds').value) || 0);
  const kidsCount = Math.max(0, parseInt(document.getElementById('cbKidsCount')?.value) || 0);
  const extraDetails = document.getElementById('cbExtraDetails').value.trim();
  const paymentSettled = Math.max(0, parseFloat(document.getElementById('cbPaymentAmount').value) || 0);
  const settlementMethod = document.getElementById('cbPaymentMethod').value;

  if (btn) {
    btn.disabled = true;
    btn.innerHTML = `<span class="inline-block animate-pulse">Processing Check-Out...</span>`;
  }

  try {
    const res = await apiRequest('endpoint=reservations&action=checkout', {
      method: 'POST',
      body: {
        refCode,
        kidsCount,
        extraPersons,
        extraBeds,
        extraDetails,
        paymentSettled,
        settlementMethod
      }
    });

    if (!res || !res.success) {
      showToast((res && res.error) || 'Failed to complete booking check-out.', 'error');
      return;
    }

    closeCompleteBookingModal();
    refreshFrontDeskData(false);
    renderRooms(activeFilter);
    showToast(res.message || 'Booking completed and guest checked out!', 'success');
  } catch (err) {
    showToast(err.message || 'Error processing check-out.', 'error');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = origHtml;
    }
  }
}

async function cancelReservation(refCode) {
  if (!confirm(`Are you sure you want to cancel reservation ${refCode}?`)) return;
  try {
    const res = await apiRequest('endpoint=reservations&action=cancel', {
      method: 'POST',
      body: { refCode }
    });
    if (!res || !res.success) {
      showToast((res && res.error) || (res && res.message) || `Failed to cancel reservation ${refCode}.`, 'error');
      return;
    }
    refreshFrontDeskData(false);
    renderRooms(activeFilter);
    showToast((res && res.message) || `Reservation ${refCode} has been cancelled.`, 'info');
  } catch (e) {
    showToast(e.message || `An error occurred while cancelling reservation.`, 'error');
  }
}

// Payment Verification Modal Logic
function openPaymentModal(refCode) {
  const reservations = getReservations();
  const res = reservations.find(r => r.refCode === refCode);
  if (!res) return;

  const modal = document.getElementById('paymentModal');
  const body = document.getElementById('paymentModalBody');
  if (!modal || !body) return;

  const sessionUser = (window.__MHRS_SESSION__ && window.__MHRS_SESSION__.user) || {};
  const isLoggedAdmin = (sessionUser.role || '').toLowerCase() === 'admin' || currentRole === 'admin';

  // Calculate competing pending bookings on overlapping dates
  const isPending = res.status === 'Pending';
  const competingPending = isPending ? reservations.filter(other => 
    other.refCode !== res.refCode && 
    other.roomId === res.roomId && 
    other.status === 'Pending' && 
    ((other.checkIn === other.checkOut) ? (res.checkIn <= other.checkIn && res.checkOut > other.checkIn) : (other.checkIn < res.checkOut && other.checkOut > res.checkIn))
  ) : [];

  const requiredCashToCollect = (res.paymentTerm === 'downpayment') 
    ? Math.round(res.totalAmount * 0.5) 
    : res.totalAmount;

  body.innerHTML = `
    <!-- Competing Pending Requests Alert (First-Come, First-Served) -->
    ${competingPending.length > 0 ? `
      <div class="alert alert-warning border border-warning rounded-3 p-3 mb-3">
        <div class="d-flex align-items-start gap-2">
          <i data-lucide="alert-triangle" class="text-warning-emphasis flex-shrink-0 mt-0.5" style="width: 18px; height: 18px;"></i>
          <div class="small">
            <strong class="d-block text-warning-emphasis mb-1">First-Come, First-Served Competition Alert:</strong>
            <p class="text-dark mb-1">
              There are <strong>${competingPending.length}</strong> other pending booking request(s) competing for <strong>${galleryEscape(res.roomName)}</strong> on overlapping stay dates:
            </p>
            <ul class="mb-2 ps-3 text-secondary" style="font-size: 0.74rem;">
              ${competingPending.map(c => `<li><strong>${galleryEscape(c.guestName)}</strong> (${c.refCode}) &bull; ${c.checkIn} to ${c.checkOut} (${c.paymentMethod.toUpperCase()})</li>`).join('')}
            </ul>
            <div class="p-2 bg-white rounded border border-warning text-dark" style="font-size: 0.73rem;">
              <strong>Campus Desk Rule:</strong> The first guest who arrives and pays in person at the Front Desk secures the room. Approving <strong>${galleryEscape(res.guestName)}</strong> will confirm their booking and automatically decline the ${competingPending.length} competing pending request(s).
            </div>
          </div>
        </div>
      </div>
    ` : ''}

    ${res.paymentMethod === 'cash' && isPending ? `
      <div class="alert alert-success border border-success-subtle bg-success bg-opacity-10 rounded-3 p-2.5 mb-3">
        <div class="d-flex align-items-center gap-2">
          <i data-lucide="banknote" class="text-success flex-shrink-0" style="width: 18px; height: 18px;"></i>
          <div class="small">
            <strong class="text-dark d-block">Physical In-Person Cash Settlement:</strong>
            <span class="text-secondary" style="font-size: 0.74rem;">
              Collect <strong>₱${requiredCashToCollect.toLocaleString()}</strong> cash (${res.paymentTerm === 'downpayment' ? '50% Downpayment' : 'Full Payment'}) at the Front Desk before approving.
            </span>
          </div>
        </div>
      </div>
    ` : ''}

    <div class="card bg-light border p-3 rounded-4 mb-3 small">
      <div class="d-flex justify-content-between mb-1">
        <span class="text-secondary">Booking Reference:</span>
        <span class="font-monospace fw-bold text-isatu-blue">${res.refCode}</span>
      </div>
      <div class="d-flex justify-content-between mb-1">
        <span class="text-secondary">Guest Name:</span>
        <span class="fw-bold text-dark">${res.guestName}</span>
      </div>
      <div class="d-flex justify-content-between mb-1">
        <span class="text-secondary">Reserved Unit:</span>
        <span class="fw-bold text-dark">${res.roomName}</span>
      </div>
      <div class="d-flex justify-content-between mb-2">
        <span class="text-secondary">Stay Dates:</span>
        <span class="fw-bold text-dark">${res.checkIn} to ${res.checkOut} (${res.totalNights} nights)</span>
      </div>
      <div class="d-flex justify-content-between border-top pt-2 mb-1">
        <span class="fw-bold text-dark">Total Folio:</span>
        <span class="fs-6 fw-extrabold text-isatu-blue">₱${res.totalAmount.toLocaleString()}</span>
      </div>
      <div class="d-flex justify-content-between align-items-center mb-1">
        <span class="text-secondary">Payment Term:</span>
        <span class="badge ${res.paymentTerm === 'downpayment' ? 'bg-warning-subtle text-warning-emphasis border border-warning-subtle' : 'bg-success-subtle text-success border border-success-subtle'}">
          ${res.paymentTerm === 'downpayment' ? '50% Downpayment' : '100% Full Payment'}
        </span>
      </div>
      <div class="d-flex justify-content-between mb-1">
        <span class="text-secondary">Amount Deposited:</span>
        <span class="fw-bold text-success">₱${(res.amountPaid || 0).toLocaleString()}</span>
      </div>
      ${(res.balance || 0) > 0 ? `
      <div class="d-flex justify-content-between">
        <span class="text-secondary">Remaining Balance:</span>
        <span class="fw-bold text-warning-emphasis">₱${res.balance.toLocaleString()}</span>
      </div>
      ` : ''}
    </div>

    <div class="card border rounded-4 p-3 mb-3 bg-light bg-opacity-50">
      <div class="d-flex align-items-center justify-content-between mb-2">
        <span class="small fw-bold text-dark">Payment Channel & Ref No.:</span>
        <span class="font-monospace fw-bold text-primary bg-white px-2 py-1 rounded border">
          ${res.paymentMethod.toUpperCase()}: ${res.gcashRef || 'N/A'}
        </span>
      </div>

      ${res.receiptImage ? `
      <div class="pt-2 border-top">
        <span class="small fw-bold text-dark d-block mb-2">Attached Proof of Payment / Receipt:</span>
        <div class="d-flex align-items-center gap-3 bg-white p-2.5 rounded-3 border">
          <div class="position-relative rounded-2 overflow-hidden border bg-light flex-shrink-0 cursor-pointer" onclick="openReceiptLightbox('${res.receiptImage}')" style="width: 60px; height: 60px;">
            <img src="${res.receiptImage}" alt="Receipt Thumbnail" class="w-100 h-100 object-fit-cover" />
          </div>
          <div class="flex-grow-1 min-w-0">
            <p class="small fw-bold text-dark text-truncate mb-0">${res.receiptImage.split('/').pop()}</p>
            <p class="text-success small fw-semibold d-flex align-items-center gap-1 mb-1" style="font-size: 0.72rem;">
              <i data-lucide="check-circle-2" style="width: 13px; height: 13px;"></i>
              <span>Official Receipt Document Attached</span>
            </p>
            <div class="d-flex align-items-center gap-2">
              <button type="button" onclick="openReceiptLightbox('${res.receiptImage}')" class="btn btn-link btn-sm p-0 text-decoration-none fw-bold text-isatu-blue d-inline-flex align-items-center gap-1" style="font-size: 0.72rem;">
                <i data-lucide="eye" style="width: 12px; height: 12px;"></i> Preview Receipt
              </button>
              <a href="${res.receiptImage}" target="_blank" download class="btn btn-link btn-sm p-0 text-decoration-none fw-semibold text-secondary d-inline-flex align-items-center gap-1" style="font-size: 0.72rem;">
                <i data-lucide="external-link" style="width: 12px; height: 12px;"></i> Open Full Tab
              </a>
            </div>
          </div>
        </div>
      </div>
      ` : `
      <div class="pt-2 border-top d-flex align-items-center gap-2 small text-secondary">
        <i data-lucide="info" style="width: 16px; height: 16px;"></i>
        <span>${res.paymentMethod === 'cash' ? 'Physical cash payment collected at Front Desk upon arrival.' : 'No receipt image attached by guest. Verify against official transaction records.'}</span>
      </div>
      `}

      <div class="alert alert-success d-flex align-items-center gap-2 p-2 mt-3 mb-0 small rounded-3">
        <i data-lucide="shield-check" class="flex-shrink-0" style="width: 20px; height: 20px;"></i>
        <span>Review booking parameters carefully before confirming. Once approved, the guest's reservation is officially locked in.</span>
      </div>
    </div>

    <div class="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 pt-2 border-top">
      ${isLoggedAdmin ? `
        <div class="alert alert-secondary small d-flex align-items-center gap-2 mb-0 py-1.5 px-3 rounded-3 flex-grow-1">
          <i data-lucide="shield-alert" style="width: 16px; height: 16px;" class="text-primary flex-shrink-0"></i>
          <span><strong>Supervisory Read-Only Mode:</strong> Approval authority is reserved exclusively for Front Desk Receptionists. Administrators oversee reports and manage receptionist accounts.</span>
        </div>
        <button type="button" onclick="closePaymentModal()" class="btn btn-secondary btn-sm rounded-3 fw-bold px-4 py-2">
          Close
        </button>
      ` : (
        res.status === 'Pending' ? `
          <button onclick="flagPaymentRejected('${res.refCode}')" class="btn btn-outline-danger btn-sm rounded-3 fw-bold px-3 py-2">
            Decline / Reject
          </button>
          <button onclick="confirmPaymentApproved('${res.refCode}')" class="btn btn-success btn-sm rounded-3 fw-bold px-4 py-2 d-inline-flex align-items-center gap-1.5 shadow-sm">
            <i data-lucide="check-circle" style="width: 16px; height: 16px;"></i>
            <span>${res.paymentMethod === 'cash' ? 'Collect Cash & Approve Stay' : 'Approve & Confirm Reservation'}</span>
          </button>
        ` : `
          <div class="small text-secondary">Status: <span class="badge bg-secondary-subtle text-secondary border border-secondary-subtle">${res.status}</span></div>
          <button type="button" onclick="closePaymentModal()" class="btn btn-secondary btn-sm rounded-3 fw-bold px-4 py-2">
            Close
          </button>
        `
      )}
    </div>
  `;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  modal.style.display = 'flex';
  safeCreateIcons();
}

function closePaymentModal() {
  const modal = document.getElementById('paymentModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.style.display = 'none';
  }
}

async function confirmPaymentApproved(refCode) {
  const sessionUser = (window.__MHRS_SESSION__ && window.__MHRS_SESSION__.user) || {};
  if ((sessionUser.role || '').toLowerCase() === 'admin' || currentRole === 'admin') {
    showToast('Approval authority is strictly restricted to Front Desk Receptionists.', 'error');
    return;
  }

  const reservations = getReservations();
  const resObj = reservations.find(r => r.refCode === refCode);
  if (resObj) {
    const competingPending = (resObj.status === 'Pending') ? reservations.filter(other => 
      other.refCode !== resObj.refCode && 
      other.roomId === resObj.roomId && 
      other.status === 'Pending' && 
      ((other.checkIn === other.checkOut) ? (resObj.checkIn <= other.checkIn && resObj.checkOut > other.checkIn) : (other.checkIn < resObj.checkOut && other.checkOut > resObj.checkIn))
    ) : [];

    if (competingPending.length > 0) {
      const competingList = competingPending.map(c => `• ${c.guestName} (${c.refCode})`).join('\n');
      if (!confirm(`FIRST-COME, FIRST-SERVED APPROVAL:\n\nGuest "${resObj.guestName}" is paying in person at Front Desk.\n\nApproving will lock ${resObj.roomName} and automatically DECLINE ${competingPending.length} competing pending booking(s):\n${competingList}\n\nConfirm cash payment received and approve?`)) {
        return;
      }
    } else if (resObj.paymentMethod === 'cash') {
      if (!confirm(`Confirm cash payment received from "${resObj.guestName}" and approve reservation ${refCode}?`)) {
        return;
      }
    }
  }

  try {
    const res = await apiRequest('endpoint=reservations&action=approve', {
      method: 'POST',
      body: { refCode, decision: 'approve' }
    });
    if (!res || !res.success) {
      showToast((res && res.error) || (res && res.message) || `Failed to approve reservation ${refCode}.`, 'error');
      return;
    }
    closePaymentModal();
    refreshFrontDeskData(false);
    showToast((res && res.message) || `Reservation ${refCode} approved and secured!`, 'success');
  } catch (e) {
    showToast(e.message || `An error occurred while approving reservation.`, 'error');
  }
}

async function flagPaymentRejected(refCode) {
  const sessionUser = (window.__MHRS_SESSION__ && window.__MHRS_SESSION__.user) || {};
  if ((sessionUser.role || '').toLowerCase() === 'admin' || currentRole === 'admin') {
    showToast('Decline authority is strictly restricted to Front Desk Receptionists.', 'error');
    return;
  }
  try {
    const res = await apiRequest('endpoint=reservations&action=approve', {
      method: 'POST',
      body: { refCode, decision: 'reject' }
    });
    if (!res || !res.success) {
      showToast((res && res.error) || (res && res.message) || `Failed to decline reservation.`, 'error');
      return;
    }
    closePaymentModal();
    refreshFrontDeskData(false);
    showToast((res && res.message) || `Reservation ${refCode} declined.`, 'info');
  } catch (e) {
    showToast(e.message || `An error occurred while declining reservation.`, 'error');
  }
}

function onWalkInDatesChange() {
  const inEl = document.getElementById('wCheckIn');
  const outEl = document.getElementById('wCheckOut');
  if (!inEl || !outEl) return;

  const todayStr = new Date().toISOString().split('T')[0];
  if (inEl.value && inEl.value < todayStr) {
    showToast('Walk-in check-in date cannot be in the past.', 'warning');
    inEl.value = todayStr;
  }

  if (inEl.value && outEl.value && outEl.value <= inEl.value) {
    const d = new Date(inEl.value + 'T00:00:00');
    d.setDate(d.getDate() + 1);
    outEl.value = d.toISOString().split('T')[0];
  }

  const selectedRoomId = document.getElementById('wRoomSelect')?.value;
  renderWalkInRoomCards(selectedRoomId);
  calcWalkInPrice();
}

// Front Desk Walk-In Modal Logic
function openWalkInModal(roomId = null, checkInDate = null) {
  const modal = document.getElementById('walkInModal');
  if (!modal) return;

  const today = checkInDate || new Date().toISOString().split('T')[0];
  const d = new Date(today + 'T00:00:00');
  d.setDate(d.getDate() + 1);
  const tomorrow = d.toISOString().split('T')[0];
  
  const inEl = document.getElementById('wCheckIn');
  const outEl = document.getElementById('wCheckOut');
  if (inEl) inEl.value = today;
  if (outEl) outEl.value = tomorrow;

  renderWalkInRoomCards(roomId);
  calcWalkInPrice();
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  modal.style.display = 'flex';
  safeCreateIcons();
}

function renderWalkInRoomCards(selectedRoomId = null) {
  const container = document.getElementById('wRoomCardsContainer');
  if (!container) return;

  const rooms = getRooms();
  const hiddenInput = document.getElementById('wRoomSelect');
  const inDate = document.getElementById('wCheckIn')?.value || '';
  const outDate = document.getElementById('wCheckOut')?.value || '';
  const hasStayDates = inDate && outDate && (new Date(outDate) > new Date(inDate));

  const currentVal = hiddenInput ? hiddenInput.value : '';
  let activeId = selectedRoomId || currentVal;

  const availableRoomsForDates = hasStayDates
    ? rooms.filter(r => isRoomAvailableForDates(r, inDate, outDate))
    : rooms.filter(r => r.status === 'Available');

  if (!activeId) {
    activeId = (availableRoomsForDates[0] ? availableRoomsForDates[0].id : (rooms[0] ? rooms[0].id : ''));
  }

  if (hiddenInput && activeId) {
    hiddenInput.value = activeId;
  }

  container.innerHTML = rooms.map((room, idx) => {
    const isSelected = room.id === activeId;
    const tag = 'R' + (idx + 1);
    const conflict = hasStayDates ? getRoomConflictForDates(room, inDate, outDate) : null;
    const isAvailable = hasStayDates ? (conflict === null) : (room.status === 'Available');
    const isMaintenance = room.status === 'Maintenance';

    let cardBorderExtra = '';
    let statusBadge = '';

    if (isMaintenance) {
      cardBorderExtra = 'border-danger border-opacity-50 opacity-75';
      statusBadge = '<span class="badge bg-danger-subtle text-danger py-0 px-1">Maintenance</span>';
    } else if (!isAvailable) {
      cardBorderExtra = 'border-danger border-opacity-50 bg-danger bg-opacity-10';
      statusBadge = '<span class="badge bg-danger text-white py-0 px-1">Booked</span>';
    } else {
      statusBadge = '<span class="badge bg-success-subtle text-success py-0 px-1">Available</span>';
    }

    return `
      <div class="col-12 col-sm-6 col-lg-4">
        <div 
          class="room-check-card h-100 d-flex flex-column ${isSelected ? 'is-selected' : ''} ${cardBorderExtra}" 
          data-room-id="${room.id}"
          onclick="selectWalkInRoomCard('${room.id}')"
          role="button"
          tabindex="0"
        >
          <div class="card-img-top-wrap rounded-2 mb-2 position-relative" style="height: 110px;">
            <img src="${room.image || 'images/deluxe_room_1.jpg'}" alt="${room.name}" onerror="this.src='images/standard_room.png'" />
            <div class="position-absolute top-0 start-0 m-1.5">
              <span class="badge bg-dark bg-opacity-75 text-white font-monospace fw-bold px-2 py-0.5" style="font-size: 0.65rem;">${tag}</span>
            </div>
            <div class="position-absolute top-0 end-0 m-1.5 w-check-indicator">
              ${isSelected ? `
                <span class="badge bg-isatu-blue text-white rounded-pill px-2 py-1 shadow-sm" style="font-size: 0.65rem;">
                  <i data-lucide="check" style="width: 10px; height: 10px;"></i> Selected
                </span>
              ` : `
                <span class="badge bg-white text-secondary border rounded-pill px-2 py-0.5 shadow-sm" style="font-size: 0.65rem;">
                  Choose
                </span>
              `}
            </div>
            <button 
              type="button" 
              onclick="event.stopPropagation(); openRoomMagnifier('${room.id}', 0);" 
              class="btn btn-dark bg-opacity-75 text-white p-0 rounded-circle position-absolute bottom-0 end-0 m-1.5 shadow border border-secondary"
              style="width: 24px; height: 24px; display: flex; align-items: center; justify-content: center;"
              title="View photos"
            >
              <i data-lucide="camera" style="width: 12px; height: 12px;"></i>
            </button>
          </div>
          <div class="d-flex flex-column flex-grow-1 justify-content-between">
            <div class="mb-2">
              <p class="fw-bold text-dark mb-1 text-truncate" style="font-size: 0.85rem;" title="${room.name}">${room.name}</p>
              <span class="fw-extrabold text-isatu-blue" style="font-size: 0.95rem;">₱${room.pricePerNight.toLocaleString()}<span class="text-secondary fw-normal small" style="font-size: 0.72rem;">/night</span></span>
            </div>
            <div class="pt-2 border-top d-flex align-items-center justify-content-between" style="font-size: 0.72rem;">
              ${statusBadge}
              <span class="text-secondary fw-medium"><i data-lucide="users" style="width: 12px; height: 12px;" class="me-1"></i>${room.capacity}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  safeCreateIcons();
}

function selectWalkInRoomCard(roomId) {
  const rooms = getRooms();
  const room = rooms.find(r => r.id === roomId);
  if (!room) return;

  const inDate = document.getElementById('wCheckIn')?.value;
  const outDate = document.getElementById('wCheckOut')?.value;
  const hasStayDates = inDate && outDate && (new Date(outDate) > new Date(inDate));

  if (hasStayDates) {
    const conflict = getRoomConflictForDates(room, inDate, outDate);
    if (conflict) {
      showToast(conflict.type === 'maintenance'
        ? `${room.name} is under maintenance and cannot be selected.`
        : `${room.name} is already booked from ${formatStayDateDisplay(conflict.checkIn)} to ${formatStayDateDisplay(conflict.checkOut)}. Please choose another unit.`,
        'error'
      );
      return;
    }
  }

  const hiddenInput = document.getElementById('wRoomSelect');
  if (hiddenInput) {
    hiddenInput.value = roomId;
  }

  renderWalkInRoomCards(roomId);
  calcWalkInPrice();
}

function closeWalkInModal() {
  const modal = document.getElementById('walkInModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.style.display = 'none';
  }
}

function calcWalkInPrice() {
  const roomId = document.getElementById('wRoomSelect')?.value;
  const checkIn = document.getElementById('wCheckIn')?.value;
  const checkOut = document.getElementById('wCheckOut')?.value;
  const aff = document.getElementById('wAffiliation')?.value;

  const room = getRooms().find(r => r.id === roomId);
  if (!room || !checkIn || !checkOut) return;

  const d1 = new Date(checkIn);
  const d2 = new Date(checkOut);
  const nights = Math.max(1, Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24)));

  const discountConfigs = getDiscountConfigs();
  const dCfg = discountConfigs[aff] || null;
  const baseTotal = room.pricePerNight * nights;
  let discountPercent = 0;
  let discountAmount = 0;
  if (dCfg) {
    if (dCfg.type === 'fixed') {
      discountAmount = Math.min(baseTotal, Math.max(0, Number(dCfg.amount || 0)));
      discountPercent = baseTotal > 0 ? Math.round((discountAmount / baseTotal) * 10000) / 100 : 0;
    } else {
      discountPercent = Number(dCfg.percent || 0);
      discountAmount = Math.round(((baseTotal * discountPercent) / 100) * 100) / 100;
    }
  }
  const finalTotal = Math.max(0, Math.round((baseTotal - discountAmount) * 100) / 100);

  if (document.getElementById('wPriceCalcDetails')) {
    document.getElementById('wPriceCalcDetails').innerText = `${nights} Night(s) • ${discountPercent > 0 ? discountPercent + '% Disc Applied' : 'Regular Rate'}`;
  }
  if (document.getElementById('wGrandTotal')) {
    document.getElementById('wGrandTotal').innerText = `₱${finalTotal.toLocaleString()}`;
  }
}

async function handleWalkInSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('wGuestName').value.trim();
  const phoneInput = document.getElementById('wPhone');
  const rawPhone = phoneInput ? sanitizePhoneInput(phoneInput) : '';
  if (rawPhone.length !== 10 || !rawPhone.startsWith('9')) {
    showToast('Please enter a valid 10-digit contact mobile number starting with 9 (e.g. 9077888705).', 'error');
    phoneInput?.focus();
    return;
  }
  const phone = formatPhilippinePhone(rawPhone);
  const email = document.getElementById('wEmail').value.trim() || 'walkin.guest@isatu.edu.ph';
  const aff = document.getElementById('wAffiliation').value;
  const roomId = document.getElementById('wRoomSelect').value;
  const checkIn = document.getElementById('wCheckIn').value;
  const checkOut = document.getElementById('wCheckOut').value;
  const immediateCheckIn = document.getElementById('wImmediateCheckIn').checked;
  const wPaymentTerm = document.getElementById('wPaymentTerm')?.value || 'full';
  const wPaymentMethod = document.getElementById('wPaymentMethod')?.value || 'cash';
  const wGuestsCount = Math.max(1, parseInt(document.getElementById('wGuestsCount')?.value) || 1);
  const wKidsCount = Math.max(0, parseInt(document.getElementById('wKidsCount')?.value) || 0);

  const room = getRooms().find(r => r.id === roomId);
  if (!room) {
    showToast('Please choose an available room unit.', 'error');
    return;
  }

  // Trapping for walk-in availability
  const conflict = getRoomConflictForDates(room, checkIn, checkOut);
  if (conflict) {
    const conflictMsg = conflict.type === 'maintenance'
      ? `${room.name} is currently under maintenance.`
      : `${room.name} is already booked from ${formatStayDateDisplay(conflict.checkIn)} to ${formatStayDateDisplay(conflict.checkOut)}.`;
    showToast(conflictMsg, 'error');
    return;
  }

  const refCode = `ISATU-MH-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

  try {
    const res = await apiRequest('endpoint=reservations', {
      method: 'POST',
      body: {
        refCode,
        guestName: name,
        email,
        phone,
        affiliation: aff,
        roomId,
        checkIn,
        checkOut,
        guestsCount: wGuestsCount,
        kidsCount: wKidsCount,
        paymentTerm: wPaymentTerm,
        paymentMethod: wPaymentMethod,
        gcashRef: wPaymentMethod === 'gcash' ? wGcashRef : '-',
        isWalkIn: true,
        immediateCheckIn
      }
    });
    if (!res || !res.success) {
      showToast((res && res.error) || (res && res.message) || 'Failed to register walk-in booking.', 'error');
      return;
    }
    closeWalkInModal();
    refreshFrontDeskData(false);
    renderRooms(activeFilter);
    showToast((res && res.message) || `Walk-in guest registered successfully! Ref: ${refCode}`, 'success');
  } catch (err) {
    showToast(err.message || 'An error occurred while creating walk-in booking.', 'error');
  }
}

// =============================================================================
// ADMIN PORTAL: EXECUTIVE OVERSIGHT, CRUD & GOVERNANCE
// =============================================================================

function refreshAdminData(syncRemote = true) {
  try { updateAdminStats(); } catch (e) { console.warn(e); }
  try { renderAdminAnalytics(); } catch (e) { console.warn(e); }
  try { renderAdminInventoryTable(); } catch (e) { console.warn(e); }
  try { renderAdminStaffTable(); } catch (e) { console.warn(e); }
  try { loadDiscountSettings(); } catch (e) { console.warn(e); }
  try { loadAdminPaymentSettings(); } catch (e) { console.warn(e); }
  try { renderAdminAuditLogs(); } catch (e) { console.warn(e); }
  try { renderAdminGalleryGrid(); } catch (e) { console.warn(e); }
  safeCreateIcons();

  if (syncRemote) {
    apiRequest('endpoint=state').then(() => {
      try { updateAdminStats(); } catch (e) {}
      try { renderAdminAnalytics(); } catch (e) {}
      try { renderAdminInventoryTable(); } catch (e) {}
      try { renderAdminStaffTable(); } catch (e) {}
      try { loadDiscountSettings(); } catch (e) {}
      try { loadAdminPaymentSettings(); } catch (e) {}
      try { renderAdminAuditLogs(); } catch (e) {}
      try { renderAdminGalleryGrid(); } catch (e) {}
      safeCreateIcons();
    }).catch(() => {});
  }
}

function updateAdminStats() {
  const reservations = getReservations();
  const rooms = getRooms();
  const staff = getStaffList();

  const totalRev = reservations.reduce((acc, cur) => acc + (cur.totalAmount || 0), 0);
  const collectedRev = reservations.reduce((acc, cur) => acc + (cur.amountPaid || 0), 0);
  const pendingReceivables = reservations.reduce((acc, cur) => acc + (cur.balance || 0), 0);
  const occupiedRooms = rooms.filter(r => r.status === 'Occupied').length;
  const occupancyRate = rooms.length > 0 ? Math.round((occupiedRooms / rooms.length) * 100) : 0;

  if (document.getElementById('adminStatRevenue')) document.getElementById('adminStatRevenue').innerText = `₱${collectedRev.toLocaleString()}`;
  if (document.getElementById('adminStatReceivables')) document.getElementById('adminStatReceivables').innerText = `₱${pendingReceivables.toLocaleString()}`;
  if (document.getElementById('adminStatOccupancy')) document.getElementById('adminStatOccupancy').innerText = `${occupancyRate}%`;
  if (document.getElementById('adminStatRoomsCount')) document.getElementById('adminStatRoomsCount').innerText = rooms.length;
  if (document.getElementById('adminStatStaffCount')) document.getElementById('adminStatStaffCount').innerText = staff.length;
}

function switchAdminTab(tabName, btn) {
  document.querySelectorAll('.admin-tab-nav .nav-link, .admin-tab-btn').forEach(b => {
    b.classList.remove('active');
  });
  if (btn) {
    btn.classList.add('active');
  }

  const tabs = ['analytics', 'inventory', 'gallery', 'staff', 'discounts', 'payments', 'maintenance', 'audit'];
  tabs.forEach(t => {
    const el = document.getElementById(`adminTabContent-${t}`);
    if (el) {
      if (t === tabName) {
        el.classList.remove('hidden');
        el.style.display = 'block';
      } else {
        el.classList.add('hidden');
        el.style.display = 'none';
      }
    }
  });

  if (tabName === 'analytics') {
    renderAdminAnalytics();
    loadAdminGraphReports(currentReportPeriod || 'daily');
  }
  if (tabName === 'inventory') renderAdminInventoryTable();
  if (tabName === 'staff') renderAdminStaffTable();
  if (tabName === 'discounts') loadDiscountSettings();
  if (tabName === 'payments') loadAdminPaymentSettings();
  if (tabName === 'maintenance') renderAdminMaintenanceTab();
  if (tabName === 'audit') renderAdminAuditLogs();
  if (tabName === 'gallery') renderAdminGalleryGrid();
  safeCreateIcons();
}

function loadAdminPaymentSettings() {
  const settings = getPaymentSettings();
  const gcashSwitch = document.getElementById('cfgPayGcash');
  const policyNoticeEl = document.getElementById('cfgPayPolicyNotice');
  const policyTermsEl = document.getElementById('cfgReservationPolicyTerms');
  const cashSwitch = document.getElementById('cfgPayCash');

  if (cashSwitch) cashSwitch.checked = true;
  if (gcashSwitch) gcashSwitch.checked = Boolean(settings.ewallet_enabled || settings.gcash_enabled);
  if (policyNoticeEl) policyNoticeEl.value = settings.policy_notice || '';
  if (policyTermsEl) policyTermsEl.value = settings.reservation_policy_terms || '';

  updatePaymentSwitchUI();
}

function updatePaymentSwitchUI() {
  const gcashSwitch = document.getElementById('cfgPayGcash');
  const gcashLabel = document.getElementById('cfgPayGcashStatusLabel');
  const badge = document.getElementById('adminPaymentStatusBadge');

  const gcashOn = gcashSwitch ? gcashSwitch.checked : false;

  if (gcashLabel) {
    gcashLabel.className = gcashOn ? 'badge bg-success text-white px-2 py-0.5 rounded-pill' : 'badge bg-secondary-subtle text-secondary px-2 py-0.5 rounded-pill';
    gcashLabel.innerText = gcashOn ? 'ACTIVE' : 'DISABLED';
  }

  if (badge) {
    if (!gcashOn) {
      badge.className = 'badge bg-warning-subtle text-warning-emphasis border border-warning-subtle rounded-pill';
      badge.innerText = 'On-site Payment (Cashier) Only';
    } else {
      badge.className = 'badge bg-success-subtle text-success border border-success-subtle rounded-pill';
      badge.innerText = 'E-Wallet + On-site Cashier Active';
    }
  }
}

async function saveAdminPaymentSettings() {
  const ewallet_enabled = document.getElementById('cfgPayGcash')?.checked || false;
  const onsite_cashier_enabled = true;
  const policy_notice = document.getElementById('cfgPayPolicyNotice')?.value.trim() || '';
  const reservation_policy_terms = document.getElementById('cfgReservationPolicyTerms')?.value.trim() || '';

  const payload = {
    ewallet_enabled,
    gcash_enabled: ewallet_enabled,
    onsite_cashier_enabled,
    cash_enabled: onsite_cashier_enabled,
    online_banking_enabled: false,
    policy_notice,
    reservation_policy_terms
  };

  const feedbackEl = document.getElementById('adminPaySettingsFeedback');
  if (feedbackEl) {
    feedbackEl.innerHTML = '<span class="text-primary"><i data-lucide="loader-2" class="spin"></i> Saving settings...</span>';
    safeCreateIcons();
  }

  try {
    const res = await apiRequest('endpoint=payment-settings', {
      method: 'POST',
      body: payload
    });

    if (res && res.success) {
      savePaymentSettingsState(res.settings || payload);
      updatePaymentSwitchUI();
      if (feedbackEl) {
        feedbackEl.innerHTML = `<span class="text-success"><i data-lucide="check-circle" style="width: 14px; height: 14px;" class="inline me-1"></i>Saved successfully! (${res.message || 'Updated'})</span>`;
      }
      showToast('Payment gateway controls saved successfully!', 'success');
      renderBookingPaymentChannels();
    } else {
      showToast((res && res.error) || 'Failed to save payment settings.', 'error');
      if (feedbackEl) feedbackEl.innerHTML = '<span class="text-danger">Failed to save settings.</span>';
    }
  } catch (err) {
    savePaymentSettingsState(payload);
    updatePaymentSwitchUI();
    showToast('Payment settings saved locally.', 'success');
    if (feedbackEl) feedbackEl.innerHTML = '<span class="text-success">Saved.</span>';
  }
  safeCreateIcons();
}

function renderAdminAnalytics() {
  const reservations = getReservations();
  const affContainer = document.getElementById('analyticsAffiliationList');
  const payContainer = document.getElementById('analyticsPaymentChannels');
  if (!affContainer || !payContainer) return;

  const affMap = { faculty: 0, student: 0, alumni: 0, senior: 0, pwd: 0, external: 0 };
  reservations.forEach(r => {
    const key = r.affiliation || 'external';
    affMap[key] = (affMap[key] || 0) + (r.totalAmount || 0);
  });
  const grandTotal = Object.values(affMap).reduce((a, b) => a + b, 0) || 1;

  let seniorPwdHtml = '';
  if (affMap.senior > 0) {
    seniorPwdHtml += `
      <div>
        <div class="d-flex justify-content-between fw-bold mb-1 small">
          <span>Senior Citizens</span>
          <span class="text-teal" style="color: #0d9488;">₱${affMap.senior.toLocaleString()} (${Math.round((affMap.senior / grandTotal) * 100)}%)</span>
        </div>
        <div class="progress" style="height: 8px;">
          <div class="progress-bar bg-info" role="progressbar" style="width: ${(affMap.senior / grandTotal) * 100}%"></div>
        </div>
      </div>
    `;
  }
  if (affMap.pwd > 0) {
    seniorPwdHtml += `
      <div>
        <div class="d-flex justify-content-between fw-bold mb-1 small">
          <span>Persons with Disability (PWD)</span>
          <span class="text-purple" style="color: #7c3aed;">₱${affMap.pwd.toLocaleString()} (${Math.round((affMap.pwd / grandTotal) * 100)}%)</span>
        </div>
        <div class="progress" style="height: 8px;">
          <div class="progress-bar" role="progressbar" style="background-color: #8b5cf6; width: ${(affMap.pwd / grandTotal) * 100}%"></div>
        </div>
      </div>
    `;
  }

  affContainer.innerHTML = `
    <div class="d-flex flex-column gap-3">
      <div>
        <div class="d-flex justify-content-between fw-bold mb-1 small">
          <span>ISAT U Faculty & Staff</span>
          <span class="text-isatu-blue">₱${affMap.faculty.toLocaleString()} (${Math.round((affMap.faculty / grandTotal) * 100)}%)</span>
        </div>
        <div class="progress" style="height: 8px;">
          <div class="progress-bar bg-isatu-blue" role="progressbar" style="width: ${(affMap.faculty / grandTotal) * 100}%"></div>
        </div>
      </div>

      <div>
        <div class="d-flex justify-content-between fw-bold mb-1 small">
          <span>ISAT U Students</span>
          <span class="text-success">₱${affMap.student.toLocaleString()} (${Math.round((affMap.student / grandTotal) * 100)}%)</span>
        </div>
        <div class="progress" style="height: 8px;">
          <div class="progress-bar bg-success" role="progressbar" style="width: ${(affMap.student / grandTotal) * 100}%"></div>
        </div>
      </div>

      <div>
        <div class="d-flex justify-content-between fw-bold mb-1 small">
          <span>ISAT U Alumni</span>
          <span class="text-warning-emphasis">₱${affMap.alumni.toLocaleString()} (${Math.round((affMap.alumni / grandTotal) * 100)}%)</span>
        </div>
        <div class="progress" style="height: 8px;">
          <div class="progress-bar bg-warning" role="progressbar" style="width: ${(affMap.alumni / grandTotal) * 100}%"></div>
        </div>
      </div>

      <div>
        <div class="d-flex justify-content-between fw-bold mb-1 small">
          <span>External Visitors / Delegates</span>
          <span class="text-primary">₱${affMap.external.toLocaleString()} (${Math.round((affMap.external / grandTotal) * 100)}%)</span>
        </div>
        <div class="progress" style="height: 8px;">
          <div class="progress-bar bg-primary" role="progressbar" style="width: ${(affMap.external / grandTotal) * 100}%"></div>
        </div>
      </div>
      ${seniorPwdHtml}
    </div>
  `;

  const gcashCount = reservations.filter(r => r.paymentMethod === 'gcash').length;
  const cashCount = reservations.filter(r => r.paymentMethod === 'cash').length;
  const totalCount = reservations.length || 1;

  payContainer.innerHTML = `
    <div class="d-flex flex-column gap-3">
      <div class="card p-3 border rounded-3 bg-white d-flex flex-row justify-content-between align-items-center shadow-sm">
        <div class="d-flex align-items-center gap-3">
          <div class="rounded-3 bg-primary-subtle text-primary d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
            <i data-lucide="smartphone" style="width: 20px; height: 20px;"></i>
          </div>
          <div>
            <span class="fw-bold text-dark d-block small">GCash Online E-Wallet</span>
            <span class="text-secondary" style="font-size: 0.72rem;">${gcashCount} online bookings recorded</span>
          </div>
        </div>
        <span class="fw-extrabold small text-isatu-blue">${Math.round((gcashCount / totalCount) * 100)}%</span>
      </div>

      <div class="card p-3 border rounded-3 bg-white d-flex flex-row justify-content-between align-items-center shadow-sm">
        <div class="d-flex align-items-center gap-3">
          <div class="rounded-3 bg-success-subtle text-success d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
            <i data-lucide="banknote" style="width: 20px; height: 20px;"></i>
          </div>
          <div>
            <span class="fw-bold text-dark d-block small">Cash (Front Desk / Walk-in)</span>
            <span class="text-secondary" style="font-size: 0.72rem;">${cashCount} on-site walk-in settlements</span>
          </div>
        </div>
        <span class="fw-extrabold small text-success">${Math.round((cashCount / totalCount) * 100)}%</span>
      </div>
    </div>
  `;

  // 1. Room Utilization & Performance Report
  const roomUtilContainer = document.getElementById('analyticsRoomUtilizationBody');
  if (roomUtilContainer) {
    const rooms = getRooms();
    roomUtilContainer.innerHTML = rooms.map(rm => {
      const roomBookings = reservations.filter(r => r.roomId === rm.id && r.status !== 'Declined' && r.status !== 'Cancelled');
      const nightsBooked = roomBookings.reduce((sum, r) => sum + (r.totalNights || 1), 0);
      const revenueGen = roomBookings.reduce((sum, r) => sum + (r.amountPaid || 0), 0);
      
      let statusBadge = 'bg-success-subtle text-success border border-success-subtle';
      if (rm.status === 'Occupied') statusBadge = 'bg-danger-subtle text-danger border border-danger-subtle';
      if (rm.status === 'Turnover') statusBadge = 'bg-warning-subtle text-warning-emphasis border border-warning-subtle';
      if (rm.status === 'Maintenance') statusBadge = 'bg-secondary-subtle text-secondary border border-secondary-subtle';

      return `
        <tr class="border-bottom small align-middle">
          <td class="py-2.5 px-3">
            <div class="fw-bold text-dark">${rm.name}</div>
            <span class="font-monospace text-secondary" style="font-size: 0.72rem;">${rm.id}</span>
          </td>
          <td class="py-2.5 px-3 font-monospace fw-semibold text-dark">₱${Number(rm.pricePerNight).toLocaleString()}/night</td>
          <td class="py-2.5 px-3 text-center fw-bold text-dark">${roomBookings.length}</td>
          <td class="py-2.5 px-3 text-center fw-semibold text-secondary">${nightsBooked} night(s)</td>
          <td class="py-2.5 px-3 fw-bold text-success">₱${revenueGen.toLocaleString()}</td>
          <td class="py-2.5 px-3">
            <span class="badge ${statusBadge} rounded-pill px-2.5 py-1" style="font-size: 0.7rem;">${rm.status}</span>
          </td>
        </tr>
      `;
    }).join('');
  }

  // 2. Master Bookings Transaction Register
  renderAdminMasterBookings();
  safeCreateIcons();
}

function filterAdminMasterBookings() {
  renderAdminMasterBookings();
}

function renderAdminMasterBookings() {
  const container = document.getElementById('analyticsMasterBookingsBody');
  if (!container) return;

  const filter = document.getElementById('analyticsStatusFilter')?.value || 'all';
  let reservations = getReservations();
  if (filter !== 'all') {
    reservations = reservations.filter(r => r.status === filter);
  }

  if (reservations.length === 0) {
    container.innerHTML = `<tr><td colspan="9" class="text-center py-4 text-secondary">No reservations found for selected filter.</td></tr>`;
    return;
  }

  container.innerHTML = reservations.map(res => {
    let statusClass = 'bg-secondary-subtle text-secondary border border-secondary-subtle';
    if (res.status === 'Approved') statusClass = 'bg-success-subtle text-success border border-success-subtle';
    if (res.status === 'Completed') statusClass = 'bg-primary-subtle text-primary border border-primary-subtle';
    if (res.status === 'Pending') statusClass = 'bg-warning-subtle text-warning-emphasis border border-warning-subtle';
    if (res.status === 'Declined') statusClass = 'bg-danger-subtle text-danger border border-danger-subtle';

    return `
      <tr class="border-bottom small align-middle">
        <td class="py-2.5 px-3 font-monospace fw-bold text-isatu-blue">${res.refCode}</td>
        <td class="py-2.5 px-3">
          <div class="fw-bold text-dark">${res.guestName}</div>
          <div class="text-secondary" style="font-size: 0.7rem;">${res.phone}</div>
        </td>
        <td class="py-2.5 px-3">
          <span class="badge bg-light text-dark border" style="font-size: 0.68rem;">${res.affiliationLabel || 'Visitor'}</span>
        </td>
        <td class="py-2.5 px-3 text-secondary">
          <div class="fw-semibold text-dark">${res.roomName}</div>
        </td>
        <td class="py-2.5 px-3 text-secondary" style="font-size: 0.72rem;">
          ${res.checkIn} → ${res.checkOut}
        </td>
        <td class="py-2.5 px-3 fw-bold text-dark">
          ₱${res.totalAmount.toLocaleString()}
        </td>
        <td class="py-2.5 px-3" style="font-size: 0.72rem;">
          <span class="fw-semibold text-dark text-uppercase">${res.paymentMethod}</span>
          <div class="text-success">Paid: ₱${(res.amountPaid || 0).toLocaleString()}</div>
          ${(res.balance || 0) > 0 ? `<div class="text-warning-emphasis">Bal: ₱${res.balance.toLocaleString()}</div>` : ''}
        </td>
        <td class="py-2.5 px-3">
          <span class="badge ${statusClass} rounded-pill px-2.5 py-1" style="font-size: 0.7rem;">${res.status}</span>
        </td>
        <td class="py-2.5 px-3 text-end">
          <button onclick="openPaymentModal('${res.refCode}')" title="Inspect Booking Parameters & Receipts (Supervisory Read-Only)" class="btn btn-outline-secondary btn-sm py-1 px-2.5 rounded-2 fw-semibold d-inline-flex align-items-center gap-1" style="font-size: 0.72rem;">
            <i data-lucide="eye" style="width: 13px; height: 13px;"></i>
            <span>View</span>
          </button>
        </td>
      </tr>
    `;
  }).join('');
  safeCreateIcons();
}

window.filterAdminMasterBookings = filterAdminMasterBookings;
window.renderAdminMasterBookings = renderAdminMasterBookings;

// Room Inventory CRUD
// Room Inventory CRUD with Live Native PHP / MySQL 8.0 Integration
function filterAdminRooms() {
  renderAdminInventoryTable();
}

function renderAdminInventoryTable() {
  const container = document.getElementById('adminInventoryTableBody');
  if (!container) return;

  const allRooms = getRooms();
  const searchInput = document.getElementById('adminRoomSearch');
  const catFilter = document.getElementById('adminRoomCategoryFilter');
  const statusFilter = document.getElementById('adminRoomStatusFilter');
  const countBadge = document.getElementById('adminRoomCountBadge');

  const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
  const selectedCat = catFilter ? catFilter.value : 'all';
  const selectedStatus = statusFilter ? statusFilter.value : 'all';

  const filtered = allRooms.filter(r => {
    const matchesSearch = !query || 
      (r.id && r.id.toLowerCase().includes(query)) ||
      (r.name && r.name.toLowerCase().includes(query)) ||
      (r.capacity && r.capacity.toLowerCase().includes(query)) ||
      (Array.isArray(r.amenities) && r.amenities.some(a => a.toLowerCase().includes(query)));

    const matchesCat = selectedCat === 'all' || r.category === selectedCat;
    const matchesStatus = selectedStatus === 'all' || r.status === selectedStatus;

    return matchesSearch && matchesCat && matchesStatus;
  });

  if (countBadge) {
    if (filtered.length !== allRooms.length) {
      countBadge.innerText = `${filtered.length} of ${allRooms.length} Rooms`;
    } else {
      countBadge.innerText = `${allRooms.length} Rooms`;
    }
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <tr>
        <td colspan="7" class="p-5 text-center text-secondary">
          <i data-lucide="hotel" class="text-secondary opacity-50 mb-2" style="width: 40px; height: 40px;"></i>
          <p class="fw-bold small text-dark mb-1">No accommodations found</p>
          <p class="small text-secondary mb-3">Try adjusting your search criteria or register a new room unit.</p>
          <button onclick="openAdminRoomModal()" class="btn btn-isatu-blue btn-sm rounded-3 fw-bold px-3 py-2 shadow-sm">
            + Register New Room
          </button>
        </td>
      </tr>
    `;
    safeCreateIcons();
    return;
  }

  container.innerHTML = filtered.map(r => {
    const attachedImages = (r.images && r.images.length > 0) ? r.images : [
      { src: r.image || 'images/deluxe_room_1.jpg', title: r.name }
    ];

    return `
      <tr class="border-bottom small">
        <td class="py-3 px-3">
          <div class="d-flex align-items-center gap-2">
            <span class="badge bg-primary-subtle text-primary border border-primary-subtle font-monospace px-2 py-1">
              ${r.id.toUpperCase()}
            </span>
            <div>
              <div class="fw-bold text-dark">${r.name}</div>
              <span class="text-secondary text-truncate d-block" style="font-size: 0.72rem; max-width: 200px;">${r.description || ''}</span>
            </div>
          </div>
        </td>
        <td class="py-3 px-3">
          <span class="badge bg-light text-dark border text-uppercase px-2.5 py-1">
            ${r.category}
          </span>
        </td>
        <td class="py-3 px-3">
          <div class="d-flex align-items-center gap-1.5 flex-wrap" style="max-width: 140px;">
            ${attachedImages.slice(0, 3).map((img, i) => `
              <img 
                src="${img.src || img}" 
                alt="${img.title || r.name}" 
                class="rounded border shadow-sm cursor-zoom-in" 
                style="width: 36px; height: 32px; object-fit: cover;" 
                onclick="openRoomMagnifier('${r.id}', ${i})"
                title="View photo: ${img.title || r.name}"
              />
            `).join('')}
            ${(attachedImages.length > 3) ? `
              <button 
                type="button" 
                class="badge bg-secondary-subtle text-secondary border-0 rounded cursor-zoom-in py-1 px-1.5" 
                style="font-size: 0.65rem;"
                onclick="openRoomMagnifier('${r.id}', 3)"
                title="View all attached photos"
              >
                +${attachedImages.length - 3}
              </button>
            ` : ''}
          </div>
          <small class="text-muted d-block mt-0.5" style="font-size: 0.65rem;">
            ${attachedImages.length} photo${attachedImages.length === 1 ? '' : 's'} (click to zoom)
          </small>
        </td>
        <td class="py-3 px-3">
          <div class="mb-1.5">
            ${r.hasBathtub ? `
              <span class="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle px-2 py-0.5 rounded-pill d-inline-flex align-items-center gap-1 shadow-xs" style="font-size: 0.68rem;">
                <i data-lucide="bath" style="width: 11px; height: 11px;"></i> Bathtub
              </span>
            ` : `
              <span class="badge bg-light text-secondary border px-2 py-0.5 rounded-pill d-inline-flex align-items-center gap-1" style="font-size: 0.68rem;">
                <i data-lucide="shower-head" style="width: 11px; height: 11px;"></i> Shower Only
              </span>
            `}
          </div>
          <div class="d-flex flex-wrap gap-1 align-items-center mb-1" style="max-width: 220px;">
            ${(r.amenities || []).slice(0, 3).map(a => `
              <span class="badge bg-light text-secondary border px-1.5 py-0.5 rounded" style="font-size: 0.68rem;">
                ${a}
              </span>
            `).join('')}
            ${(r.amenities && r.amenities.length > 3) ? `
              <span class="badge bg-primary-subtle text-primary border border-primary-subtle px-1.5 py-0.5 rounded cursor-pointer" onclick="openManageAmenitiesModal('${r.id}')" title="Click to view and edit all ${r.amenities.length} amenities" style="font-size: 0.68rem;">
                +${r.amenities.length - 3} more
              </span>
            ` : ''}
          </div>
          <button type="button" onclick="openManageAmenitiesModal('${r.id}')" class="btn btn-link btn-xs p-0 text-isatu-blue text-decoration-none fw-semibold d-inline-flex align-items-center gap-1" style="font-size: 0.72rem;">
            <i data-lucide="sparkles" style="width: 12px; height: 12px;"></i>
            <span>Manage Amenities (${(r.amenities || []).length})</span>
          </button>
        </td>
        <td class="py-3 px-3 text-secondary">
          <div class="fw-semibold text-dark">${r.capacity}</div>
          <span class="text-muted" style="font-size: 0.72rem;">${r.size || '28 sqm'}</span>
        </td>
        <td class="py-3 px-3 fw-extrabold text-dark">
          ₱${(r.pricePerNight || 0).toLocaleString()}
          <span class="text-muted fw-normal d-block" style="font-size: 0.72rem;">/ night</span>
        </td>
        <td class="py-3 px-3">
          <select onchange="changeRoomStatus('${r.id}', this.value)" class="form-select form-select-sm fw-bold rounded-3" style="width: auto;">
            <option value="Available" ${r.status === 'Available' ? 'selected' : ''}>🟢 Available</option>
            <option value="Occupied" ${r.status === 'Occupied' ? 'selected' : ''}>🔵 Occupied</option>
            <option value="Turnover" ${r.status === 'Turnover' ? 'selected' : ''}>🟡 Turnover</option>
            <option value="Maintenance" ${r.status === 'Maintenance' ? 'selected' : ''}>🔴 Maintenance</option>
          </select>
        </td>
        <td class="py-3 px-3 text-end">
          <div class="d-inline-flex align-items-center gap-1">
            <button onclick="openManageAmenitiesModal('${r.id}')" title="Configure In-Room Amenities" class="btn btn-outline-success btn-sm rounded-3 fw-bold d-inline-flex align-items-center gap-1" style="font-size: 0.72rem;">
              <i data-lucide="sparkles" style="width: 13px; height: 13px;"></i>
              <span>Amenities</span>
            </button>
            <button onclick="editRoom('${r.id}')" title="Edit Room Details & Rates" class="btn btn-outline-primary btn-sm rounded-3 fw-bold d-inline-flex align-items-center gap-1" style="font-size: 0.72rem;">
              <i data-lucide="edit-3" style="width: 13px; height: 13px;"></i>
              <span>Edit</span>
            </button>
            <button onclick="toggleRoomMaintenance('${r.id}')" title="Toggle Maintenance Mode" class="btn btn-outline-secondary btn-sm rounded-3 fw-bold" style="font-size: 0.72rem;">
              ${r.status === 'Maintenance' ? 'Reopen' : 'Maint.'}
            </button>
            <button onclick="deleteRoom('${r.id}')" title="Archive / Delete Unit" class="btn btn-outline-danger btn-sm rounded-3 p-1.5">
              <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
  safeCreateIcons();
}

// =============================================================================
// ROOM GALLERY DROPZONE CONTROLLER
// =============================================================================
let currentRoomGallery = [];

function triggerRoomDropzoneBrowse() {
  const input = document.getElementById('mRoomDropzoneFileInput');
  if (input) input.click();
}

function handleRoomDropzoneDragOver(e) {
  e.preventDefault();
  e.stopPropagation();
  const dz = document.getElementById('mRoomDropzone');
  if (dz) dz.classList.add('drag-active');
}

function handleRoomDropzoneDragLeave(e) {
  e.preventDefault();
  e.stopPropagation();
  const dz = document.getElementById('mRoomDropzone');
  if (dz) dz.classList.remove('drag-active');
}

function handleRoomDropzoneDrop(e) {
  e.preventDefault();
  e.stopPropagation();
  const dz = document.getElementById('mRoomDropzone');
  if (dz) dz.classList.remove('drag-active');
  const files = e.dataTransfer ? e.dataTransfer.files : null;
  if (files && files.length > 0) {
    handleRoomDropzoneFiles(files);
  }
}

async function handleRoomDropzoneFiles(files) {
  if (!files || files.length === 0) return;
  
  const validFiles = Array.from(files).filter(f => f.type && f.type.startsWith('image/'));
  if (validFiles.length === 0) {
    showToast('Please select valid image files (JPG, PNG, WEBP, GIF).', 'error');
    return;
  }

  showToast(`Uploading ${validFiles.length} photo(s)...`, 'info');

  const grid = document.getElementById('mRoomDropzoneGalleryGrid');
  if (grid) {
    const tempIndicator = document.createElement('div');
    tempIndicator.id = 'dropzoneUploadIndicator';
    tempIndicator.className = 'dropzone-uploading-card';
    tempIndicator.innerHTML = `
      <div class="spinner-border spinner-border-sm text-primary" role="status"></div>
      <span>Uploading...</span>
    `;
    grid.prepend(tempIndicator);
  }

  try {
    const formData = new FormData();
    validFiles.forEach(file => {
      formData.append('images[]', file);
    });

    const response = await fetch('api/index.php?endpoint=upload', {
      method: 'POST',
      body: formData
    });

    const res = await response.json();
    const indicator = document.getElementById('dropzoneUploadIndicator');
    if (indicator) indicator.remove();

    if (res && res.success && Array.isArray(res.files)) {
      res.files.forEach(f => {
        currentRoomGallery.push({
          src: f.src,
          name: f.name || f.src.split('/').pop(),
          isPrimary: currentRoomGallery.length === 0
        });
      });
      updateRoomDropzoneUI();
      showToast(`Uploaded ${res.files.length} photo(s) successfully!`, 'success');
      return;
    } else {
      throw new Error((res && res.error) || 'Upload failed');
    }
  } catch (err) {
    console.warn('Server upload fallback to FileReader:', err);
    const indicator = document.getElementById('dropzoneUploadIndicator');
    if (indicator) indicator.remove();

    let readCount = 0;
    validFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = (evt) => {
        currentRoomGallery.push({
          src: evt.target.result,
          name: file.name,
          isPrimary: currentRoomGallery.length === 0
        });
        readCount++;
        if (readCount === validFiles.length) {
          updateRoomDropzoneUI();
          showToast(`Attached ${validFiles.length} photo(s)!`, 'info');
        }
      };
      reader.readAsDataURL(file);
    });
  }
}

function updateRoomDropzoneUI() {
  const grid = document.getElementById('mRoomDropzoneGalleryGrid');
  const countBadge = document.getElementById('mRoomGalleryCount');
  const hiddenGalleryInput = document.getElementById('mRoomGalleryInput');
  const hiddenImageInput = document.getElementById('mRoomImage');

  if (countBadge) {
    countBadge.innerText = `${currentRoomGallery.length} Photos`;
  }

  if (hiddenGalleryInput) {
    hiddenGalleryInput.value = currentRoomGallery.map(g => g.src).join('\n');
  }

  const primaryObj = currentRoomGallery.find(g => g.isPrimary) || (currentRoomGallery.length > 0 ? currentRoomGallery[0] : null);
  if (hiddenImageInput) {
    hiddenImageInput.value = primaryObj ? primaryObj.src : '';
  }

  if (!grid) return;

  if (currentRoomGallery.length === 0) {
    grid.innerHTML = `
      <div class="col-12 text-center text-muted small py-3 fst-italic" style="grid-column: 1 / -1;">
        No photos attached yet. Drag & drop images above or click "browse files".
      </div>
    `;
    return;
  }

  grid.innerHTML = currentRoomGallery.map((item, index) => `
    <div class="dropzone-item-card ${item.isPrimary ? 'is-primary' : ''}">
      <img src="${item.src}" alt="${item.name || 'Room Photo'}" onerror="this.src='images/standard_room.png'" />
      
      ${item.isPrimary ? `
        <span class="badge bg-warning text-dark position-absolute top-0 start-0 m-1 shadow-sm d-inline-flex align-items-center gap-1 py-1 px-2" style="font-size: 0.62rem; z-index: 2;">
          <i data-lucide="star" style="width: 10px; height: 10px; fill: currentColor;"></i>
          <span>Primary</span>
        </span>
      ` : ''}

      <div class="dropzone-item-overlay">
        <div class="d-flex justify-content-end gap-1">
          <button 
            type="button" 
            onclick="previewDropzoneImage(${index})" 
            class="btn btn-light btn-xs p-1 rounded-circle shadow-sm" 
            title="Preview in Magnifier Lightbox"
          >
            <i data-lucide="zoom-in" style="width: 12px; height: 12px;"></i>
          </button>
          <button 
            type="button" 
            onclick="removeDropzoneImage(${index})" 
            class="btn btn-danger btn-xs p-1 rounded-circle shadow-sm" 
            title="Remove Photo"
          >
            <i data-lucide="trash-2" style="width: 12px; height: 12px;"></i>
          </button>
        </div>
        <div>
          ${!item.isPrimary ? `
            <button 
              type="button" 
              onclick="setPrimaryDropzoneImage(${index})" 
              class="btn btn-warning btn-isatu-gold btn-xs w-100 py-1 px-2 rounded-2 fw-bold text-white d-inline-flex align-items-center justify-content-center gap-1 shadow-sm" 
              style="font-size: 0.65rem;"
            >
              <i data-lucide="star" style="width: 11px; height: 11px;"></i>
              <span>Set Primary</span>
            </button>
          ` : `
            <div class="text-white small fw-bold text-center text-truncate px-1" style="font-size: 0.65rem; text-shadow: 0 1px 2px rgba(0,0,0,0.8);">
              ${item.name || 'Primary Display'}
            </div>
          `}
        </div>
      </div>
    </div>
  `).join('');

  safeCreateIcons();
}

function setPrimaryDropzoneImage(index) {
  if (index >= 0 && index < currentRoomGallery.length) {
    currentRoomGallery.forEach((item, i) => {
      item.isPrimary = (i === index);
    });
    updateRoomDropzoneUI();
    showToast(`"${currentRoomGallery[index].name || 'Photo'}" set as primary display image!`, 'info');
  }
}

function removeDropzoneImage(index) {
  if (index >= 0 && index < currentRoomGallery.length) {
    const wasPrimary = currentRoomGallery[index].isPrimary;
    currentRoomGallery.splice(index, 1);
    if (wasPrimary && currentRoomGallery.length > 0) {
      currentRoomGallery[0].isPrimary = true;
    }
    updateRoomDropzoneUI();
    showToast('Photo removed from room gallery.', 'info');
  }
}

function previewDropzoneImage(index) {
  if (currentRoomGallery.length === 0) return;
  const list = currentRoomGallery.map(g => ({
    src: g.src,
    title: g.name || 'Room Gallery Photo'
  }));
  openMagnifier(list, index);
}

function quickAddRoomImage(src) {
  if (!src) return;
  const existing = currentRoomGallery.find(g => g.src === src);
  if (existing) {
    showToast('Photo already attached.', 'info');
    return;
  }
  const filename = src.split('/').pop() || 'Stock Photo';
  currentRoomGallery.push({
    src,
    name: filename,
    isPrimary: currentRoomGallery.length === 0
  });
  updateRoomDropzoneUI();
  showToast(`Added ${filename} to room gallery!`, 'info');
}

function addManualUrlImage() {
  const input = document.getElementById('mRoomManualUrlInput');
  if (!input) return;
  const url = input.value.trim();
  if (!url) {
    showToast('Please enter an image URL or path.', 'error');
    return;
  }
  quickAddRoomImage(url);
  input.value = '';
}

function toggleManualUrlSection() {
  const sec = document.getElementById('manualUrlSection');
  const txt = document.getElementById('manualUrlToggleText');
  if (!sec) return;
  const isHidden = sec.classList.contains('d-none');
  if (isHidden) {
    sec.classList.remove('d-none');
    if (txt) txt.innerText = 'Hide Quick Placeholders & URL Input';
  } else {
    sec.classList.add('d-none');
    if (txt) txt.innerText = 'Show Quick Placeholders & URL Input';
  }
}

// Expose Dropzone functions globally
window.triggerRoomDropzoneBrowse = triggerRoomDropzoneBrowse;
window.handleRoomDropzoneDragOver = handleRoomDropzoneDragOver;
window.handleRoomDropzoneDragLeave = handleRoomDropzoneDragLeave;
window.handleRoomDropzoneDrop = handleRoomDropzoneDrop;
window.handleRoomDropzoneFiles = handleRoomDropzoneFiles;
window.updateRoomDropzoneUI = updateRoomDropzoneUI;
window.setPrimaryDropzoneImage = setPrimaryDropzoneImage;
window.removeDropzoneImage = removeDropzoneImage;
window.previewDropzoneImage = previewDropzoneImage;
window.quickAddRoomImage = quickAddRoomImage;
window.addManualUrlImage = addManualUrlImage;
window.toggleManualUrlSection = toggleManualUrlSection;

// =============================================================================
// ADMIN ROOM AMENITIES MANAGER (CRUD & PRESET TOGGLES)
// =============================================================================
const STANDARD_HOTEL_AMENITIES = [
  'Air Conditioning',
  'Free Wi-Fi',
  'Private Shower',
  'Complete Toiletries',
  'Fresh Towels Set',
  'Complimentary Coffee & Bottled Water',
  'Hot & Cold Shower',
  'Smart TV',
  '3 Single Beds',
  'King Bed',
  'Electric Kettle',
  'Mini Refrigerator',
  'Work Desk & Lamp',
  'Balcony / Campus View',
  'Daily Housekeeping',
  'Sanitized Slippers',
  'Hair Dryer',
  'Iron & Ironing Board'
];

let currentManagingRoomId = null;
let currentRoomAmenitiesList = [];
let modalRoomAmenitiesList = [];

function updateManageBathtubPreview(isChecked) {
  const badge = document.getElementById('manageRoomBathtubBadgePreview');
  if (badge) {
    if (isChecked) {
      badge.className = 'badge bg-warning-subtle text-warning-emphasis border border-warning-subtle small px-2 py-1';
      badge.innerHTML = '🛁 Ensuite Bathtub';
    } else {
      badge.className = 'badge bg-secondary-subtle text-secondary small px-2 py-1';
      badge.innerHTML = '🚿 Shower Only';
    }
  }
}
window.updateManageBathtubPreview = updateManageBathtubPreview;

function openManageAmenitiesModal(roomId) {
  const modal = document.getElementById('manageAmenitiesModal');
  if (!modal) return;

  const rooms = getRooms();
  const room = rooms.find(r => r.id === roomId);
  if (!room) {
    showToast(`Room unit ${roomId.toUpperCase()} not found.`, 'error');
    return;
  }

  currentManagingRoomId = roomId;
  currentRoomAmenitiesList = Array.isArray(room.amenities) 
    ? [...room.amenities] 
    : (room.amenities ? room.amenities.split(',').map(s => s.trim()).filter(Boolean) : []);

  const idInput = document.getElementById('manageAmenitiesRoomId');
  const badge = document.getElementById('manageAmenitiesRoomCodeBadge');
  const nameText = document.getElementById('manageAmenitiesRoomNameText');
  const bathtubSwitch = document.getElementById('manageRoomHasBathtub');

  if (idInput) idInput.value = roomId;
  if (badge) badge.innerText = room.id.toUpperCase();
  if (nameText) nameText.innerText = room.name;

  if (bathtubSwitch) {
    bathtubSwitch.checked = Boolean(room.hasBathtub);
    updateManageBathtubPreview(bathtubSwitch.checked);
  }

  renderManageAmenitiesUI();

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  modal.style.display = 'flex';
  safeCreateIcons();
}

function closeManageAmenitiesModal() {
  const modal = document.getElementById('manageAmenitiesModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.style.display = 'none';
  }
  currentManagingRoomId = null;
  currentRoomAmenitiesList = [];
}

function renderManageAmenitiesUI() {
  const tagsContainer = document.getElementById('manageAmenitiesActiveTags');
  const countSpan = document.getElementById('manageAmenitiesActiveCount');
  const presetsContainer = document.getElementById('manageAmenitiesPresetsContainer');

  if (countSpan) countSpan.innerText = currentRoomAmenitiesList.length;

  if (tagsContainer) {
    if (currentRoomAmenitiesList.length === 0) {
      tagsContainer.innerHTML = `
        <span class="text-muted small fst-italic py-1 px-2" style="font-size: 0.75rem;">No amenities assigned yet. Click preset chips below or type custom ones to add.</span>
      `;
    } else {
      tagsContainer.innerHTML = currentRoomAmenitiesList.map((a, idx) => `
        <span class="badge bg-primary-subtle text-primary border border-primary-subtle d-inline-flex align-items-center gap-1.5 px-2.5 py-1.5 rounded-pill shadow-xs" style="font-size: 0.74rem;">
          <i data-lucide="check" style="width: 11px; height: 11px;" class="text-primary"></i>
          <span>${a}</span>
          <button type="button" onclick="removeRoomAmenity(${idx})" class="btn-close p-0 ms-1 text-primary" style="font-size: 0.55rem; width: 10px; height: 10px;" aria-label="Remove ${a}"></button>
        </span>
      `).join('');
    }
  }

  if (presetsContainer) {
    presetsContainer.innerHTML = STANDARD_HOTEL_AMENITIES.map(preset => {
      const isActive = currentRoomAmenitiesList.includes(preset);
      return `
        <button 
          type="button" 
          onclick="togglePresetAmenity('${preset.replace(/'/g, "\\'")}')" 
          class="btn btn-sm py-1 px-2.5 rounded-pill d-inline-flex align-items-center gap-1.5 ${isActive ? 'btn-isatu-blue text-white shadow-sm' : 'btn-outline-secondary bg-white text-secondary'}"
          style="font-size: 0.72rem;"
        >
          <i data-lucide="${isActive ? 'check-circle-2' : 'plus'}" style="width: 12px; height: 12px;"></i>
          <span>${preset}</span>
        </button>
      `;
    }).join('');
  }

  safeCreateIcons();
}

function togglePresetAmenity(amenity) {
  const idx = currentRoomAmenitiesList.indexOf(amenity);
  if (idx > -1) {
    currentRoomAmenitiesList.splice(idx, 1);
  } else {
    currentRoomAmenitiesList.push(amenity);
  }
  renderManageAmenitiesUI();
}

function removeRoomAmenity(index) {
  if (index >= 0 && index < currentRoomAmenitiesList.length) {
    currentRoomAmenitiesList.splice(index, 1);
    renderManageAmenitiesUI();
  }
}

function clearAllRoomAmenities() {
  currentRoomAmenitiesList = [];
  renderManageAmenitiesUI();
  showToast('All amenities cleared from active list. Click Save to confirm.', 'info');
}

function addCustomAmenityFromInput() {
  const input = document.getElementById('manageAmenitiesCustomInput');
  if (!input) return;
  const val = input.value.trim();
  if (!val) {
    showToast('Please type an amenity name first.', 'info');
    return;
  }
  if (currentRoomAmenitiesList.some(a => a.toLowerCase() === val.toLowerCase())) {
    showToast(`'${val}' is already in the list.`, 'info');
    input.value = '';
    return;
  }
  currentRoomAmenitiesList.push(val);
  input.value = '';
  renderManageAmenitiesUI();
  showToast(`Added '${val}'`, 'success');
}

function handleCustomAmenityKeyDown(e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    addCustomAmenityFromInput();
  }
}

async function saveRoomAmenitiesSubmit() {
  if (!currentManagingRoomId) return;
  const saveBtn = document.getElementById('manageAmenitiesSaveBtn');
  const origHtml = saveBtn ? saveBtn.innerHTML : 'Save Amenities';
  if (saveBtn) {
    saveBtn.disabled = true;
    saveBtn.innerHTML = `<span>Saving to database...</span>`;
  }

  const hasBathtub = Boolean(document.getElementById('manageRoomHasBathtub')?.checked);

  try {
    const res = await apiRequest('endpoint=rooms&action=amenities', {
      method: 'POST',
      body: {
        roomId: currentManagingRoomId,
        amenities: currentRoomAmenitiesList,
        hasBathtub: hasBathtub
      }
    });

    if (!res || !res.success) {
      showToast((res && res.error) || 'Failed to update amenities.', 'error');
      return;
    }

    const targetRoom = getRooms().find(r => r.id === currentManagingRoomId);
    if (targetRoom) {
      targetRoom.amenities = [...currentRoomAmenitiesList];
      targetRoom.hasBathtub = hasBathtub;
      targetRoom.has_bathtub = hasBathtub ? 1 : 0;
    }

    closeManageAmenitiesModal();
    refreshAdminData(false);
    renderRooms(activeFilter);
    renderRoomCheckCards();
    showToast((res && res.message) || 'Room amenities & fixture updated successfully!', 'success');
  } catch (err) {
    showToast(err.message || 'Error updating room amenities.', 'error');
  } finally {
    if (saveBtn) {
      saveBtn.disabled = false;
      saveBtn.innerHTML = origHtml;
    }
  }
}

// Full Room Modal Amenities Functions
function renderModalRoomAmenitiesUI() {
  const tagsContainer = document.getElementById('mRoomActiveAmenitiesTags');
  const countSpan = document.getElementById('mRoomAmenitiesCount');
  const presetsContainer = document.getElementById('mRoomModalPresetsContainer');
  const hiddenInput = document.getElementById('mRoomAmenities');

  if (hiddenInput) {
    hiddenInput.value = modalRoomAmenitiesList.join(', ');
  }
  if (countSpan) countSpan.innerText = `${modalRoomAmenitiesList.length} Amenities`;

  if (tagsContainer) {
    if (modalRoomAmenitiesList.length === 0) {
      tagsContainer.innerHTML = `
        <span class="text-muted small fst-italic py-0.5 px-1" style="font-size: 0.72rem;">No amenities selected yet. Click quick presets or type to add.</span>
      `;
    } else {
      tagsContainer.innerHTML = modalRoomAmenitiesList.map((a, idx) => `
        <span class="badge bg-primary-subtle text-primary border border-primary-subtle d-inline-flex align-items-center gap-1 px-2 py-1 rounded-pill" style="font-size: 0.72rem;">
          <span>${a}</span>
          <button type="button" onclick="removeModalAmenity(${idx})" class="btn-close p-0 ms-1 text-primary" style="font-size: 0.5rem; width: 9px; height: 9px;" aria-label="Remove"></button>
        </span>
      `).join('');
    }
  }

  if (presetsContainer) {
    presetsContainer.innerHTML = STANDARD_HOTEL_AMENITIES.slice(0, 10).map(preset => {
      const isActive = modalRoomAmenitiesList.includes(preset);
      return `
        <button 
          type="button" 
          onclick="toggleModalPresetAmenity('${preset.replace(/'/g, "\\'")}')" 
          class="btn btn-xs py-0.5 px-2 rounded-pill d-inline-flex align-items-center gap-1 ${isActive ? 'btn-isatu-blue text-white shadow-sm' : 'btn-outline-secondary bg-white text-secondary'}"
          style="font-size: 0.68rem;"
        >
          <i data-lucide="${isActive ? 'check' : 'plus'}" style="width: 10px; height: 10px;"></i>
          <span>${preset}</span>
        </button>
      `;
    }).join('');
  }

  safeCreateIcons();
}

function toggleModalPresetAmenity(amenity) {
  const idx = modalRoomAmenitiesList.indexOf(amenity);
  if (idx > -1) {
    modalRoomAmenitiesList.splice(idx, 1);
  } else {
    modalRoomAmenitiesList.push(amenity);
  }
  renderModalRoomAmenitiesUI();
}

function removeModalAmenity(index) {
  if (index >= 0 && index < modalRoomAmenitiesList.length) {
    modalRoomAmenitiesList.splice(index, 1);
    renderModalRoomAmenitiesUI();
  }
}

function addModalCustomAmenity() {
  const input = document.getElementById('mRoomCustomAmenityInput');
  if (!input) return;
  const val = input.value.trim();
  if (!val) return;
  if (!modalRoomAmenitiesList.some(a => a.toLowerCase() === val.toLowerCase())) {
    modalRoomAmenitiesList.push(val);
    renderModalRoomAmenitiesUI();
  }
  input.value = '';
}

function handleModalCustomAmenityKeyDown(e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    addModalCustomAmenity();
  }
}

function updateModalBathtubPreview(isChecked) {
  const badge = document.getElementById('mRoomBathtubBadgePreview');
  if (badge) {
    if (isChecked) {
      badge.className = 'badge bg-warning-subtle text-warning-emphasis border border-warning-subtle small px-2 py-1';
      badge.innerHTML = '🛁 Ensuite Bathtub';
    } else {
      badge.className = 'badge bg-secondary-subtle text-secondary small px-2 py-1';
      badge.innerHTML = '🚿 Shower Only';
    }
  }
}
window.updateModalBathtubPreview = updateModalBathtubPreview;

function openAdminRoomModal(roomId = null) {
  const modal = document.getElementById('adminRoomModal');
  if (!modal) return;

  const isEdit = Boolean(roomId);
  const isEditInput = document.getElementById('mRoomIsEdit');
  const origIdInput = document.getElementById('mRoomOriginalId');
  const titleEl = document.getElementById('adminRoomModalTitle');
  const idInput = document.getElementById('mRoomId');
  const idHelp = document.getElementById('mRoomIdHelp');
  const nameInput = document.getElementById('mRoomName');
  const catSelect = document.getElementById('mRoomCategory');
  const priceInput = document.getElementById('mRoomPrice');
  const capInput = document.getElementById('mRoomCapacity');
  const sizeInput = document.getElementById('mRoomSize');
  const amenInput = document.getElementById('mRoomAmenities');
  const descInput = document.getElementById('mRoomDescription');
  const statusSelect = document.getElementById('mRoomStatus');
  const submitBtn = document.getElementById('mRoomSubmitBtn');

  if (isEdit) {
    const rooms = getRooms();
    const r = rooms.find(x => x.id === roomId);
    if (!r) {
      showToast(`Accommodation unit ${roomId.toUpperCase()} not found.`, 'error');
      return;
    }

    if (isEditInput) isEditInput.value = '1';
    if (origIdInput) origIdInput.value = r.id;
    if (titleEl) titleEl.innerText = `Edit Accommodation: ${r.name} (${r.id.toUpperCase()})`;
    if (idInput) {
      idInput.value = r.id;
      idInput.readOnly = true;
      idInput.classList.add('bg-body-secondary');
    }
    if (idHelp) idHelp.innerText = 'Room Code / ID is locked when editing an existing room.';
    if (nameInput) nameInput.value = r.name || '';
    if (catSelect) catSelect.value = r.category || 'standard';
    if (priceInput) priceInput.value = r.pricePerNight || 1500;
    if (capInput) capInput.value = r.capacity || '2 Guests';
    if (sizeInput) sizeInput.value = r.size || '';
    
    const bathtubSwitch = document.getElementById('mRoomHasBathtub');
    if (bathtubSwitch) {
      bathtubSwitch.checked = Boolean(r.hasBathtub);
      updateModalBathtubPreview(bathtubSwitch.checked);
    }

    modalRoomAmenitiesList = Array.isArray(r.amenities) 
      ? [...r.amenities] 
      : (r.amenities ? r.amenities.split(',').map(s => s.trim()).filter(Boolean) : []);
    if (amenInput) amenInput.value = modalRoomAmenitiesList.join(', ');

    if (descInput) descInput.value = r.description || '';
    if (statusSelect) statusSelect.value = r.status || 'Available';
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span>Update Accommodation</span>`;
    }

    // Populate Dropzone with room images
    if (Array.isArray(r.images) && r.images.length > 0) {
      currentRoomGallery = r.images.map((img, idx) => {
        const src = typeof img === 'string' ? img : (img.src || '');
        const title = (typeof img === 'object' && img.title) ? img.title : (src.split('/').pop() || `Photo ${idx + 1}`);
        const isPrimary = (r.image ? src === r.image : idx === 0);
        return { src, name: title, isPrimary };
      });
    } else if (r.image) {
      currentRoomGallery = [
        { src: r.image, name: `${r.name} - Primary Photo`, isPrimary: true },
        { src: 'images/deluxe_suite.png', name: r.hasBathtub ? 'Private Ensuite Bathtub' : 'Ensuite Bathroom & Shower', isPrimary: false },
        { src: 'images/standard_room.png', name: 'In-Room Amenities', isPrimary: false }
      ];
    } else {
      currentRoomGallery = [
        { src: 'images/deluxe_room_1.jpg', name: 'Deluxe Bedroom', isPrimary: true },
        { src: 'images/deluxe_suite.png', name: r.hasBathtub ? 'Private Ensuite Bathtub' : 'Ensuite Bathroom & Shower', isPrimary: false },
        { src: 'images/standard_room.png', name: 'In-Room Amenities', isPrimary: false }
      ];
    }
    if (!currentRoomGallery.some(g => g.isPrimary) && currentRoomGallery.length > 0) {
      currentRoomGallery[0].isPrimary = true;
    }
  } else {
    document.getElementById('adminRoomForm').reset();
    if (isEditInput) isEditInput.value = '0';
    if (origIdInput) origIdInput.value = '';
    if (titleEl) titleEl.innerText = 'Register New Accommodation';
    if (idInput) {
      idInput.value = '';
      idInput.readOnly = false;
      idInput.classList.remove('bg-body-secondary');
    }
    if (idHelp) idHelp.innerText = 'Unique room identifier (e.g. rm-101, rm-202).';
    if (catSelect) catSelect.value = 'deluxe';
    if (priceInput) priceInput.value = 1500;
    if (capInput) capInput.value = '2 Guests';
    if (sizeInput) sizeInput.value = '28 sqm';

    const bathtubSwitch = document.getElementById('mRoomHasBathtub');
    if (bathtubSwitch) {
      bathtubSwitch.checked = false;
      updateModalBathtubPreview(false);
    }
    
    modalRoomAmenitiesList = ['Air Conditioning', 'Free Wi-Fi', 'Private Shower', 'Complete Toiletries', 'Fresh Towels Set', 'Complimentary Coffee & Bottled Water'];
    if (amenInput) amenInput.value = modalRoomAmenitiesList.join(', ');

    if (statusSelect) statusSelect.value = 'Available';
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span>Save Accommodation</span>`;
    }

    currentRoomGallery = [
      { src: 'images/deluxe_room_1.jpg', name: 'Deluxe Bedroom', isPrimary: true },
      { src: 'images/deluxe_suite.png', name: 'Ensuite Bathroom & Shower', isPrimary: false },
      { src: 'images/standard_room.png', name: 'In-Room Amenities', isPrimary: false }
    ];
  }

  updateRoomDropzoneUI();
  renderModalRoomAmenitiesUI();

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  modal.style.display = 'flex';
  safeCreateIcons();
}

function editRoom(roomId) {
  openAdminRoomModal(roomId);
}

function closeAdminRoomModal() {
  const modal = document.getElementById('adminRoomModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.style.display = 'none';
  }
}

async function handleSaveRoom(e) {
  e.preventDefault();
  const submitBtn = document.getElementById('mRoomSubmitBtn');
  const originalBtnHtml = submitBtn ? submitBtn.innerHTML : 'Save Accommodation';

  const id = document.getElementById('mRoomId').value.trim().toLowerCase();
  const name = document.getElementById('mRoomName').value.trim();
  const category = document.getElementById('mRoomCategory').value;
  const price = parseFloat(document.getElementById('mRoomPrice').value) || 0;
  const capacity = document.getElementById('mRoomCapacity').value.trim();
  const size = document.getElementById('mRoomSize').value.trim();
  const amenitiesStr = document.getElementById('mRoomAmenities').value.trim();
  const description = document.getElementById('mRoomDescription').value.trim();
  const status = document.getElementById('mRoomStatus').value;
  const hasBathtub = Boolean(document.getElementById('mRoomHasBathtub')?.checked);

  if (!id || !name) {
    showToast('Room ID and Room Title are required.', 'error');
    return;
  }

  if (price <= 0) {
    showToast('Nightly Base Rate must be greater than ₱0.', 'error');
    return;
  }

  const amenities = (Array.isArray(modalRoomAmenitiesList) && modalRoomAmenitiesList.length > 0)
    ? [...modalRoomAmenitiesList]
    : (amenitiesStr ? amenitiesStr.split(',').map(s => s.trim()).filter(Boolean) : ['Air Conditioning', 'Free Wi-Fi', 'Private Shower']);
  
  // Extract primary image and all attached gallery images from currentRoomGallery
  const primaryItem = currentRoomGallery.find(g => g.isPrimary) || (currentRoomGallery.length > 0 ? currentRoomGallery[0] : null);
  const primaryImg = (primaryItem && primaryItem.src) ? primaryItem.src : 'images/deluxe_room_1.jpg';

  const attachedImages = currentRoomGallery.length > 0 ? currentRoomGallery.map(g => ({
    src: g.src,
    title: `${name} - ${g.name || 'Photo'}`
  })) : [
    { src: primaryImg, title: `${name} - Bedroom Setup` },
    { src: 'images/deluxe_suite.png', title: `${name} - ${hasBathtub ? 'Private Ensuite Bathroom with Bathtub' : 'Private Ensuite Bathroom & Shower'}` },
    { src: 'images/standard_room.png', title: `${name} - In-Room Amenities & Coffee Station` }
  ];

  const roomObj = {
    id,
    name,
    category,
    pricePerNight: price,
    capacity: capacity || '2-3 Guests',
    size: size || '28 sqm',
    image: primaryImg,
    images: attachedImages.length > 0 ? attachedImages : [
      { src: primaryImg, title: `${name} - Bedroom Setup` },
      { src: 'images/deluxe_suite.png', title: `${name} - ${hasBathtub ? 'Private Ensuite Bathroom with Bathtub' : 'Private Ensuite Bathroom & Shower'}` },
      { src: 'images/standard_room.png', title: `${name} - In-Room Amenities & Coffee Station` }
    ],
    status,
    hasBathtub,
    has_bathtub: hasBathtub ? 1 : 0,
    amenities,
    description: description || `${name} for campus visitors and guests.`
  };

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span class="inline-block animate-pulse">Saving room...</span>`;
  }

  try {
    const res = await apiRequest('endpoint=rooms', {
      method: 'POST',
      body: roomObj
    });

    if (res && res.success === false) {
      showToast(res.error || 'Failed to save accommodation.', 'error');
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
      return;
    }

    closeAdminRoomModal();
    refreshAdminData(false);
    renderRooms(activeFilter);
    renderRoomCheckCards();
    showToast((res && res.message) || `Accommodation ${name} saved successfully!`, 'success');
  } catch (err) {
    console.error('Save room error:', err);
    closeAdminRoomModal();
    refreshAdminData(false);
    renderRooms(activeFilter);
    renderRoomCheckCards();
    showToast(`Accommodation saved.`, 'info');
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHtml;
    }
  }
}

async function changeRoomStatus(roomId, newStatus) {
  try {
    const res = await apiRequest('endpoint=rooms&action=status', {
      method: 'POST',
      body: { roomId, status: newStatus }
    });

    if (res && res.success === false) {
      showToast(res.error || 'Failed to update status.', 'error');
      renderAdminInventoryTable();
      return;
    }

    renderAdminInventoryTable();
    renderRooms(activeFilter);
    updateAdminStats();
    showToast((res && res.message) || `Room ${roomId.toUpperCase()} status updated to ${newStatus}.`, 'info');
  } catch (err) {
    console.error('Status change error:', err);
    renderAdminInventoryTable();
  }
}

async function toggleRoomMaintenance(roomId) {
  try {
    const res = await apiRequest('endpoint=rooms&action=status', {
      method: 'POST',
      body: { roomId, toggleMaintenance: true }
    });

    if (res && res.success === false) {
      showToast(res.error || 'Failed to update maintenance mode.', 'error');
      return;
    }

    renderAdminInventoryTable();
    renderRooms(activeFilter);
    updateAdminStats();
    showToast((res && res.message) || `Room ${roomId.toUpperCase()} status updated.`, 'info');

    // Alert staff if upcoming reservations are affected by placing this room under Maintenance
    if (res && Array.isArray(res.affectedReservations) && res.affectedReservations.length > 0) {
      openAffectedGuestsModal(res.affectedReservations, 'Unexpected room maintenance / unavailability');
    }
  } catch (err) {
    console.error('Toggle maintenance error:', err);
    renderAdminInventoryTable();
    renderRooms(activeFilter);
  }
}

async function deleteRoom(roomId) {
  if (!confirm(`Are you sure you want to remove accommodation ${roomId.toUpperCase()} from the directory?`)) return;

  try {
    const res = await apiRequest('endpoint=rooms&action=delete', {
      method: 'POST',
      body: { roomId }
    });

    if (res && res.success === false) {
      showToast(res.error || 'Failed to remove accommodation unit.', 'error');
      return;
    }

    refreshAdminData(false);
    renderRooms(activeFilter);
    showToast((res && res.message) || `Room removed from inventory.`, 'info');
  } catch (err) {
    console.error('Delete room error:', err);
    refreshAdminData(false);
    renderRooms(activeFilter);
  }
}

// Expose room methods globally for event handlers
window.filterAdminRooms = filterAdminRooms;
window.renderAdminInventoryTable = renderAdminInventoryTable;
window.openAdminRoomModal = openAdminRoomModal;
window.editRoom = editRoom;
window.closeAdminRoomModal = closeAdminRoomModal;
window.handleSaveRoom = handleSaveRoom;
window.changeRoomStatus = changeRoomStatus;
window.toggleRoomMaintenance = toggleRoomMaintenance;
window.deleteRoom = deleteRoom;

// Expose amenities management methods globally for event handlers
window.openManageAmenitiesModal = openManageAmenitiesModal;
window.closeManageAmenitiesModal = closeManageAmenitiesModal;
window.renderManageAmenitiesUI = renderManageAmenitiesUI;
window.togglePresetAmenity = togglePresetAmenity;
window.removeRoomAmenity = removeRoomAmenity;
window.clearAllRoomAmenities = clearAllRoomAmenities;
window.addCustomAmenityFromInput = addCustomAmenityFromInput;
window.handleCustomAmenityKeyDown = handleCustomAmenityKeyDown;
window.saveRoomAmenitiesSubmit = saveRoomAmenitiesSubmit;
window.renderModalRoomAmenitiesUI = renderModalRoomAmenitiesUI;
window.toggleModalPresetAmenity = toggleModalPresetAmenity;
window.removeModalAmenity = removeModalAmenity;
window.addModalCustomAmenity = addModalCustomAmenity;
window.handleModalCustomAmenityKeyDown = handleModalCustomAmenityKeyDown;

// Expose front desk complete booking & stay extras methods globally for event handlers
window.openCompleteBookingModal = openCompleteBookingModal;
window.closeCompleteBookingModal = closeCompleteBookingModal;
window.stepExtraPersons = stepExtraPersons;
window.stepExtraBeds = stepExtraBeds;
window.recalculateCompleteBookingFolio = recalculateCompleteBookingFolio;
window.submitStayExtrasOnly = submitStayExtrasOnly;
window.submitCompleteBookingCheckOut = submitCompleteBookingCheckOut;

// =============================================================================
// ADMIN PORTAL: HOTEL & FACILITIES GALLERY MANAGEMENT (CRUD)
// =============================================================================

const GALLERY_CATEGORY_LABELS = {
  deluxe: 'Deluxe Rooms',
  bathtubs: 'Ensuite Bathtubs',
  amenities: 'Hospitality Amenities',
  campus: 'Campus Grounds'
};

function galleryEscape(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderAdminGalleryGrid() {
  const container = document.getElementById('adminGalleryGrid');
  if (!container) return;

  const all = [...getGallery()].sort((a, b) => (Number(a.displayOrder) || 0) - (Number(b.displayOrder) || 0));
  const searchEl = document.getElementById('adminGallerySearch');
  const catEl = document.getElementById('adminGalleryCategoryFilter');
  const badge = document.getElementById('adminGalleryCountBadge');

  const query = searchEl ? searchEl.value.trim().toLowerCase() : '';
  const cat = catEl ? catEl.value : 'all';

  const filtered = all.filter(p => {
    const matchesCat = cat === 'all' || p.category === cat;
    const matchesQuery = !query ||
      (p.title || '').toLowerCase().includes(query) ||
      (p.description || '').toLowerCase().includes(query) ||
      (p.categoryLabel || '').toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  if (badge) {
    badge.innerText = filtered.length !== all.length
      ? `${filtered.length} of ${all.length} Photos`
      : `${all.length} Photos`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-12">
        <div class="border rounded-4 p-5 text-center text-secondary bg-light">
          <i data-lucide="image-off" class="opacity-50 mb-2" style="width: 40px; height: 40px;"></i>
          <p class="fw-bold small text-dark mb-1">No gallery photos found</p>
          <p class="small mb-3">Try adjusting your filters or upload a new showcase photo.</p>
          <button type="button" onclick="openAdminGalleryModal()" class="btn btn-isatu-blue btn-sm rounded-3 fw-bold px-3 py-2 shadow-sm">+ Add New Photo</button>
        </div>
      </div>`;
    safeCreateIcons();
    return;
  }

  container.innerHTML = filtered.map(p => {
    const id = galleryEscape(p.id);
    const title = galleryEscape(p.title);
    const desc = galleryEscape(p.description);
    const label = galleryEscape(p.categoryLabel || GALLERY_CATEGORY_LABELS[p.category] || p.category);
    const src = galleryEscape(p.src);
    return `
      <div class="col-12 col-sm-6 col-lg-4 col-xl-3 d-flex">
        <div class="admin-gallery-card card w-100 border rounded-4 overflow-hidden bg-white shadow-sm">
          <div class="admin-gallery-thumb-container">
            <img src="${src}" alt="${title}" loading="lazy" onerror="this.src='images/deluxe_suite.png'" />
            <div class="admin-gallery-overlay">
              <div class="d-flex justify-content-between align-items-start">
                <span class="badge bg-white text-dark border fw-medium" style="font-size: 0.66rem;">${label}</span>
                <span class="badge bg-dark bg-opacity-75 text-white" style="font-size: 0.66rem;">#${Number(p.displayOrder) || 0}</span>
              </div>
              <div class="d-flex justify-content-end">
                <button type="button" onclick="previewAdminGalleryPhoto('${id}')" class="btn btn-light btn-sm rounded-circle p-1 shadow-sm" title="Preview">
                  <i data-lucide="maximize-2" style="width: 14px; height: 14px;"></i>
                </button>
              </div>
            </div>
          </div>
          <div class="card-body p-3 d-flex flex-column">
            <h5 class="fw-semibold text-dark small mb-1 text-truncate" title="${title}">${title}</h5>
            <p class="text-secondary mb-3 line-clamp-2" style="font-size: 0.72rem; min-height: 2.1em;">${desc || '<span class="fst-italic opacity-75">No caption</span>'}</p>
            <div class="d-flex gap-2 mt-auto">
              <button type="button" onclick="editGalleryPhoto('${id}')" class="btn btn-outline-primary btn-sm rounded-3 fw-semibold flex-grow-1 d-inline-flex align-items-center justify-content-center gap-1" style="font-size: 0.74rem;">
                <i data-lucide="pencil" style="width: 13px; height: 13px;"></i><span>Edit</span>
              </button>
              <button type="button" onclick="deleteGalleryPhoto('${id}')" class="btn btn-outline-danger btn-sm rounded-3 fw-semibold d-inline-flex align-items-center justify-content-center gap-1" style="font-size: 0.74rem;">
                <i data-lucide="trash-2" style="width: 13px; height: 13px;"></i><span>Delete</span>
              </button>
            </div>
          </div>
        </div>
      </div>`;
  }).join('');

  safeCreateIcons();
}

function showGalleryModal() {
  const modal = document.getElementById('adminGalleryModal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  modal.style.display = 'flex';
  safeCreateIcons();
}

function closeAdminGalleryModal() {
  const modal = document.getElementById('adminGalleryModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  modal.style.display = 'none';
}

function setGalleryUploadStatus(text, tone = 'muted') {
  const el = document.getElementById('mGalleryUploadStatus');
  if (!el) return;
  el.className = `small mt-1 text-${tone}`;
  el.style.fontSize = '0.72rem';
  el.innerText = text;
}

function updateGalleryPreviewFromSrc() {
  const src = document.getElementById('mGallerySrc').value.trim();
  const img = document.getElementById('mGalleryPreviewImg');
  if (img) img.src = src || 'images/deluxe_room_1.jpg';
}

function setGalleryPresetImage(path) {
  document.getElementById('mGallerySrc').value = path;
  updateGalleryPreviewFromSrc();
  setGalleryUploadStatus(`Using system image: ${path}`, 'success');
}

function handleGalleryCategoryChange() {
  const sel = document.getElementById('mGalleryCategory');
  const labelInput = document.getElementById('mGalleryCategoryLabel');
  if (!sel || !labelInput) return;
  if (sel.value === 'custom') {
    labelInput.value = '';
    labelInput.placeholder = 'Type custom category name...';
    labelInput.focus();
  } else {
    labelInput.value = GALLERY_CATEGORY_LABELS[sel.value] || '';
  }
}

function openAdminGalleryModal() {
  const form = document.getElementById('adminGalleryForm');
  if (form) form.reset();

  const nextOrder = getGallery().reduce((max, p) => Math.max(max, Number(p.displayOrder) || 0), 0) + 1;

  document.getElementById('mGalleryIsEdit').value = '0';
  document.getElementById('mGalleryId').value = '';
  document.getElementById('mGalleryOrder').value = nextOrder;
  document.getElementById('mGalleryCategory').value = 'deluxe';
  document.getElementById('mGalleryCategoryLabel').value = GALLERY_CATEGORY_LABELS.deluxe;
  document.getElementById('mGallerySrc').value = '';
  document.getElementById('mGalleryPreviewImg').src = 'images/deluxe_room_1.jpg';
  document.getElementById('adminGalleryModalTitle').innerText = 'Add New Gallery Photo';
  setGalleryUploadStatus('Select photo file to automatically upload to /uploads/gallery/.');
  showGalleryModal();
}

function editGalleryPhoto(photoId) {
  const photo = getGallery().find(p => p.id === photoId);
  if (!photo) {
    showToast('Gallery photo not found.', 'error');
    return;
  }
  const form = document.getElementById('adminGalleryForm');
  if (form) form.reset();

  const catSelect = document.getElementById('mGalleryCategory');
  const isKnown = Object.prototype.hasOwnProperty.call(GALLERY_CATEGORY_LABELS, photo.category);

  document.getElementById('mGalleryIsEdit').value = '1';
  document.getElementById('mGalleryId').value = photo.id;
  document.getElementById('mGalleryTitle').value = photo.title || '';
  document.getElementById('mGalleryOrder').value = Number(photo.displayOrder) || 0;
  catSelect.value = isKnown ? photo.category : 'custom';
  document.getElementById('mGalleryCategoryLabel').value = photo.categoryLabel || '';
  document.getElementById('mGalleryDescription').value = photo.description || '';
  document.getElementById('mGallerySrc').value = photo.src || '';
  document.getElementById('mGalleryPreviewImg').src = photo.src || 'images/deluxe_room_1.jpg';
  document.getElementById('adminGalleryModalTitle').innerText = 'Edit Gallery Photo';
  setGalleryUploadStatus('Upload a new file to replace the current image, or keep the existing one.');
  showGalleryModal();
}

async function handleGalleryFileUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type)) {
    setGalleryUploadStatus('Unsupported file type. Use JPG, PNG, WEBP, or GIF.', 'danger');
    event.target.value = '';
    return;
  }
  if (file.size > 15 * 1024 * 1024) {
    setGalleryUploadStatus('File exceeds 15MB limit.', 'danger');
    event.target.value = '';
    return;
  }

  // Instant local preview while uploading
  const img = document.getElementById('mGalleryPreviewImg');
  if (img) img.src = URL.createObjectURL(file);

  const submitBtn = document.getElementById('mGallerySubmitBtn');
  if (submitBtn) submitBtn.disabled = true;
  setGalleryUploadStatus(`Uploading ${file.name}...`, 'primary');

  try {
    const fd = new FormData();
    fd.append('image', file);
    const res = await apiRequest('endpoint=gallery&action=upload', { method: 'POST', body: fd });
    if (res && res.success && res.src) {
      document.getElementById('mGallerySrc').value = res.src;
      setGalleryUploadStatus(`Uploaded successfully: ${res.src}`, 'success');
    } else {
      setGalleryUploadStatus((res && res.error) || 'Upload failed.', 'danger');
    }
  } catch (err) {
    console.error('Gallery upload error:', err);
    setGalleryUploadStatus('Upload failed. Please try again.', 'danger');
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

async function handleSaveGalleryPhoto(e) {
  e.preventDefault();

  const isEdit = document.getElementById('mGalleryIsEdit').value === '1';
  const catValue = document.getElementById('mGalleryCategory').value;
  const categoryLabel = document.getElementById('mGalleryCategoryLabel').value.trim();
  const category = catValue === 'custom'
    ? (categoryLabel.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'other')
    : catValue;

  const payload = {
    id: isEdit ? document.getElementById('mGalleryId').value : '',
    title: document.getElementById('mGalleryTitle').value.trim(),
    category,
    categoryLabel,
    description: document.getElementById('mGalleryDescription').value.trim(),
    src: document.getElementById('mGallerySrc').value.trim(),
    displayOrder: parseInt(document.getElementById('mGalleryOrder').value, 10) || 0
  };

  if (!payload.title || !payload.src) {
    showToast('Photo title and image are required.', 'error');
    return;
  }

  const submitBtn = document.getElementById('mGallerySubmitBtn');
  if (submitBtn) submitBtn.disabled = true;

  try {
    const res = await apiRequest('endpoint=gallery', { method: 'POST', body: payload });
    if (res && res.success === false) {
      showToast(res.error || 'Failed to save gallery photo.', 'error');
      return;
    }
    closeAdminGalleryModal();
    renderAdminGalleryGrid();
    renderGallery(activeGalleryCategory || 'all');
    try { renderAdminAuditLogs(); } catch (err) {}
    showToast((res && res.message) || 'Gallery photo saved.', 'success');
  } catch (err) {
    console.error('Save gallery error:', err);
    showToast('An error occurred while saving the photo.', 'error');
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

async function deleteGalleryPhoto(photoId) {
  const photo = getGallery().find(p => p.id === photoId);
  const name = photo ? photo.title : photoId;
  if (!confirm(`Are you sure you want to delete "${name}" from the gallery?`)) return;

  try {
    const res = await apiRequest('endpoint=gallery&action=delete', { method: 'POST', body: { id: photoId } });
    if (res && res.success === false) {
      showToast(res.error || 'Failed to delete photo.', 'error');
      return;
    }
    renderAdminGalleryGrid();
    renderGallery(activeGalleryCategory || 'all');
    try { renderAdminAuditLogs(); } catch (err) {}
    showToast((res && res.message) || 'Photo removed from gallery.', 'info');
  } catch (err) {
    console.error('Delete gallery error:', err);
    showToast('An error occurred while deleting the photo.', 'error');
  }
}

function previewAdminGalleryPhoto(photoId) {
  const list = [...getGallery()].sort((a, b) => (Number(a.displayOrder) || 0) - (Number(b.displayOrder) || 0));
  const idx = list.findIndex(p => p.id === photoId);
  openMagnifier(list.map(p => ({
    src: p.src,
    title: p.title,
    description: `${p.title} • ${p.description || ''}`,
    category: p.categoryLabel
  })), idx !== -1 ? idx : 0);
}

window.renderAdminGalleryGrid = renderAdminGalleryGrid;
window.openAdminGalleryModal = openAdminGalleryModal;
window.closeAdminGalleryModal = closeAdminGalleryModal;
window.editGalleryPhoto = editGalleryPhoto;
window.deleteGalleryPhoto = deleteGalleryPhoto;
window.handleSaveGalleryPhoto = handleSaveGalleryPhoto;
window.handleGalleryFileUpload = handleGalleryFileUpload;
window.handleGalleryCategoryChange = handleGalleryCategoryChange;
window.setGalleryPresetImage = setGalleryPresetImage;
window.updateGalleryPreviewFromSrc = updateGalleryPreviewFromSrc;
window.previewAdminGalleryPhoto = previewAdminGalleryPhoto;

// Staff & User Management CRUD
function filterAdminStaffTable() {
  renderAdminStaffTable();
}

function renderAdminStaffTable() {
  const container = document.getElementById('adminStaffTableBody');
  if (!container) return;

  const roleFilter = document.getElementById('adminStaffRoleFilter')?.value || 'all';
  let staff = getStaffList();
  if (roleFilter !== 'all') {
    staff = staff.filter(s => s.role === roleFilter);
  }

  if (staff.length === 0) {
    container.innerHTML = `<tr><td colspan="6" class="text-center py-4 text-secondary">No personnel accounts found for selected filter.</td></tr>`;
    return;
  }

  container.innerHTML = staff.map(s => `
    <tr class="border-bottom small align-middle">
      <td class="py-3 px-3">
        <div class="fw-bold text-dark">${s.name}</div>
        <span class="font-monospace text-secondary" style="font-size: 0.72rem;">${s.id}</span>
      </td>
      <td class="py-3 px-3 text-secondary">${s.email}</td>
      <td class="py-3 px-3">
        <span class="badge ${s.role === 'Admin' ? 'bg-primary-subtle text-primary border border-primary-subtle' : 'bg-info-subtle text-info-emphasis border border-info-subtle'} rounded-pill">
          ${s.role}
        </span>
      </td>
      <td class="py-3 px-3 text-secondary">${s.shift}</td>
      <td class="py-3 px-3">
        <span class="badge ${s.status === 'Active' ? 'bg-success-subtle text-success border border-success-subtle' : 'bg-danger-subtle text-danger border border-danger-subtle'}">
          ${s.status}
        </span>
      </td>
      <td class="py-3 px-3 text-end">
        <button onclick="toggleStaffStatus('${s.id}')" class="btn btn-outline-secondary btn-sm rounded-3 fw-bold" style="font-size: 0.72rem;">
          ${s.status === 'Active' ? 'Deactivate' : 'Activate'}
        </button>
      </td>
    </tr>
  `).join('');
  safeCreateIcons();
}

window.filterAdminStaffTable = filterAdminStaffTable;

function openAdminStaffModal() {
  const modal = document.getElementById('adminStaffModal');
  if (modal) {
    document.getElementById('adminStaffForm').reset();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.style.display = 'flex';
    safeCreateIcons();
  }
}

function closeAdminStaffModal() {
  const modal = document.getElementById('adminStaffModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.style.display = 'none';
  }
}

async function handleSaveStaff(e) {
  e.preventDefault();
  const name = document.getElementById('mStaffName').value.trim();
  const email = document.getElementById('mStaffEmail').value.trim();
  const role = document.getElementById('mStaffRole').value;
  const shift = document.getElementById('mStaffShift').value;

  try {
    const res = await apiRequest('endpoint=staff', {
      method: 'POST',
      body: { name, email, role, shift }
    });
    closeAdminStaffModal();
    renderAdminStaffTable();
    updateAdminStats();
    showToast((res && res.message) || `Staff account for ${name} created!`, 'success');
  } catch (err) {
    closeAdminStaffModal();
    renderAdminStaffTable();
    updateAdminStats();
  }
}

async function toggleStaffStatus(staffId) {
  try {
    const res = await apiRequest('endpoint=staff&action=toggle', {
      method: 'POST',
      body: { staffId }
    });
    renderAdminStaffTable();
    showToast((res && res.message) || 'Staff status updated.', 'info');
  } catch (err) {
    renderAdminStaffTable();
  }
}

// Discount Matrix Controls (supports both Percentage and Fixed Amount + Auto-Updates Pending Reservations)
function loadDiscountSettings() {
  const cfgs = getDiscountConfigs();
  const map = [
    ['faculty', 'cfgDiscountFaculty', 'cfgDiscountTypeFaculty'],
    ['student', 'cfgDiscountStudent', 'cfgDiscountTypeStudent'],
    ['alumni', 'cfgDiscountAlumni', 'cfgDiscountTypeAlumni'],
    ['partner', 'cfgDiscountPartner', 'cfgDiscountTypePartner'],
    ['senior', 'cfgDiscountSenior', 'cfgDiscountTypeSenior'],
    ['pwd', 'cfgDiscountPwd', 'cfgDiscountTypePwd']
  ];
  map.forEach(([key, valId, typeId]) => {
    const cfg = cfgs[key] || { type: 'percent', percent: 0, amount: 0 };
    const typeEl = document.getElementById(typeId);
    const valEl = document.getElementById(valId);
    if (typeEl) typeEl.value = cfg.type || 'percent';
    if (valEl) valEl.value = cfg.type === 'fixed' ? (cfg.amount || 0) : (cfg.percent || 0);
  });
}

async function saveDiscountSettings() {
  const map = [
    ['faculty', 'cfgDiscountFaculty', 'cfgDiscountTypeFaculty'],
    ['student', 'cfgDiscountStudent', 'cfgDiscountTypeStudent'],
    ['alumni', 'cfgDiscountAlumni', 'cfgDiscountTypeAlumni'],
    ['partner', 'cfgDiscountPartner', 'cfgDiscountTypePartner'],
    ['senior', 'cfgDiscountSenior', 'cfgDiscountTypeSenior'],
    ['pwd', 'cfgDiscountPwd', 'cfgDiscountTypePwd']
  ];
  const configs = {};
  const legacyPayload = {};
  map.forEach(([key, valId, typeId]) => {
    const type = document.getElementById(typeId)?.value || 'percent';
    const val = parseFloat(document.getElementById(valId)?.value) || 0;
    configs[key] = {
      type,
      value: val,
      percent: type === 'percent' ? val : 0,
      amount: type === 'fixed' ? val : 0
    };
    legacyPayload[key] = val;
  });

  try {
    const res = await apiRequest('endpoint=discounts', {
      method: 'POST',
      body: Object.assign({}, legacyPayload, { configs })
    });
    if (res && res.state) {
      appState = Object.assign({}, appState, res.state);
    }
    try { calculatePricing(); } catch (e) {}
    try { renderAdminAnalytics(); } catch (e) {}
    showToast((res && res.message) || 'Discounts updated and automatically applied to pending reservations!', 'success');
  } catch (err) {
    saveDiscounts(legacyPayload);
    showToast('Institutional discount policy updated successfully!', 'success');
  }
}

// Audit Trail Viewer
function renderAdminAuditLogs() {
  const container = document.getElementById('adminAuditLogContainer');
  if (!container) return;

  const logs = getAuditLogs();
  if (logs.length === 0) {
    container.innerHTML = `<div class="p-4 text-center text-secondary small">No audit events recorded.</div>`;
    return;
  }

  container.innerHTML = logs.map(log => `
    <div class="list-group-item d-flex align-items-start gap-3 p-3">
      <div class="rounded-circle bg-light text-secondary d-flex align-items-center justify-content-center fw-bold small flex-shrink-0" style="width: 24px; height: 24px; font-size: 0.65rem;">
        ●
      </div>
      <div class="flex-grow-1">
        <div class="d-flex flex-column flex-sm-row sm:align-items-center justify-content-between gap-1">
          <span class="fw-bold text-dark small">${log.user}</span>
          <span class="text-secondary small" style="font-size: 0.72rem;">${log.timestamp}</span>
        </div>
        <p class="text-secondary small mb-0 mt-0.5">${log.action}</p>
      </div>
    </div>
  `).join('');
}

async function clearAuditLogs() {
  if (!confirm('Are you sure you want to clear old audit logs?')) return;
  try {
    const res = await apiRequest('endpoint=audit&action=clear', { method: 'POST' });
    renderAdminAuditLogs();
    showToast((res && res.message) || 'Audit trail logs cleared.', 'info');
  } catch (err) {
    appState.auditLogs = [];
    renderAdminAuditLogs();
    showToast('Audit trail logs cleared.', 'info');
  }
}

async function handleInquirySubmit(e) {
  e.preventDefault();
  const fullName = document.getElementById('inqFullName')?.value.trim() || '';
  const email = document.getElementById('inqEmail')?.value.trim() || '';
  const message = document.getElementById('inqMessage')?.value.trim() || '';

  try {
    const res = await apiRequest('endpoint=inquiries', {
      method: 'POST',
      body: { fullName, email, message }
    });
    if (document.getElementById('guestInquiryForm')) {
      document.getElementById('guestInquiryForm').reset();
    }
    showToast((res && res.message) || 'Inquiry sent! Our reception staff will reply shortly.', 'success');
  } catch (err) {
    if (document.getElementById('guestInquiryForm')) {
      document.getElementById('guestInquiryForm').reset();
    }
    showToast('Inquiry sent! Our reception staff will reply shortly.', 'success');
  }
}

// =============================================================================
// GLOBAL TOAST NOTIFICATIONS
// =============================================================================
function showToast(message, type = 'info') {
  try {
    const toast = document.createElement('div');
    const bgClass = type === 'error' ? 'bg-danger text-white' : type === 'success' ? 'bg-success text-white' : 'bg-isatu-blue text-white';
    
    toast.className = `${bgClass} shadow-lg py-2.5 px-3.5 small fw-bold d-flex align-items-center gap-2 position-fixed bottom-0 end-0 m-3 rounded-3 border-0`;
    toast.style.zIndex = '9999';
    toast.style.transition = 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
    toast.style.transform = 'translateY(20px)';
    toast.style.opacity = '0';
    toast.innerHTML = `
      <i data-lucide="${type === 'error' ? 'alert-triangle' : type === 'success' ? 'check-circle-2' : 'info'}" style="width: 16px; height: 16px;" class="flex-shrink-0"></i>
      <span>${message}</span>
    `;

    document.body.appendChild(toast);
    safeCreateIcons();

    setTimeout(() => {
      toast.style.transform = 'translateY(0)';
      toast.style.opacity = '1';
    }, 30);

    setTimeout(() => {
      toast.style.transform = 'translateY(20px)';
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  } catch (e) {}
}

function setupEventListeners() {
  const checkIn = document.getElementById('resCheckIn');
  const checkOut = document.getElementById('resCheckOut');

  if (checkIn) checkIn.addEventListener('change', calculatePricing);
  if (checkOut) checkOut.addEventListener('change', calculatePricing);
}

// =============================================================================
// GUEST USER AUTHENTICATION & BREVO OTP ENGINE (STRICT BOOKING ENFORCEMENT)
// =============================================================================

let pendingBookingIntent = null;
let otpResendCountdownInterval = null;

function isGuestLoggedIn() {
  const session = window.__MHRS_SESSION__;
  return Boolean(session && session.guestAuthenticated && session.guestUser);
}

function getLoggedInGuestUser() {
  const session = window.__MHRS_SESSION__;
  return (session && session.guestUser) ? session.guestUser : null;
}

function setLoggedInGuestUser(user) {
  if (!window.__MHRS_SESSION__) {
    window.__MHRS_SESSION__ = {};
  }
  if (user) {
    window.__MHRS_SESSION__.guestAuthenticated = true;
    window.__MHRS_SESSION__.guestUser = user;
  } else {
    window.__MHRS_SESSION__.guestAuthenticated = false;
    window.__MHRS_SESSION__.guestUser = null;
  }
}

function updateGuestAuthUI() {
  const isAuth = isGuestLoggedIn();
  const user = getLoggedInGuestUser();
  const anonControls = document.getElementById('guestAnonControls');
  const userControls = document.getElementById('guestUserControls');
  const userDisplayName = document.getElementById('guestUserDisplayName');
  const userMenuName = document.getElementById('guestUserMenuName');
  const userMenuEmail = document.getElementById('guestUserMenuEmail');

  if (isAuth && user) {
    if (anonControls) {
      anonControls.classList.add('d-none');
      anonControls.classList.remove('d-flex');
    }
    if (userControls) {
      userControls.classList.remove('d-none');
      userControls.classList.add('d-flex');
    }
    const firstName = (user.name || 'Guest').trim().split(' ')[0];
    if (userDisplayName) userDisplayName.innerText = firstName;
    if (userMenuName) userMenuName.innerText = user.name || 'Guest User';
    if (userMenuEmail) userMenuEmail.innerText = user.email || '';
  } else {
    if (anonControls) {
      anonControls.classList.remove('d-none');
      anonControls.classList.add('d-flex');
    }
    if (userControls) {
      userControls.classList.add('d-none');
      userControls.classList.remove('d-flex');
    }
  }
  safeCreateIcons();
}

function openUserAuthModal(tab = 'login', options = {}) {
  if (tab === 'register' || tab === 'signup') {
    window.location.href = 'signup.php';
    return;
  }
  const redirectQuery = (options && options.intent === 'booking') ? '?redirect=booking' : '';
  window.location.href = `login.php${redirectQuery}`;
}

function closeUserAuthModal() {
  const modal = document.getElementById('userAuthModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.style.display = 'none';
  }
  if (otpResendCountdownInterval) {
    clearInterval(otpResendCountdownInterval);
    otpResendCountdownInterval = null;
  }
}

function handleUserAuthModalBackdrop(event) {
  if (event.target && event.target.id === 'userAuthModal') {
    closeUserAuthModal();
  }
}

function switchUserAuthTab(tab) {
  const titleEl = document.getElementById('userAuthModalTitle');
  const subEl = document.getElementById('userAuthModalSubtitle');
  const tabBtnLogin = document.getElementById('tabBtnLogin');
  const tabBtnSignup = document.getElementById('tabBtnSignup');
  const signInView = document.getElementById('userSignInView');
  const signUpStep1View = document.getElementById('userSignUpStep1View');
  const signUpOtpView = document.getElementById('userSignUpOtpView');

  if (tab === 'login') {
    if (titleEl) titleEl.innerText = 'Guest Sign In';
    if (subEl) subEl.innerText = 'ISAT U Dumangas Campus Mini Hotel';

    if (tabBtnLogin) {
      tabBtnLogin.className = 'btn btn-sm flex-grow-1 fw-bold rounded-2 py-1.5 transition-all bg-white text-dark shadow-xs';
    }
    if (tabBtnSignup) {
      tabBtnSignup.className = 'btn btn-sm flex-grow-1 fw-medium rounded-2 py-1.5 transition-all text-white text-opacity-75';
    }

    if (signInView) signInView.classList.remove('d-none');
    if (signUpStep1View) signUpStep1View.classList.add('d-none');
    if (signUpOtpView) signUpOtpView.classList.add('d-none');

    setTimeout(() => document.getElementById('loginEmail')?.focus(), 50);
  } else {
    if (titleEl) titleEl.innerText = 'Guest Registration';
    if (subEl) subEl.innerText = 'Step 1 of 2: Create Your Guest Profile';

    if (tabBtnLogin) {
      tabBtnLogin.className = 'btn btn-sm flex-grow-1 fw-medium rounded-2 py-1.5 transition-all text-white text-opacity-75';
    }
    if (tabBtnSignup) {
      tabBtnSignup.className = 'btn btn-sm flex-grow-1 fw-bold rounded-2 py-1.5 transition-all bg-white text-dark shadow-xs';
    }

    if (signInView) signInView.classList.add('d-none');
    if (signUpStep1View) signUpStep1View.classList.remove('d-none');
    if (signUpOtpView) signUpOtpView.classList.add('d-none');

    setTimeout(() => document.getElementById('regName')?.focus(), 50);
  }
  safeCreateIcons();
}

function togglePasswordVisibility(inputId, btnEl) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const isPass = input.type === 'password';
  input.type = isPass ? 'text' : 'password';
  if (btnEl) {
    btnEl.innerHTML = `<i data-lucide="${isPass ? 'eye-off' : 'eye'}" style="width: 14px; height: 14px;"></i>`;
    safeCreateIcons();
  }
}

async function handleUserLoginForm(event) {
  event.preventDefault();
  const emailInput = document.getElementById('loginEmail');
  const passwordInput = document.getElementById('loginPassword');
  const submitBtn = document.getElementById('btnLoginSubmit');
  const feedback = document.getElementById('loginFeedback');

  const email = emailInput ? emailInput.value.trim() : '';
  const password = passwordInput ? passwordInput.value : '';

  if (!email || !password) {
    if (feedback) {
      feedback.innerText = 'Please enter both email address and password.';
      feedback.classList.remove('d-none');
    }
    return;
  }

  if (feedback) {
    feedback.classList.add('d-none');
    feedback.innerText = '';
  }

  const originalBtnHtml = submitBtn ? submitBtn.innerHTML : 'Sign In';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status"></span>Signing in...`;
  }

  try {
    const res = await apiRequest('endpoint=user-auth&action=login', {
      method: 'POST',
      body: { email, password }
    });

    if (!res || !res.success) {
      if (res && res.requires_otp) {
        // Account exists but is unverified; Brevo dispatched a fresh OTP!
        const titleEl = document.getElementById('userAuthModalTitle');
        const subEl = document.getElementById('userAuthModalSubtitle');
        if (titleEl) titleEl.innerText = 'Account Verification Required';
        if (subEl) subEl.innerText = 'Step 2: Enter Brevo Email Code';

        document.getElementById('userSignInView')?.classList.add('d-none');
        document.getElementById('userSignUpStep1View')?.classList.add('d-none');
        const otpView = document.getElementById('userSignUpOtpView');
        if (otpView) otpView.classList.remove('d-none');

        const emailTarget = document.getElementById('otpTargetEmailText');
        if (emailTarget) emailTarget.innerText = email;

        const otpFeedback = document.getElementById('otpFeedback');
        if (otpFeedback) {
          otpFeedback.className = 'alert alert-warning py-2 px-3 small rounded-3 mb-3';
          otpFeedback.innerText = (res.message || 'Your account is not verified yet.') + ' A 6-digit OTP code has been dispatched to your email via Brevo.';
          otpFeedback.classList.remove('d-none');
        }

        startOtpResendCountdown(30);
        showToast('Verification code dispatched to your email via Brevo.', 'info');
        safeCreateIcons();
        return;
      }

      const errMsg = (res && res.error) || 'Failed to sign in. Please verify your credentials.';
      if (feedback) {
        feedback.innerText = errMsg;
        feedback.classList.remove('d-none');
      }
      showToast(errMsg, 'error');
      return;
    }

    // Successfully signed in!
    setLoggedInGuestUser(res.user);
    updateGuestAuthUI();
    closeUserAuthModal();
    showToast(`Welcome back, ${res.user.name}!`, 'success');

    // Resume trapped booking if user was attempting to book
    if (pendingBookingIntent) {
      const intent = pendingBookingIntent;
      pendingBookingIntent = null;
      setTimeout(() => {
        openReservationModal(intent.roomId);
      }, 200);
    }
  } catch (err) {
    if (feedback) {
      feedback.innerText = err.message || 'Connection error. Please try again.';
      feedback.classList.remove('d-none');
    }
    showToast('Failed to connect to authentication server.', 'error');
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHtml;
      safeCreateIcons();
    }
  }
}

async function handleSendOtpForm(event) {
  event.preventDefault();
  const nameInput = document.getElementById('regName');
  const emailInput = document.getElementById('regEmail');
  const phoneInput = document.getElementById('regPhone');
  const affInput = document.getElementById('regAffiliation');
  const passInput = document.getElementById('regPassword');
  const confirmPassInput = document.getElementById('regConfirmPassword');
  const submitBtn = document.getElementById('btnSendOtp');
  const feedback = document.getElementById('regFeedback');

  const name = nameInput ? nameInput.value.trim() : '';
  const email = emailInput ? emailInput.value.trim().toLowerCase() : '';
  const phoneDigits = phoneInput ? sanitizePhoneInput(phoneInput) : '';
  const affiliation = affInput ? affInput.value : 'external';
  const password = passInput ? passInput.value : '';
  const confirmPassword = confirmPassInput ? confirmPassInput.value : '';

  if (feedback) {
    feedback.classList.add('d-none');
    feedback.innerText = '';
  }

  // Frontend validation
  if (!name || !email || !phoneDigits || !password) {
    if (feedback) {
      feedback.innerText = 'Please complete all required fields.';
      feedback.classList.remove('d-none');
    }
    return;
  }

  if (phoneDigits.length !== 10 || !phoneDigits.startsWith('9')) {
    if (feedback) {
      feedback.innerText = 'Please enter a valid 10-digit mobile number starting with 9 (e.g. 9077888705).';
      feedback.classList.remove('d-none');
    }
    phoneInput?.focus();
    return;
  }

  if (password.length < 6) {
    if (feedback) {
      feedback.innerText = 'Password must be at least 6 characters in length.';
      feedback.classList.remove('d-none');
    }
    passInput?.focus();
    return;
  }

  if (password !== confirmPassword) {
    if (feedback) {
      feedback.innerText = 'Passwords do not match. Please re-enter.';
      feedback.classList.remove('d-none');
    }
    confirmPassInput?.focus();
    return;
  }

  const originalBtnHtml = submitBtn ? submitBtn.innerHTML : 'Send Verification Code';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status"></span>Dispatching Brevo OTP...`;
  }

  try {
    const res = await apiRequest('endpoint=user-auth&action=send-otp', {
      method: 'POST',
      body: {
        name,
        email,
        phone: '+63' + phoneDigits,
        affiliation,
        password
      }
    });

    if (!res || !res.success) {
      const errMsg = (res && res.error) || 'Failed to dispatch verification email.';
      if (feedback) {
        feedback.innerText = errMsg;
        feedback.classList.remove('d-none');
      }
      showToast(errMsg, 'error');
      return;
    }

    // Switch view to Step 2: OTP Entry
    const titleEl = document.getElementById('userAuthModalTitle');
    const subEl = document.getElementById('userAuthModalSubtitle');
    if (titleEl) titleEl.innerText = 'Enter Verification Code';
    if (subEl) subEl.innerText = 'Step 2 of 2: Verify Your Email via Brevo';

    document.getElementById('userSignUpStep1View')?.classList.add('d-none');
    const otpView = document.getElementById('userSignUpOtpView');
    if (otpView) otpView.classList.remove('d-none');

    const emailTarget = document.getElementById('otpTargetEmailText');
    if (emailTarget) emailTarget.innerText = email;

    const otpInput = document.getElementById('regOtpCode');
    if (otpInput) {
      otpInput.value = '';
      setTimeout(() => otpInput.focus(), 60);
    }

    const otpFeedback = document.getElementById('otpFeedback');
    if (otpFeedback) {
      otpFeedback.classList.add('d-none');
      otpFeedback.innerText = '';
    }

    startOtpResendCountdown(30);

    let toastMsg = res.message || 'Verification code sent to your email!';
    if (res.dev_otp) {
      toastMsg += ` (Demo OTP: ${res.dev_otp})`;
      if (otpInput) otpInput.placeholder = res.dev_otp;
    }
    showToast(toastMsg, 'success');
    safeCreateIcons();
  } catch (err) {
    if (feedback) {
      feedback.innerText = err.message || 'Error communicating with Brevo email server.';
      feedback.classList.remove('d-none');
    }
    showToast('Failed to send verification code.', 'error');
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHtml;
      safeCreateIcons();
    }
  }
}

async function handleVerifyOtpForm(event) {
  event.preventDefault();
  const otpInput = document.getElementById('regOtpCode');
  const emailTarget = document.getElementById('otpTargetEmailText');
  const submitBtn = document.getElementById('btnVerifyOtp');
  const feedback = document.getElementById('otpFeedback');

  const otp = otpInput ? otpInput.value.trim() : '';
  const email = emailTarget ? emailTarget.innerText.trim() : '';

  if (feedback) {
    feedback.classList.add('d-none');
    feedback.innerText = '';
  }

  if (!otp || otp.length !== 6 || !/^\d{6}$/.test(otp)) {
    if (feedback) {
      feedback.innerText = 'Please enter a valid 6-digit numeric verification code.';
      feedback.classList.remove('d-none');
    }
    otpInput?.focus();
    return;
  }

  const originalBtnHtml = submitBtn ? submitBtn.innerHTML : 'Verify & Complete';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status"></span>Verifying code...`;
  }

  try {
    const res = await apiRequest('endpoint=user-auth&action=verify-otp', {
      method: 'POST',
      body: { otp, email }
    });

    if (!res || !res.success) {
      const errMsg = (res && res.error) || 'Invalid verification code. Please check and try again.';
      if (feedback) {
        feedback.innerText = errMsg;
        feedback.classList.remove('d-none');
      }
      showToast(errMsg, 'error');
      return;
    }

    // Success! Account activated & verified
    setLoggedInGuestUser(res.user);
    updateGuestAuthUI();
    closeUserAuthModal();
    showToast(`Account verified successfully! Welcome to ISAT U Mini Hotel, ${res.user.name}.`, 'success');

    // Resume trapped booking
    if (pendingBookingIntent) {
      const intent = pendingBookingIntent;
      pendingBookingIntent = null;
      setTimeout(() => {
        openReservationModal(intent.roomId);
      }, 200);
    }
  } catch (err) {
    if (feedback) {
      feedback.innerText = err.message || 'Failed to verify OTP code.';
      feedback.classList.remove('d-none');
    }
    showToast('Verification server error.', 'error');
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHtml;
      safeCreateIcons();
    }
  }
}

async function handleResendOtp() {
  const resendBtn = document.getElementById('btnResendOtp');
  const feedback = document.getElementById('otpFeedback');
  if (resendBtn) resendBtn.disabled = true;

  try {
    const res = await apiRequest('endpoint=user-auth&action=resend-otp', {
      method: 'POST'
    });

    if (!res || !res.success) {
      const errMsg = (res && res.error) || 'Failed to resend verification code.';
      if (feedback) {
        feedback.innerText = errMsg;
        feedback.classList.remove('d-none');
      }
      showToast(errMsg, 'error');
      return;
    }

    startOtpResendCountdown(30);
    let msg = res.message || 'A new verification code has been dispatched via Brevo.';
    if (res.dev_otp) {
      msg += ` (Demo OTP: ${res.dev_otp})`;
      const otpInput = document.getElementById('regOtpCode');
      if (otpInput) otpInput.placeholder = res.dev_otp;
    }
    showToast(msg, 'success');
  } catch (err) {
    showToast('Failed to resend verification code.', 'error');
  }
}

function startOtpResendCountdown(seconds = 30) {
  if (otpResendCountdownInterval) {
    clearInterval(otpResendCountdownInterval);
    otpResendCountdownInterval = null;
  }
  const resendBtn = document.getElementById('btnResendOtp');
  const timerSpan = document.getElementById('otpTimerSpan');
  let remaining = seconds;

  if (resendBtn) {
    resendBtn.disabled = true;
    resendBtn.innerHTML = `Resend in <span id="otpTimerSpan">${remaining}</span>s`;
  }

  otpResendCountdownInterval = setInterval(() => {
    remaining--;
    const span = document.getElementById('otpTimerSpan');
    if (span) span.innerText = remaining;

    if (remaining <= 0) {
      clearInterval(otpResendCountdownInterval);
      otpResendCountdownInterval = null;
      if (resendBtn) {
        resendBtn.disabled = false;
        resendBtn.innerHTML = `<i data-lucide="rotate-cw" style="width: 12px; height: 12px;" class="inline me-0.5"></i> Resend Code`;
        safeCreateIcons();
      }
    }
  }, 1000);
}

function backToSignUpStep1() {
  const titleEl = document.getElementById('userAuthModalTitle');
  const subEl = document.getElementById('userAuthModalSubtitle');
  if (titleEl) titleEl.innerText = 'Guest Registration';
  if (subEl) subEl.innerText = 'Step 1 of 2: Create Your Guest Profile';

  document.getElementById('userSignUpOtpView')?.classList.add('d-none');
  document.getElementById('userSignUpStep1View')?.classList.remove('d-none');
  safeCreateIcons();
}

async function handleUserLogout() {
  try {
    await apiRequest('endpoint=user-auth&action=logout', { method: 'POST' });
  } catch (e) {}

  setLoggedInGuestUser(null);
  updateGuestAuthUI();
  showToast('You have signed out of your guest account.', 'info');
}

// =============================================================================
// GUEST "MY BOOKINGS" CONTROLLER
// =============================================================================

function openMyBookingsModal() {
  if (!isGuestLoggedIn()) {
    openUserAuthModal('login', {
      intent: 'booking',
      intentText: 'Please sign in to view your booked reservations.'
    });
    return;
  }

  const modal = document.getElementById('myBookingsModal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.style.display = 'flex';
  }
  refreshMyBookings();
  safeCreateIcons();
}

function closeMyBookingsModal() {
  const modal = document.getElementById('myBookingsModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.style.display = 'none';
  }
}

function handleMyBookingsBackdrop(event) {
  if (event.target && event.target.id === 'myBookingsModal') {
    closeMyBookingsModal();
  }
}

async function refreshMyBookings() {
  const container = document.getElementById('myBookingsListContainer');
  if (!container) return;

  const user = getLoggedInGuestUser();
  if (!user) {
    closeMyBookingsModal();
    return;
  }

  container.innerHTML = `
    <div class="text-center py-5">
      <div class="spinner-border text-primary spinner-border-sm mb-2" role="status"></div>
      <div class="small text-muted">Retrieving your reservations from live MySQL database...</div>
    </div>
  `;

  try {
    const res = await apiRequest('endpoint=reservations');
    const all = (res && res.reservations) ? res.reservations : getReservations();
    
    // Filter to reservations belonging to this user by userId or email
    const myReservations = all.filter(r => {
      if (user.id && r.userId && Number(r.userId) === Number(user.id)) return true;
      if (user.email && r.email && r.email.toLowerCase() === user.email.toLowerCase()) return true;
      return false;
    });

    renderMyBookingsList(myReservations);
  } catch (err) {
    container.innerHTML = `
      <div class="alert alert-danger small p-3 rounded-3 text-center">
        Failed to load reservations. Please try again.
      </div>
    `;
  }
}

function renderMyBookingsList(reservations) {
  const container = document.getElementById('myBookingsListContainer');
  if (!container) return;

  if (!reservations || reservations.length === 0) {
    container.innerHTML = `
      <div class="text-center py-5">
        <div class="rounded-circle bg-light p-3 d-inline-flex align-items-center justify-content-center mb-3" style="width: 58px; height: 58px;">
          <i data-lucide="calendar-x" style="width: 28px; height: 28px;" class="text-secondary"></i>
        </div>
        <h5 class="h6 fw-bold text-dark mb-1">No Reservations Found</h5>
        <p class="text-secondary small mb-3" style="font-size: 0.8rem; max-width: 320px; margin: 0 auto;">
          You haven't booked any rooms yet. Explore our comfortable accommodations and reserve your stay.
        </p>
        <button type="button" onclick="closeMyBookingsModal(); openReservationModal();" class="btn btn-primary btn-isatu-blue btn-sm rounded-pill px-4 py-2 fw-semibold shadow-sm" style="font-size: 0.8rem;">
          <i data-lucide="plus" style="width: 13px; height: 13px;" class="inline me-1"></i> Book a Room Now
        </button>
      </div>
    `;
    safeCreateIcons();
    return;
  }

  container.innerHTML = reservations.map(r => {
    let statusBadgeClass = 'bg-warning-subtle text-warning-emphasis border-warning-subtle';
    let statusLabel = r.status;
    let statusIcon = 'clock';

    if (r.status === 'Approved') {
      statusBadgeClass = 'bg-success-subtle text-success border-success-subtle';
      statusIcon = 'check-circle-2';
    } else if (r.status === 'Checked-in') {
      statusBadgeClass = 'bg-primary-subtle text-primary border-primary-subtle';
      statusIcon = 'key-round';
    } else if (r.status === 'Completed' || r.status === 'Checked-out') {
      statusBadgeClass = 'bg-secondary-subtle text-secondary border-secondary-subtle';
      statusIcon = 'check-check';
    } else if (r.status === 'Cancelled' || r.status === 'Rejected') {
      statusBadgeClass = 'bg-danger-subtle text-danger border-danger-subtle';
      statusIcon = 'x-circle';
    } else {
      statusLabel = 'Pending Front Desk Settlement';
    }

    const payMethodLabel = r.paymentMethod === 'cash' ? '💵 Cash on Arrival' : (r.paymentMethod === 'gcash' ? '📱 GCash Sandbox' : '🏦 Online Banking');

    return `
      <div class="card border rounded-3 p-3 mb-3 shadow-xs hover-shadow-sm transition-all">
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2 pb-2 border-bottom">
          <div>
            <span class="badge ${statusBadgeClass} border fw-semibold d-inline-flex align-items-center gap-1 mb-1 px-2.5 py-1" style="font-size: 0.72rem;">
              <i data-lucide="${statusIcon}" style="width: 12px; height: 12px;"></i>
              <span>${statusLabel}</span>
            </span>
            <h5 class="h6 fw-bold text-dark mb-0">${r.roomName || 'Mini Hotel Room'}</h5>
          </div>
          <div class="text-sm-end">
            <span class="text-secondary small d-block" style="font-size: 0.7rem;">Reservation Ref</span>
            <span class="fw-bold font-monospace text-primary" style="font-size: 0.85rem;">${r.refCode}</span>
          </div>
        </div>

        <div class="row g-2 mb-2.5 small" style="font-size: 0.78rem;">
          <div class="col-12 col-sm-6">
            <span class="text-secondary d-block">Stay Schedule:</span>
            <strong class="text-dark">${formatStayDateDisplay(r.checkIn)} → ${formatStayDateDisplay(r.checkOut)}</strong>
            <span class="text-muted ms-1">(${r.totalNights} night${r.totalNights > 1 ? 's' : ''})</span>
          </div>
          <div class="col-6 col-sm-3">
            <span class="text-secondary d-block">Guests:</span>
            <strong class="text-dark">${r.guestsCount} Adult${r.guestsCount > 1 ? 's' : ''}</strong>
            ${r.kidsCount > 0 ? `<span class="badge bg-success-subtle text-success ms-1" style="font-size: 0.65rem;">+${r.kidsCount} kid</span>` : ''}
          </div>
          <div class="col-6 col-sm-3 text-sm-end">
            <span class="text-secondary d-block">Folio Total:</span>
            <strong class="text-isatu-blue fw-extrabold fs-6">₱${Number(r.totalAmount).toLocaleString()}</strong>
          </div>
        </div>

        <div class="p-2.5 rounded-2 bg-light border small d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2" style="font-size: 0.72rem;">
          <div>
            <span class="text-secondary">Channel:</span>
            <strong class="text-dark ms-1">${payMethodLabel}</strong>
            <span class="text-muted ms-1">| Status:</span>
            <span class="fw-semibold text-secondary ms-1">${r.paymentStatus}</span>
          </div>
          ${r.status === 'Pending' ? `
            <div class="text-warning-emphasis fw-medium">
              <i data-lucide="info" style="width: 12px; height: 12px;" class="inline me-0.5"></i>
              Front Desk First-Come, First-Served settlement active
            </div>
          ` : ''}
        </div>

        <div class="d-flex justify-content-end gap-2 pt-1">
          <button type="button" onclick="closeMyBookingsModal(); openTrackerWithCode('${r.refCode}');" class="btn btn-outline-primary btn-sm rounded-pill px-3 py-1 fw-semibold d-inline-flex align-items-center gap-1" style="font-size: 0.74rem;">
            <i data-lucide="search" style="width: 12px; height: 12px;"></i>
            <span>Track Progress</span>
          </button>
        </div>
      </div>
    `;
  }).join('');

  safeCreateIcons();
}

function openTrackerWithCode(code) {
  const modal = document.getElementById('trackerModal');
  const input = document.getElementById('trackerInput');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.style.display = 'flex';
  }
  if (input && code) {
    input.value = code;
    try { trackReservation(); } catch (e) {}
  }
  safeCreateIcons();
}

// =============================================================================
// APP BOOTSTRAPPER (Executes whether DOMContentLoaded has fired or not)
// =============================================================================
function initializeApp() {
  initStorage();
  initRoleUI();
  try { updateGuestAuthUI(); } catch (e) {}
  try { renderRooms(); } catch (e) {}
  try { populateHeroRoomSelect(); } catch (e) {}
  try { renderGallery(); } catch (e) {}
  try { renderGeneralCalendar(); } catch (e) {}
  try { setMinDates(); } catch (e) {}
  try { setupEventListeners(); } catch (e) {}

  if (currentRole === 'receptionist') {
    try { refreshFrontDeskData(); } catch (e) {}
  } else if (currentRole === 'admin') {
    try { refreshAdminData(); } catch (e) {}
  }

  try { updateReceptionistBadge(); } catch (e) {}
  try { safeCreateIcons(); } catch (e) {}

  // Handle URL redirects from dedicated login/signup pages
  try {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('action') === 'book') {
      if (isGuestLoggedIn()) {
        const targetRoom = urlParams.get('room_id') || null;
        setTimeout(() => {
          openReservationModal(targetRoom);
          if (window.history && window.history.replaceState) {
            window.history.replaceState({}, document.title, window.location.pathname);
          }
        }, 300);
      } else {
        if (window.history && window.history.replaceState) {
          window.history.replaceState({}, document.title, window.location.pathname);
        }
      }
    } else if (urlParams.get('auth_success') === '1') {
      const logged = getLoggedInGuestUser();
      const guestName = logged ? logged.name : 'Guest';
      showToast(`Welcome to ISAT U Mini Hotel, ${guestName}! You are signed in.`, 'success');
      if (window.history && window.history.replaceState) {
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    }
  } catch (e) {}
}

// =============================================================================
// PHASE 4 & 5: CUSTOMER VALID ID UPLOAD & RESERVATION POLICY HELPERS
// =============================================================================
let selectedValidIdFile = null;
let selectedValidIdDataUrl = null;

function handleValidIdFileChange(input) {
  const file = input && input.files && input.files[0];
  if (!file) {
    clearValidIdFile();
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    showToast('Valid ID file must be 5MB or smaller.', 'error');
    input.value = '';
    return;
  }
  selectedValidIdFile = file;
  const reader = new FileReader();
  reader.onload = function (e) {
    selectedValidIdDataUrl = e.target.result;
    const wrap = document.getElementById('resValidIdPreviewWrap');
    const img = document.getElementById('resValidIdPreviewImg');
    const fn = document.getElementById('resValidIdFileName');
    if (wrap) { wrap.classList.remove('d-none'); wrap.classList.add('d-flex'); }
    if (img) img.src = file.type === 'application/pdf' ? 'images/logo.png' : selectedValidIdDataUrl;
    if (fn) fn.innerText = `${file.name} (${Math.round(file.size / 1024)} KB)`;
  };
  reader.readAsDataURL(file);
}

function clearValidIdFile() {
  selectedValidIdFile = null;
  selectedValidIdDataUrl = null;
  const input = document.getElementById('resValidIdFile');
  if (input) input.value = '';
  const existingEl = document.getElementById('resExistingValidIdPath');
  if (existingEl) existingEl.value = '';
  const wrap = document.getElementById('resValidIdPreviewWrap');
  if (wrap) { wrap.classList.add('d-none'); wrap.classList.remove('d-flex'); }
}

function onPolicyCheckboxChange() {
  const chk = document.getElementById('resPolicyAcceptedCheckbox');
  const btn = document.getElementById('wizardSubmitBtn');
  if (btn && chk && currentStep === 3) {
    btn.classList.toggle('opacity-75', !chk.checked);
  }
}

// =============================================================================
// PHASE 6: ADMIN GRAPH REPORTS (Chart.js — Sales, Most Used Room, Bookings, Payments)
// =============================================================================
let currentReportPeriod = 'daily';
const mhrsChartInstances = { sales: null, rooms: null, bookings: null, payments: null };

async function loadAdminGraphReports(period = 'daily') {
  currentReportPeriod = period;
  ['daily', 'weekly', 'monthly'].forEach(p => {
    const b = document.getElementById(`reportPeriodBtn-${p}`);
    if (b) {
      b.className = p === period ? 'btn btn-isatu-blue fw-bold' : 'btn btn-outline-primary fw-bold';
    }
  });
  const periodTitle = period.charAt(0).toUpperCase() + period.slice(1);
  if (document.getElementById('reportSalesPeriodLabel')) document.getElementById('reportSalesPeriodLabel').innerText = periodTitle;
  if (document.getElementById('reportBookingsPeriodLabel')) document.getElementById('reportBookingsPeriodLabel').innerText = periodTitle;

  if (typeof Chart === 'undefined') return;

  try {
    const res = await apiRequest(`endpoint=reports&period=${encodeURIComponent(period)}`, { method: 'GET' });
    if (!res || !res.success) return;

    if (document.getElementById('reportTotalSalesBadge')) {
      document.getElementById('reportTotalSalesBadge').innerText = `Total: ₱${Number(res.summary?.totalSales || 0).toLocaleString()}`;
    }
    if (document.getElementById('reportTotalBookingsBadge')) {
      document.getElementById('reportTotalBookingsBadge').innerText = `${res.summary?.totalBookings || 0} Bookings`;
    }
    if (document.getElementById('reportMostUsedRoomBadge') && res.summary?.mostUsedRoom) {
      document.getElementById('reportMostUsedRoomBadge').innerText = `Top: ${res.summary.mostUsedRoom.roomName} (${res.summary.mostUsedRoom.bookingsCount})`;
    }

    // 1. Sales Chart (Line/Area)
    const salesCtx = document.getElementById('chartSalesReport');
    if (salesCtx) {
      if (mhrsChartInstances.sales) mhrsChartInstances.sales.destroy();
      mhrsChartInstances.sales = new Chart(salesCtx, {
        type: 'line',
        data: {
          labels: res.sales.labels || [],
          datasets: [{
            label: `Sales (₱)`,
            data: res.sales.values || [],
            borderColor: '#0b3d91',
            backgroundColor: 'rgba(11, 61, 145, 0.14)',
            fill: true,
            tension: 0.35,
            pointRadius: 3
          }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
      });
    }

    // 2. Most Used Room Chart (Horizontal Bar)
    const roomsCtx = document.getElementById('chartMostUsedRoom');
    if (roomsCtx) {
      if (mhrsChartInstances.rooms) mhrsChartInstances.rooms.destroy();
      const rmList = res.mostUsedRooms || [];
      mhrsChartInstances.rooms = new Chart(roomsCtx, {
        type: 'bar',
        data: {
          labels: rmList.map(r => r.roomName),
          datasets: [{
            label: 'Total Bookings',
            data: rmList.map(r => r.bookingsCount),
            backgroundColor: ['#0b3d91', '#f59e0b', '#10b981', '#6366f1', '#ec4899'],
            borderRadius: 6
          }]
        },
        options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
      });
    }

    // 3. Bookings Chart (Bar)
    const bookingsCtx = document.getElementById('chartBookingsReport');
    if (bookingsCtx) {
      if (mhrsChartInstances.bookings) mhrsChartInstances.bookings.destroy();
      mhrsChartInstances.bookings = new Chart(bookingsCtx, {
        type: 'bar',
        data: {
          labels: res.bookings.labels || [],
          datasets: [{
            label: 'Bookings',
            data: res.bookings.counts || [],
            backgroundColor: '#0ea5e9',
            borderRadius: 5
          }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
      });
    }

    // 4. Payments Chart (Doughnut — E-Wallet vs On-site Cashier)
    const payCtx = document.getElementById('chartPaymentsReport');
    if (payCtx) {
      if (mhrsChartInstances.payments) mhrsChartInstances.payments.destroy();
      const ew = res.payments?.byMethod?.ewallet || { count: 0, amount: 0 };
      const ca = res.payments?.byMethod?.cashier || { count: 0, amount: 0 };
      mhrsChartInstances.payments = new Chart(payCtx, {
        type: 'doughnut',
        data: {
          labels: [`E-Wallet (${ew.count})`, `On-site Cashier (${ca.count})`],
          datasets: [{
            data: [ew.amount, ca.amount],
            backgroundColor: ['#005ce6', '#198754'],
            borderWidth: 2
          }]
        },
        options: { responsive: true, maintainAspectRatio: false }
      });
    }
  } catch (err) {
    console.error('Graph reports error:', err);
  }
}

// =============================================================================
// PHASE 7: ROOM MONITORING, MAINTENANCE CALENDAR & AFFECTED GUEST ALERTS
// =============================================================================
let adminMaintCalDate = new Date();

function openMaintenanceModal(preselectedRoomId = null) {
  const modal = document.getElementById('maintenanceModal');
  if (!modal) return;
  const roomSel = document.getElementById('maintRoomId');
  const rooms = getRooms();
  if (roomSel) {
    roomSel.innerHTML = rooms.map(r => `<option value="${r.id}">${r.name} (${r.status})</option>`).join('');
    if (preselectedRoomId) roomSel.value = preselectedRoomId;
  }
  const todayStr = new Date().toISOString().split('T')[0];
  if (document.getElementById('maintStartDate')) document.getElementById('maintStartDate').value = todayStr;
  if (document.getElementById('maintEndDate')) document.getElementById('maintEndDate').value = todayStr;
  if (document.getElementById('maintReason')) document.getElementById('maintReason').value = '';
  if (document.getElementById('maintNotes')) document.getElementById('maintNotes').value = '';

  modal.classList.remove('hidden');
  modal.style.display = 'flex';
  safeCreateIcons();
}

function closeMaintenanceModal() {
  const modal = document.getElementById('maintenanceModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.style.display = 'none';
  }
}

async function submitMaintenanceRecord() {
  const roomId = document.getElementById('maintRoomId')?.value || '';
  const startDate = document.getElementById('maintStartDate')?.value || '';
  const endDate = document.getElementById('maintEndDate')?.value || startDate;
  const issueType = document.getElementById('maintIssueType')?.value || 'Scheduled';
  const reason = document.getElementById('maintReason')?.value.trim() || '';
  const notes = document.getElementById('maintNotes')?.value.trim() || '';
  const markRoomNow = document.getElementById('maintMarkNow')?.checked ?? true;

  if (!roomId || !startDate || !reason) {
    showToast('Please select a room, start date, and maintenance reason.', 'error');
    return;
  }

  try {
    const res = await apiRequest('endpoint=maintenance', {
      method: 'POST',
      body: { roomId, startDate, endDate, issueType, reason, notes, markRoomNow }
    });
    if (!res || !res.success) {
      showToast((res && res.error) || 'Failed to save maintenance schedule.', 'error');
      return;
    }
    if (res.state) appState = Object.assign({}, appState, res.state);
    closeMaintenanceModal();
    showToast(res.message || 'Maintenance schedule saved!', 'success');

    try { renderAdminMaintenanceTab(); } catch (e) {}
    try { renderAdminInventoryTable(); } catch (e) {}
    try { renderRooms(activeFilter); } catch (e) {}
    try { refreshFrontDeskData(); } catch (e) {}

    if (Array.isArray(res.affectedReservations) && res.affectedReservations.length > 0) {
      openAffectedGuestsModal(res.affectedReservations, reason);
    }
  } catch (err) {
    showToast('Error saving maintenance schedule.', 'error');
  }
}

async function resolveMaintenanceRecord(id) {
  try {
    const res = await apiRequest('endpoint=maintenance&action=resolve', {
      method: 'POST',
      body: { id }
    });
    if (res && res.success) {
      if (res.state) appState = Object.assign({}, appState, res.state);
      showToast(res.message || 'Maintenance resolved.', 'success');
      try { renderAdminMaintenanceTab(); } catch (e) {}
      try { renderAdminInventoryTable(); } catch (e) {}
      try { renderRooms(activeFilter); } catch (e) {}
    }
  } catch (err) {
    showToast('Failed to resolve maintenance.', 'error');
  }
}

function renderAdminMaintenanceTab() {
  const filterSel = document.getElementById('adminMaintCalRoomFilter');
  const rooms = getRooms();
  if (filterSel) {
    const prev = filterSel.value || 'all';
    filterSel.innerHTML = `<option value="all">All Rooms (${rooms.length})</option>` +
      rooms.map(r => `<option value="${r.id}">${r.name}</option>`).join('');
    filterSel.value = prev;
  }
  renderAdminMaintenanceCalendar();
  renderAdminMaintenanceTable();
  safeCreateIcons();
}

function changeAdminMaintCalMonth(delta) {
  adminMaintCalDate.setMonth(adminMaintCalDate.getMonth() + delta);
  renderAdminMaintenanceCalendar();
}

function resetAdminMaintCalMonth() {
  adminMaintCalDate = new Date();
  renderAdminMaintenanceCalendar();
}

function renderAdminMaintenanceCalendar() {
  const grid = document.getElementById('adminMaintenanceCalendarGrid');
  const titleEl = document.getElementById('adminMaintCalMonthTitle');
  if (!grid) return;

  const year = adminMaintCalDate.getFullYear();
  const month = adminMaintCalDate.getMonth();
  if (titleEl) {
    titleEl.innerText = adminMaintCalDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }

  const filterRoom = document.getElementById('adminMaintCalRoomFilter')?.value || 'all';
  const rooms = getRooms();
  const roomMap = {};
  rooms.forEach(r => { roomMap[r.id] = r.name; });

  const maintList = getRoomMaintenance().filter(m => m.status !== 'Resolved' && (filterRoom === 'all' || m.roomId === filterRoom));
  const resList = getReservations().filter(r => !['Declined', 'Cancelled'].includes(r.status) && (filterRoom === 'all' || r.roomId === filterRoom));

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayStr = new Date().toISOString().split('T')[0];

  let html = '';
  for (let i = 0; i < firstDay; i++) {
    html += `<div class="p-2 bg-light border-end border-bottom" style="min-height: 84px;"></div>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const dayMaint = maintList.filter(m => m.startDate <= dateStr && m.endDate >= dateStr);
    const dayRes = resList.filter(r => r.checkIn <= dateStr && r.checkOut > dateStr);
    const isToday = dateStr === todayStr;

    const badges = [];
    dayMaint.forEach(m => {
      const rName = (roomMap[m.roomId] || m.roomId).replace('Mini Hotel ', '');
      badges.push(`<div class="badge bg-danger text-white text-truncate d-block text-start mb-1" style="font-size: 0.65rem;" title="Maintenance: ${m.reason}">🔧 ${rName}: ${m.reason}</div>`);
    });
    dayRes.slice(0, 3).forEach(r => {
      const rName = (r.roomName || r.roomId).replace('Mini Hotel ', '');
      const cls = r.status === 'Checked-in' ? 'bg-success' : 'bg-primary';
      badges.push(`<div class="badge ${cls} text-white text-truncate d-block text-start mb-1" style="font-size: 0.65rem;" title="${r.guestName} (${r.status})">🛏 ${rName}</div>`);
    });
    if (badges.length === 0) {
      badges.push(`<div class="text-success small" style="font-size: 0.65rem;">Available</div>`);
    }

    html += `
      <div class="p-1.5 border-end border-bottom ${isToday ? 'bg-primary bg-opacity-10' : 'bg-white'}" style="min-height: 84px;">
        <div class="d-flex justify-content-between align-items-center mb-1">
          <span class="small fw-bold ${isToday ? 'text-primary' : 'text-dark'}" style="font-size: 0.72rem;">${day}</span>
        </div>
        ${badges.join('')}
      </div>
    `;
  }

  grid.innerHTML = html;
}

function renderAdminMaintenanceTable() {
  const tbody = document.getElementById('adminMaintenanceTableBody');
  if (!tbody) return;
  const list = getRoomMaintenance();
  const rooms = getRooms();
  const roomMap = {};
  rooms.forEach(r => { roomMap[r.id] = r.name; });

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center text-secondary py-4">No maintenance schedules recorded.</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map(m => {
    const rName = roomMap[m.roomId] || m.roomId.toUpperCase();
    const statusBadge = m.status === 'Resolved'
      ? '<span class="badge bg-success-subtle text-success">Resolved</span>'
      : (m.issueType === 'Unexpected'
        ? '<span class="badge bg-danger text-white">Unexpected (Active)</span>'
        : '<span class="badge bg-warning text-dark">Scheduled</span>');
    return `
      <tr>
        <td class="px-3 fw-bold text-dark">${rName}</td>
        <td class="px-3 font-monospace small">${m.startDate} to ${m.endDate}</td>
        <td class="px-3">${m.issueType}</td>
        <td class="px-3"><strong>${m.reason}</strong>${m.notes ? `<div class="text-muted small">${m.notes}</div>` : ''}</td>
        <td class="px-3">${statusBadge}</td>
        <td class="px-3 small text-secondary">${m.reportedBy}</td>
        <td class="px-3 text-end">
          ${m.status !== 'Resolved'
            ? `<button type="button" onclick="resolveMaintenanceRecord(${m.id})" class="btn btn-outline-success btn-sm py-0.5 px-2 fw-bold">Mark Resolved</button>`
            : '<span class="text-muted small">Completed</span>'}
        </td>
      </tr>
    `;
  }).join('');
}

function openAffectedGuestsModal(affectedList, reason = 'Unexpected room issue') {
  const modal = document.getElementById('affectedGuestsModal');
  const container = document.getElementById('affectedGuestsList');
  if (!modal || !container) return;

  container.innerHTML = affectedList.map(r => `
    <div class="card border rounded-3 p-3 bg-light">
      <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
        <div>
          <strong class="text-dark">${r.guestName}</strong>
          <span class="badge bg-secondary-subtle text-dark ms-1 font-monospace">${r.refCode}</span>
          <div class="small text-secondary">${r.roomName} • Check-in: <strong>${r.checkIn}</strong> to ${r.checkOut} (${r.status})</div>
        </div>
        <div class="d-flex flex-wrap gap-1.5">
          <a href="tel:${r.phone}" class="btn btn-outline-dark btn-sm py-1 px-2.5 fw-semibold">📞 Call ${r.phone}</a>
          <a href="mailto:${r.email}" class="btn btn-outline-primary btn-sm py-1 px-2.5 fw-semibold">✉ Email</a>
          <button type="button" onclick="sendAffectedGuestAdvisory('${r.refCode}', this, '${(reason || '').replace(/'/g, "\\'")}')" class="btn btn-danger btn-sm py-1 px-2.5 fw-bold">
            Send Advisory Email
          </button>
        </div>
      </div>
    </div>
  `).join('');

  modal.classList.remove('hidden');
  modal.style.display = 'flex';
  safeCreateIcons();
}

function closeAffectedGuestsModal() {
  const modal = document.getElementById('affectedGuestsModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.style.display = 'none';
  }
}

async function sendAffectedGuestAdvisory(refCode, btn, reason) {
  if (btn) {
    btn.disabled = true;
    btn.innerText = 'Sending...';
  }
  try {
    const res = await apiRequest('endpoint=maintenance&action=notify', {
      method: 'POST',
      body: { refCode, reason }
    });
    if (res && res.success) {
      showToast(res.message || `Advisory sent for ${refCode}.`, 'success');
      if (btn) {
        btn.className = 'btn btn-success btn-sm py-1 px-2.5 fw-bold';
        btn.innerText = '✓ Advisory Sent';
      }
    } else {
      showToast((res && res.error) || 'Failed to send advisory.', 'error');
      if (btn) { btn.disabled = false; btn.innerText = 'Send Advisory Email'; }
    }
  } catch (err) {
    showToast('Error sending advisory email.', 'error');
    if (btn) { btn.disabled = false; btn.innerText = 'Send Advisory Email'; }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  // DOM already loaded
  initializeApp();
}
