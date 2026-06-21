// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Auto-update footer year
const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ============ PROJECT CATEGORY ACCORDION ============
// Each category (SQL / Power BI / Combined) opens independently.
// Clicking a project link inside still navigates to GitHub as normal —
// only the toggle button expands/collapses the list.
document.querySelectorAll('.proj-cat-toggle').forEach(toggle => {
  toggle.addEventListener('click', () => {
    const catEl = toggle.closest('.proj-cat');
    if (!catEl) return;

    const isOpen = catEl.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
  });
});

// ============ CREDENTIAL LIGHTBOX ============
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

// Open lightbox when credential card is clicked
document.querySelectorAll('.cred-card').forEach(card => {
  card.addEventListener('click', () => {
    const imgSrc = card.getAttribute('data-img');
    const caption = card.getAttribute('data-caption');

    // Validate image source exists
    if (!imgSrc || imgSrc.trim() === '') {
      console.warn('Image source is missing for this credential');
      return;
    }

    lightboxCaption.textContent = caption || '';
    lightboxImg.alt = caption || 'Certificate Image';
    lightboxImg.src = imgSrc;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');

    // Set focus to close button for accessibility
    lightboxClose.focus();
  });
});

// Close lightbox function
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
}

// Close button click
if (lightboxClose) {
  lightboxClose.addEventListener('click', closeLightbox);
}

// Close when clicking outside the image
if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
}

// Close with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) {
    closeLightbox();
  }
});

// Handle image load errors (e.g. file missing from assets/images/)
if (lightboxImg) {
  lightboxImg.addEventListener('error', () => {
    if (!lightboxImg.src) return; // ignore the reset-to-empty case
    console.error('Failed to load image:', lightboxImg.src);
    lightboxCaption.textContent = 'Image could not be loaded. Check that the file exists in ./assets/images/ with this exact name.';
  });
}