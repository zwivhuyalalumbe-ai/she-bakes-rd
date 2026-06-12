/* =============================================
   SHE BAKES RD — JAVASCRIPT
   js/main.js
   ============================================= */

/* ── MOBILE NAV TOGGLE ── */
const navToggle = document.getElementById('nav-toggle');
const navLinks  = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});


/* ── LIGHTBOX ── */
function openLightbox(el) {
  const img = el.querySelector('img');
  document.getElementById('lightbox-img').src = img.src;
  document.getElementById('lightbox-img').alt = img.alt;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('lightbox').addEventListener('click', function(e) {
  if (e.target === this) closeLightbox();
});

document.getElementById('lightbox-close').addEventListener('click', closeLightbox);

// Close lightbox with Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});


/* ── IMAGE UPLOAD PREVIEW ── */
const uploadInput = document.getElementById('inspo-upload');
const uploadPreview = document.getElementById('upload-preview');
const uploadZone = document.getElementById('upload-zone');

uploadInput.addEventListener('change', handleUpload);

// Drag and drop support
uploadZone.addEventListener('dragover', e => {
  e.preventDefault();
  uploadZone.style.borderColor = 'var(--rose)';
  uploadZone.style.background  = 'rgba(245,217,217,0.25)';
});

uploadZone.addEventListener('dragleave', () => {
  uploadZone.style.borderColor = '';
  uploadZone.style.background  = '';
});

uploadZone.addEventListener('drop', e => {
  e.preventDefault();
  uploadZone.style.borderColor = '';
  uploadZone.style.background  = '';
  const files = e.dataTransfer.files;
  showPreviews(files);
});

function handleUpload(e) {
  showPreviews(e.target.files);
}

function showPreviews(files) {
  uploadPreview.innerHTML = '';
  Array.from(files).forEach(file => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const img = document.createElement('img');
      img.src = ev.target.result;
      img.alt = file.name;
      uploadPreview.appendChild(img);
    };
    reader.readAsDataURL(file);
  });
}


/* ── EVENT DATE — minimum 7 days from today ── */
const dateInput = document.getElementById('event-date');
const minDate   = new Date();
minDate.setDate(minDate.getDate() + 7);
dateInput.min   = minDate.toISOString().split('T')[0];


/* ── ORDER FORM SUBMISSION ── */
// NOTE: This currently shows a success message locally.
// To actually send the form data to your friend's email or WhatsApp,
// connect it to a service like Formspree (free) or EmailJS.
// See the README.md for instructions.

document.getElementById('submit-btn').addEventListener('click', submitOrder);

function submitOrder() {
  const name  = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const date  = document.getElementById('event-date').value;

  if (!name || !phone || !date) {
    alert('Please fill in your name, WhatsApp number, and event date before submitting.');
    return;
  }

  // Hide form, show success message
  document.getElementById('order-form-wrap').style.display = 'none';
  const success = document.getElementById('form-success');
  success.style.display = 'block';
  success.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

document.querySelector('.carousel').addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 40) {
    diff > 0 ? next() : prev();
    resetTimer();
  }
});

startTimer();