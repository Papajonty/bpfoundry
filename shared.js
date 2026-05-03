// B.P. Engineers — Shared Components
// Include this script on every page

const NAV_HTML = `
<nav>
  <a href="index.html" class="logo">
    <svg class="logo-svg" viewBox="0 0 44 44" fill="none">
      <rect width="44" height="44" fill="#f07d1a"/>
      <text x="22" y="30" font-family="Oswald,sans-serif" font-weight="700" font-size="20" fill="#fff" text-anchor="middle" letter-spacing="1">BP</text>
      <rect x="6" y="36" width="32" height="2" fill="rgba(255,255,255,0.4)"/>
    </svg>
    <div class="logo-text">
      <div class="logo-name">B.P. Engineers</div>
      <div class="logo-tag">Strength · Precision · Reliability</div>
    </div>
  </a>
  <div class="nav-links">
    <a href="index.html" data-page="index">Home</a>
    <a href="about.html" data-page="about">About</a>
    <a href="products.html" data-page="products">Products</a>
    <a href="blog.html" data-page="blog">Knowledge</a>
    <a href="contact.html" data-page="contact">Contact</a>
  </div>
  <a href="quote.html" class="nav-cta">Get a Quote</a>
  <div class="hamburger" onclick="toggleMenu()">
    <span></span><span></span><span></span>
  </div>
</nav>
<div class="mobile-menu" id="mobileMenu">
  <a href="index.html">Home</a>
  <a href="about.html">About</a>
  <a href="products.html">Products</a>
  <a href="blog.html">Knowledge Base</a>
  <a href="contact.html">Contact</a>
  <a href="quote.html" style="color:var(--orange);">Get a Quote →</a>
</div>`;

const TICKER_HTML = `
<div class="ticker" aria-hidden="true">
  <div class="ticker-track">
    <span class="ticker-item">Moulding Boxes<span class="ticker-sep"></span></span>
    <span class="ticker-item">Pouring Ladles<span class="ticker-sep"></span></span>
    <span class="ticker-item">Casting Flasks<span class="ticker-sep"></span></span>
    <span class="ticker-item">Conveyor Systems<span class="ticker-sep"></span></span>
    <span class="ticker-item">Sand Rollers<span class="ticker-sep"></span></span>
    <span class="ticker-item">Sand Hoppers<span class="ticker-sep"></span></span>
    <span class="ticker-item">CNC Machining<span class="ticker-sep"></span></span>
    <span class="ticker-item">Sheet Metal Fabrication<span class="ticker-sep"></span></span>
    <span class="ticker-item">Structural Welding<span class="ticker-sep"></span></span>
    <span class="ticker-item">Custom OEM Manufacturing<span class="ticker-sep"></span></span>
    <span class="ticker-item">Est. 1990 · Punjab, India<span class="ticker-sep"></span></span>
    <span class="ticker-item">Moulding Boxes<span class="ticker-sep"></span></span>
    <span class="ticker-item">Pouring Ladles<span class="ticker-sep"></span></span>
    <span class="ticker-item">Casting Flasks<span class="ticker-sep"></span></span>
    <span class="ticker-item">Conveyor Systems<span class="ticker-sep"></span></span>
    <span class="ticker-item">Sand Rollers<span class="ticker-sep"></span></span>
    <span class="ticker-item">Sand Hoppers<span class="ticker-sep"></span></span>
    <span class="ticker-item">CNC Machining<span class="ticker-sep"></span></span>
    <span class="ticker-item">Sheet Metal Fabrication<span class="ticker-sep"></span></span>
    <span class="ticker-item">Structural Welding<span class="ticker-sep"></span></span>
    <span class="ticker-item">Custom OEM Manufacturing<span class="ticker-sep"></span></span>
    <span class="ticker-item">Est. 1990 · Punjab, India<span class="ticker-sep"></span></span>
  </div>
</div>`;

const FOOTER_HTML = `
<footer>
  <div class="footer-top">
    <div class="footer-brand">
      <div class="logo-name">B.P. Engineers</div>
      <p>Manufacturers of sand casting foundry equipment since 1990. Moulding boxes, pouring ladles, conveyor systems and sand handling equipment — built in Punjab for foundries across India.</p>
      <div class="footer-social">
        <a href="https://wa.me/919878042569" target="_blank" title="WhatsApp">
          <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        </a>
        <a href="mailto:bpengineerschd@yahoo.com" title="Email">
          <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
        </a>
      </div>
    </div>
    <div class="footer-col">
      <h4>Products</h4>
      <a href="products.html#casting">Moulding Boxes</a>
      <a href="products.html#casting">Pouring Ladles</a>
      <a href="products.html#casting">Flask Equipment</a>
      <a href="products.html#sand">Conveyor Systems</a>
      <a href="products.html#sand">Sand Rollers</a>
      <a href="products.html#fab">CNC Machining</a>
    </div>
    <div class="footer-col">
      <h4>Company</h4>
      <a href="about.html">About Us</a>
          <a href="blog.html">Knowledge Base</a>
      <a href="quote.html">Get a Quote</a>
      <a href="contact.html">Contact</a>
    </div>
    <div class="footer-col">
      <h4>Contact</h4>
      <p>Mubarikpur, Ramgarh Road<br>Punjab, India</p>
      <a href="tel:+919878042569">+91 98780 42569</a>
      <a href="tel:+919815953331">+91 98159 53331</a>
      <a href="tel:+916280005358">+91 62800 05358</a>
      <a href="mailto:bpengineerschd@yahoo.com">bpengineerschd@yahoo.com</a>
    </div>
  </div>
  <div class="footer-bottom">
    <div class="footer-copy">&copy; 2025 B.P. Engineers. All rights reserved. · Est. 1990 · Mubarikpur, Punjab</div>
    <div class="footer-domain">bpfoundry.in</div>
  </div>
</footer>
<a href="https://wa.me/919878042569" class="wa" title="WhatsApp Us" target="_blank" rel="noopener">
  <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
</a>`;

const WA_HTML = ``;

// Inject components
document.getElementById('nav-placeholder').innerHTML = NAV_HTML;
document.getElementById('footer-placeholder').innerHTML = FOOTER_HTML;
if(document.getElementById('ticker-placeholder')){
  document.getElementById('ticker-placeholder').innerHTML = TICKER_HTML;
}

// Set active nav link
const page = document.body.dataset.page;
document.querySelectorAll('.nav-links a').forEach(a => {
  if(a.dataset.page === page) a.classList.add('active');
});

// Mobile menu toggle
function toggleMenu(){
  document.getElementById('mobileMenu').classList.toggle('open');
}