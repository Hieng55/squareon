import logoUrl from "../../images/logo/logo (6).png";
import facebookIconUrl from "../../images/icons/facebook.svg";
import instagramIconUrl from "../../images/icons/instagram.svg";
import googleIconUrl from "../../images/icons/google.svg";

const googleUrl =
  "https://www.google.com/search?q=Square+One+Nails+and+Spa+36099+Euclid+Ave%2C+Willoughby%2C+OH+44094";
const directionsUrl =
  "https://www.google.com/maps/search/?api=1&query=36099%20Euclid%20Ave%2C%20Willoughby%2C%20OH%2044094";

function headerTemplate() {
  return `
    <header class="site-header" id="top">
      <a class="brand" href="index.html" aria-label="Square One Nails and Spa home">
        <img src="${logoUrl}" alt="Square One Nails and Spa" width="686" height="456" />
      </a>
      <button class="menu-toggle" type="button" aria-label="Open navigation" aria-controls="primary-navigation" aria-expanded="false">
        <morph-icon id="menu-icon" icon="M4 6h16M4 12h16M4 18h16" size="20" color="#ffffff" aria-hidden="true">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
        </morph-icon>
      </button>
      <nav class="main-nav" id="primary-navigation" aria-label="Primary navigation">
        <a data-nav="home" href="index.html">Home</a>
        <a data-nav="about" href="about.html">About Us</a>
        <a data-nav="services" href="services.html">Services</a>
        <a data-nav="gallery" href="gallery.html">Gallery</a>
        <a data-nav="contact" href="contact.html">Contact Us</a>
      </nav>
      <a class="phone-button" href="tel:+14407106624" aria-label="Call Square One Nails and Spa at 440-710-6624">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.05 3.5 9.2 8.3a1.1 1.1 0 0 1-.28 1.27l-1.3 1.08a13.22 13.22 0 0 0 5.75 5.75l1.08-1.3a1.1 1.1 0 0 1 1.27-.28l4.8 2.15a1.1 1.1 0 0 1 .63 1.18 3.47 3.47 0 0 1-3.45 2.85C9.6 21 3 14.4 3 6.3a3.47 3.47 0 0 1 2.85-3.45 1.1 1.1 0 0 1 1.2.65Z" /></svg>
      </a>
    </header>`;
}

function footerTemplate() {
  return `
    <footer class="site-footer">
      <span class="site-footer__watermark" aria-hidden="true">Square One</span>
      <div class="site-footer__content">
        <div class="site-footer__brand">
          <a href="index.html" aria-label="Square One Nails and Spa home"><img src="${logoUrl}" alt="Square One Nails and Spa" width="686" height="456" /></a>
          <p>Modern nail artistry and relaxing spa care in Willoughby, Ohio. Beautiful details, thoughtful service, and time made just for you.</p>
          <div class="site-footer__socials" aria-label="Square One social links">
            <a href="https://www.facebook.com/SquareOneWilloughby/" target="_blank" rel="noopener noreferrer" aria-label="Square One Nails and Spa on Facebook"><img src="${facebookIconUrl}" alt="" width="18" height="18" /></a>
            <a href="https://www.instagram.com/squareonenailsandspa/" target="_blank" rel="noopener noreferrer" aria-label="Square One Nails and Spa on Instagram"><img src="${instagramIconUrl}" alt="" width="18" height="18" /></a>
            <a href="${googleUrl}" target="_blank" rel="noopener noreferrer" aria-label="Square One Nails and Spa on Google"><img src="${googleIconUrl}" alt="" width="18" height="18" /></a>
          </div>
        </div>
        <nav class="footer-card footer-links" aria-label="Footer navigation">
          <h2>Quick Links</h2>
          <a href="index.html">Home</a><a href="about.html">About Us</a><a href="services.html">Services</a><a href="gallery.html">Gallery</a><a href="reviews.html">Reviews</a><a href="contact.html">Contact</a>
        </nav>
        <div class="footer-card footer-contact">
          <h2>Contact Info</h2><strong>Address</strong><address>36099 Euclid Ave<br />Willoughby, OH 44094</address><strong>Phone</strong><a href="tel:+14407106624">(440) 710-6624</a>
          <a class="footer-card__button" href="${directionsUrl}" target="_blank" rel="noopener noreferrer">Get Directions</a>
        </div>
        <div class="footer-card footer-hours">
          <h2>Business Hours</h2><dl><div><dt>Mon</dt><dd>Closed</dd></div><div><dt>Tue – Fri</dt><dd>10 AM – 7 PM</dd></div><div><dt>Sat</dt><dd>10 AM – 6 PM</dd></div><div><dt>Sun</dt><dd>10 AM – 5 PM</dd></div></dl>
        </div>
      </div>
      <div class="site-footer__bottom"><p>© 2026 Square One Nails &amp; Spa. All Rights Reserved.</p></div>
    </footer>`;
}

export function renderLayout() {
  const headerMount = document.querySelector("[data-site-header]");
  const footerMount = document.querySelector("[data-site-footer]");
  if (headerMount) headerMount.outerHTML = headerTemplate();
  if (footerMount) footerMount.outerHTML = footerTemplate();

  const page = document.body.dataset.page;
  document.querySelector(`[data-nav="${page}"]`)?.classList.add("active");
}
