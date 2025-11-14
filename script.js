// site-wide helpers
document.addEventListener('DOMContentLoaded', () => {
  // dark mode toggle
  const darkToggle = document.getElementById('darkToggle');
  if(darkToggle){
    const current = localStorage.getItem('tpro_dark') === '1';
    if(current) document.documentElement.classList.add('dark');
    darkToggle.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('tpro_dark', isDark ? '1' : '0');
    });
  }

  // search from home header (if present)
  const searchInput = document.getElementById('searchInput');
  if(searchInput){
    searchInput.addEventListener('input', e => {
      const q = e.target.value.trim().toLowerCase();
      // if user types a package name, redirect to packages with query param (simple demo)
      if(q.length >= 2){
        // highlight packages page; in a full app you'd filter server-side
      }
    });
  }

  // prefill from session (when coming from packages)
  const pre = sessionStorage.getItem('prefill');
  if(pre){
    const placeEl = document.getElementById('place');
    if(placeEl) placeEl.value = pre;
    sessionStorage.removeItem('prefill');
    // scroll to booking if on index
    if(window.location.pathname.endsWith('index.html') || window.location.pathname === '/' ){
      const booking = document.getElementById('booking');
      if(booking) booking.scrollIntoView({behavior:'smooth', block:'start'});
    }
  }
});

// ---------- BOOKINGS & LocalStorage ----------
function _getBookings(){
  const raw = localStorage.getItem('tpro_bookings');
  return raw ? JSON.parse(raw) : [];
}
function _saveBooking(obj){
  const list = _getBookings();
  list.push(obj);
  localStorage.setItem('tpro_bookings', JSON.stringify(list));
}

// Quick book from cards
function quickBook(place){
  const placeSel = document.getElementById('place');
  if(placeSel) {
    placeSel.value = place;
    const booking = document.getElementById('booking');
    if(booking) booking.scrollIntoView({behavior:'smooth'});
  } else {
    // if not on index, go to index and prefill
    sessionStorage.setItem('prefill', place);
    window.location.href = 'index.html#booking';
  }
}

// Booking submit (with mock payment)
function submitBooking(e){
  if(e) e.preventDefault();
  const name = document.getElementById('name')?.value?.trim();
  const email = document.getElementById('email')?.value?.trim();
  const place = document.getElementById('place')?.value;
  const date = document.getElementById('date')?.value;
  const guests = document.getElementById('guests')?.value || 1;
  const pm = document.getElementById('paymentMethod')?.value || 'mock';
  const msgEl = document.getElementById('message');

  if(!name || !email || !place || !date){
    if(msgEl) msgEl.textContent = 'Please complete all fields.';
    alert('Please fill all fields!');
    return;
  }

  // simulate payment flow for 'mock' method
  if(pm === 'mock'){
    // small confirmation step (mock)
    const ok = confirm(`Proceed to mock payment for ${place} on ${date}?`);
    if(!ok) return;
    // simulate success
  }

  const booking = { name, email, place, date, guests, createdAt: new Date().toISOString() };
  _saveBooking(booking);

  if(msgEl) {
    msgEl.textContent = 'Booking successful! Check Admin -> Bookings (stored in LocalStorage).';
    setTimeout(()=> msgEl.textContent = '', 4000);
  }
  // clear form
  document.getElementById('bookingForm')?.reset();
  // optional: show booking list
  showBookingHistory();
}

// show simple booking modal / list (inline)
function showBookingHistory(){
  const list = _getBookings();
  if(list.length === 0) return alert('No bookings yet.');
  const html = list.map((b, i) => `${i+1}. ${b.name} — ${b.place} — ${b.date} (${b.guests} pax)`).join('\n');
  alert('Your bookings:\n\n' + html);
}

// ------------- Login & Admin helpers (already used on each page) --------------
// (Login handled in login.html; admin checks sessionStorage)

// ------------- Small utilities ---------------
function gotoPackage(name){
  // simple navigation stub
  sessionStorage.setItem('prefill', name);
  window.location.href = 'packages.html';
}
