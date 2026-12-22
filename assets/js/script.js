const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const findProduct = id => storeData.products.find(product => product.id === id) || storeData.products[7];
const productUrl = product => `product.html?id=${encodeURIComponent(product.id)}`;

function readList(key) {
  try { return JSON.parse(localStorage.getItem(`medizin-${key}`) || '[]'); }
  catch { return []; }
}

function saveList(key, value) {
  localStorage.setItem(`medizin-${key}`, JSON.stringify(value));
}

function showToast(message) {
  const toast = $('.toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

function updateCartCount() {
  const count = readList('cart').reduce((total, item) => total + item.quantity, 0);
  $$('.cart-count').forEach(label => { label.textContent = count; });
}

function initShop() {
  if (document.body.dataset.page !== 'shop') return;
  const params = new URLSearchParams(location.search);
  const category = params.get('category');
  const query = params.get('q')?.toLowerCase();
  const view = params.get('view');
  const wishlist = readList('wishlist');
  const cart = readList('cart');
  let count = 0;

  $('.shop-layout').classList.toggle('right-sidebar', params.get('layout') === 'right');
  $$('.shop-grid .product-card').forEach(card => {
    const id = new URL(card.querySelector('.product-title').href).searchParams.get('id');
    const product = findProduct(id);
    const visible = (!category || product.category.toLowerCase() === category.toLowerCase())
      && (!query || `${product.title} ${product.category}`.toLowerCase().includes(query))
      && (view !== 'wishlist' || wishlist.includes(id))
      && (!['cart', 'checkout'].includes(view) || cart.some(item => item.id === id));
    card.hidden = !visible;
    if (visible) count++;
  });

  $('.shop-page .section-heading h1').textContent = view === 'wishlist' ? 'My Wishlist'
    : view === 'cart' ? 'Shopping Cart'
    : view === 'checkout' ? 'Checkout'
    : category || 'Shop all products';
  $('.shop-page .section-heading span').textContent = `${count} product${count === 1 ? '' : 's'}`;
  $('#shop-empty').hidden = count > 0;
  $('#shop-checkout-button').hidden = view !== 'cart' || count === 0;
  const topCheckout = $('#shop-top-checkout');
  if (topCheckout) topCheckout.hidden = view === 'checkout';
  const pageHero = $('.shop-page .page-hero');
  if (pageHero) pageHero.hidden = view === 'cart';
  const catLabel = $('#category-label');
  if (catLabel) catLabel.textContent = category || 'All Categories';
  $$('#category-dropdown [data-cat]').forEach(link => {
    link.classList.toggle('active', link.dataset.cat.toLowerCase() === (category || '').toLowerCase());
  });
  const checkoutPanel = $('#checkout-panel');
  if (checkoutPanel) {
    checkoutPanel.hidden = view !== 'checkout' || count === 0;
    if (view === 'checkout' && count > 0) {
      const itemsWrap = $('#checkout-items');
      let total = 0;
      const rows = cart.map(entry => {
        const p = findProduct(entry.id);
        const unit = Number(String(p.price).replace(/[^0-9.]/g, '')) || 0;
        const line = unit * entry.quantity;
        total += line;
        return `<div class="checkout-item"><span>${p.title} &times; ${entry.quantity}</span><b>₹${line.toLocaleString('en-IN')}</b></div>`;
      }).join('');
      if (itemsWrap) itemsWrap.innerHTML = rows;
      const totalEl = $('#checkout-total-amount');
      if (totalEl) totalEl.textContent = `₹${total.toLocaleString('en-IN')}`;
    }
  }
}

function initProduct() {
  if (document.body.dataset.page !== 'product') return;
  const product = findProduct(new URLSearchParams(location.search).get('id'));
  document.title = `${product.title} — Maniratnam Equipment Agency`;
  $('.product-info .product-meta').textContent = product.category;
  $('.product-info h1').textContent = product.title;
  $('.product-hero-media img').src = productImage(product).src;
  $('.product-hero-media img').alt = product.title;
  $('.product-hero-media .badge').textContent = product.badge || '';
  $('.product-hero-media .badge').hidden = !product.badge;
  $('.detail-price .price').textContent = product.price;
  $('.detail-price .price').classList.toggle('sale-price', Boolean(product.old));
  $('.detail-price del').textContent = product.old || '';
  $('.detail-price del').hidden = !product.old;
  $('.quantity-row label').textContent = `${product.title} quantity`;
  const soldOut = product.badge === 'SOLD OUT';
  $('.in-stock').textContent = soldOut ? 'Sold out' : product.stock ? `●  ${product.stock} in stock` : 'Availability to be confirmed';
  $('[data-add-cart]').dataset.addCart = product.id;
  $('[data-add-cart]').disabled = soldOut;
  $('[data-add-cart]').textContent = soldOut ? 'Sold out' : 'Add to cart';
  $('[data-wishlist]').dataset.wishlist = product.id;
  const qtyInput = $('#quantity');
  if (qtyInput) {
    const existing = readList('cart').find(entry => entry.id === product.id);
    qtyInput.value = existing ? existing.quantity : 0;
  }
  const categoryLink = $('.breadcrumbs a[href^="shop.html?category"]');
  categoryLink.href = `shop.html?category=${encodeURIComponent(product.category)}`;
  categoryLink.textContent = product.category;
  $('#breadcrumb-product').textContent = product.title;
  $('.description p').textContent = `${product.title} is designed for convenient everyday use. Please review the product specifications and suitability before purchase.`;
  $('.product-info .socials a[href^="mailto:"]').href = `mailto:?subject=${encodeURIComponent(product.title)}`;
  renderReviews();
}

const heroSlides = [
  {eyebrow:'Personal', title:'Digital<br>Thermometer', copy:'Check temperatures quickly and comfortably at home.', image:'assets/images/home-03-slider-slide-01-image.png', alt:'Three digital thermometers', href:'product.html?id=digital-thermometer', discount:'HOT'},
  {eyebrow:'Diagnostic Care', title:'ECG Monitor &amp;<br>Diagnostic Kit', copy:'Accurate vital-sign monitoring, stethoscope, and sterile clinical essentials for hospitals and clinics.', image:'assets/images/hero-ecg-monitor.png', alt:'ECG patient monitor with stethoscope and syringe', href:'shop.html?category=Hospital%20Equipment', discount:'-15%'},
  {eyebrow:'Hospital Equipment', title:'Acoustic<br>Stethoscope', copy:'Precision dual-head stainless steel stethoscope engineered for clear, reliable clinical auscultation.', image:'assets/images/hero-stethoscope.png', alt:'Blue acoustic dual-head stethoscope', href:'shop.html?category=Hospital%20Equipment', discount:'HOT'}
];
let heroSlideIndex = 1;

function selectHeroSlide(index) {
  heroSlideIndex = index;
  const slide = heroSlides[index];
  if (!$('.hero')) return;
  $('.hero-kicker > span:last-child').textContent = slide.eyebrow;
  $('.hero-kicker .badge:nth-child(2)').textContent = slide.discount;
  $('.hero h1').innerHTML = slide.title;
  $('.hero-copy p').textContent = slide.copy;
  $('.hero-button').href = slide.href;
  $('.hero-image').src = slide.image;
  $('.hero-image').alt = slide.alt;
  $$('.hero-dots button').forEach((button, position) => {
    button.classList.toggle('active', position === index);
    button.setAttribute('aria-current', position === index ? 'true' : 'false');
  });
}

if ($('.hero')) {
  setInterval(() => selectHeroSlide((heroSlideIndex + 1) % heroSlides.length), 5000);
}

const testimonials = [
  ['Great quality!', 'This is a great design and I hope that we will create a website with a good signature. ThemeMove team is reactive and kind. Thanks for the help so far.', 'Luke Olfert', '/ Web Developer, Canada'],
  ['Very satisfied!', 'This machine works much better and is reliable for everyday use.', 'Sally Ramsey', '/ Customer'],
  ['Great compressor!', 'They arrived on time and both are working properly.', 'Sue Gibson', '/ Customer'],
  ['Great product and delivery', 'The product is small and compact for travel.', 'Rosie Hunter', '/ Customer'],
  ['Nice Services!', 'The product was well packed and shipping was fast.', 'Roxie Sharp', '/ Customer']
];
let testimonialIndex = 0;

function moveTestimonial(direction) {
  testimonialIndex = (testimonialIndex + direction + testimonials.length) % testimonials.length;
  const [title, text, author, role] = testimonials[testimonialIndex];
  $('#quote-title').textContent = title;
  $('#quote-text').textContent = text;
  $('#quote-author').textContent = author;
  $('#quote-role').textContent = role;
  $('#quote-number').textContent = String(testimonialIndex + 1).padStart(2, '0');
}

function renderReviews() {
  const list = $('#review-list');
  if (!list) return;
  const id = new URLSearchParams(location.search).get('id') || 'temperature-gun';
  const reviews = readList(`reviews-${id}`);
  const average = reviews.length ? Math.round(reviews.reduce((sum, review) => sum + Number(review.rating), 0) / reviews.length) : 0;
  $('#detail-rating').textContent = '\u2605'.repeat(average);
  $('#detail-review-count').textContent = reviews.length ? `(${reviews.length} review${reviews.length === 1 ? '' : 's'})` : 'No reviews yet';
  list.replaceChildren(...reviews.map(review => {
    const item = document.createElement('div');
    const heading = document.createElement('b');
    const text = document.createElement('p');
    item.className = 'review-item';
    heading.textContent = `${'\u2605'.repeat(Number(review.rating))}  ${review.name}`;
    text.textContent = review.text;
    item.append(heading, text);
    return item;
  }));
}

function startDealClock() {
  const clock = $('#deal-clock');
  if (!clock) return;
  const key = 'medizin-deal-expiry';
  let expiry = Number(localStorage.getItem(key));
  if (!expiry) {
    expiry = Date.now() + ((10 * 60 + 1) * 60 + 19) * 1000;
    localStorage.setItem(key, expiry);
  }
  function tick() {
    const remaining = Math.max(0, Math.floor((expiry - Date.now()) / 1000));
    const hours = Math.floor(remaining / 3600);
    const minutes = Math.floor(remaining % 3600 / 60);
    const seconds = remaining % 60;
    clock.textContent = [hours, minutes, seconds].map(value => String(value).padStart(2, '0')).join(' : ');
    if (!remaining && timer) clearInterval(timer);
  }
  let timer;
  tick();
  if (expiry > Date.now()) timer = setInterval(tick, 1000);
}

function openPanel(type) {
  const drawer = $('.drawer');
  const content = $('.drawer-content');
  $('.drawer-backdrop').hidden = false;
  drawer.hidden = false;
  if (type === 'cart') {
    const items = readList('cart');
    content.innerHTML = `<h2>Shopping Cart</h2>${items.length ? items.map(item => `<div class="drawer-item"><a href="${productUrl(findProduct(item.id))}">${findProduct(item.id).title}</a><span>× ${item.quantity}</span><button data-remove-cart="${item.id}" aria-label="Remove item">×</button></div>`).join('') + '<div class="drawer-actions"><a class="button" href="shop.html?view=cart">View cart</a><button class="clear-cart-btn" data-clear-cart="" type="button">Clear all</button></div>' : '<p>Your cart is empty.</p>'}`;
  } else if (type === 'wishlist') {
    const items = readList('wishlist');
    content.innerHTML = `<h2>My Wishlist</h2>${items.length ? items.map(id => `<div class="drawer-item"><a href="${productUrl(findProduct(id))}">${findProduct(id).title}</a><button data-remove-wishlist="${id}" aria-label="Remove item">×</button></div>`).join('') + '<a class="button" href="shop.html?view=wishlist">View wishlist</a>' : '<p>Your wishlist is empty.</p>'}`;
  } else {
    let user = null;
    try { user = JSON.parse(localStorage.getItem('medizin-user') || 'null'); } catch {}
    if (user && user.identity) {
      const initial = user.identity.trim().charAt(0).toUpperCase() || 'U';
      content.innerHTML = `
        <h2>My Account</h2>
        <div class="account-profile">
          <span class="account-avatar">${initial}</span>
          <div>
            <small>Signed in as</small>
            <b id="account-identity"></b>
          </div>
        </div>
        <div class="account-links">
          <a class="button" href="shop.html?view=cart">View Shopping Cart</a>
          <a class="button account-secondary-btn" href="shop.html?view=wishlist">View Wishlist</a>
          <button class="account-logout-btn" id="account-logout-btn" type="button">Sign Out</button>
        </div>
      `;
      $('#account-identity').textContent = user.identity;
    } else {
      content.innerHTML = `
        <h2>My Account</h2>
        <p class="account-sub">Sign in to manage your cart, wishlist, and orders.</p>
        <form class="account-form" id="account-login-form">
          <label class="sr-only" for="login-identity">Email or Mobile</label>
          <input id="login-identity" name="identity" placeholder="Email or +91 mobile number" required type="text"/>
          <label class="sr-only" for="login-password">Password</label>
          <input id="login-password" name="password" placeholder="Password" required type="password"/>
          <button class="button" type="submit">Sign In</button>
        </form>
      `;
    }
  }
}

function bumpCartBadge() {
  $$('.cart-count').forEach(badge => {
    badge.classList.add('bump');
    setTimeout(() => badge.classList.remove('bump'), 250);
  });
}

function setCartItemQuantity(id, quantity) {
  let cart = readList('cart');
  if (quantity <= 0) {
    const hadItem = cart.some(entry => entry.id === id);
    cart = cart.filter(entry => entry.id !== id);
    saveList('cart', cart);
    updateCartCount();
    if (hadItem) showToast('Removed from cart');
    return;
  }
  const item = cart.find(entry => entry.id === id);
  if (item) item.quantity = quantity;
  else cart.push({id, quantity});
  saveList('cart', cart);
  updateCartCount();
  bumpCartBadge();
}

document.addEventListener('click', event => {
  const catTrigger = event.target.closest('.custom-select-trigger');
  if (catTrigger) {
    const wrap = catTrigger.closest('.custom-select');
    const open = wrap.classList.toggle('open');
    catTrigger.setAttribute('aria-expanded', open);
  } else if (!event.target.closest('.custom-select')) {
    const wrap = $('#category-dropdown');
    if (wrap) {
      wrap.classList.remove('open');
      wrap.querySelector('.custom-select-trigger')?.setAttribute('aria-expanded', 'false');
    }
  }

  const dropdown = event.target.closest('.nav-dropdown > button');
  if (dropdown) {
    const open = dropdown.parentElement.classList.toggle('open');
    dropdown.setAttribute('aria-expanded', open);
    $$('.nav-dropdown').filter(item => item !== dropdown.parentElement).forEach(item => {
      item.classList.remove('open');
      item.querySelector('button').setAttribute('aria-expanded', 'false');
    });
  }

  if (event.target.closest('#menu-toggle')) {
    const open = $('#main-nav').classList.toggle('mobile-open');
    $('#menu-toggle').setAttribute('aria-expanded', open);
  }

  const panelButton = event.target.closest('[data-panel]');
  if (panelButton) openPanel(panelButton.dataset.panel);
  if (event.target.closest('.drawer-close') || event.target.classList.contains('drawer-backdrop')) {
    $('.drawer').hidden = true;
    $('.drawer-backdrop').hidden = true;
  }

  const qtyButton = event.target.closest('[data-qty-step]');
  if (qtyButton) {
    const input = $('#quantity');
    const addBtn = $('[data-add-cart]');
    if (input) {
      const min = 0;
      const max = Number(input.max) || 99;
      const next = Math.min(max, Math.max(min, (Number(input.value) || 0) + Number(qtyButton.dataset.qtyStep)));
      if (addBtn?.disabled && next > 0) return;
      input.value = next;
      if (addBtn?.dataset.addCart) {
        setCartItemQuantity(addBtn.dataset.addCart, next);
        if (next > 0) showToast('Cart updated');
      }
    }
  }

  const addButton = event.target.closest('[data-add-cart]');
  if (addButton) {
    const input = $('#quantity');
    const current = Number(input?.value) || 0;
    const quantity = current > 0 ? current : 1;
    if (input && current <= 0) input.value = 1;
    setCartItemQuantity(addButton.dataset.addCart, quantity);
    showToast('Added to cart');
  }

  const wishlistButton = event.target.closest('[data-wishlist]');
  if (wishlistButton) {
    const wishlist = readList('wishlist');
    if (!wishlist.includes(wishlistButton.dataset.wishlist)) wishlist.push(wishlistButton.dataset.wishlist);
    saveList('wishlist', wishlist);
    showToast('Added to wishlist');
  }

  const removeButton = event.target.closest('[data-remove-cart], [data-remove-wishlist]');
  if (removeButton) {
    const type = removeButton.hasAttribute('data-remove-cart') ? 'cart' : 'wishlist';
    const id = removeButton.dataset.removeCart || removeButton.dataset.removeWishlist;
    saveList(type, readList(type).filter(item => (type === 'cart' ? item.id : item) !== id));
    updateCartCount();
    if (type === 'cart' && $('[data-add-cart]')?.dataset.addCart === id && $('#quantity')) {
      $('#quantity').value = 0;
    }
    openPanel(type);
  }

  if (event.target.closest('[data-clear-cart]')) {
    saveList('cart', []);
    updateCartCount();
    if ($('#quantity')) $('#quantity').value = 0;
    openPanel('cart');
    initShop();
    showToast('Cart cleared');
  }

  if (event.target.closest('#account-logout-btn')) {
    localStorage.removeItem('medizin-user');
    showToast('Signed out');
    openPanel('account');
  }

  if (event.target.closest('.back-top')) scrollTo({top:0, behavior:'smooth'});
  const checkoutTrigger = event.target.closest('[data-checkout]');
  if (checkoutTrigger) {
    event.preventDefault();
    if (!readList('cart').length) showToast('Your cart is empty.');
    else location.href = 'shop.html?view=checkout';
  }
  if (event.target.closest('#language-button')) showToast('English is the available language.');

  const dot = event.target.closest('.hero-dots button');
  if (dot) selectHeroSlide($$('.hero-dots button').indexOf(dot));
  if (event.target.closest('.quote-next')) moveTestimonial(1);
  if (event.target.closest('.quote-prev')) moveTestimonial(-1);
});

$('#newsletter-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const email = event.target.querySelector('input').value;
  const subscribers = readList('subscribers');
  if (!subscribers.includes(email)) subscribers.push(email);
  saveList('subscribers', subscribers);
  $('.newsletter .form-note').textContent = 'Thanks for subscribing!';
  event.target.reset();
});

$('#contact-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.target);
  const subject = encodeURIComponent(`${form.get('subject')} — Maniratnam Equipment Agency contact from ${form.get('full')}`);
  const body = encodeURIComponent(`From: ${form.get('full')} <${form.get('email')}>\n\n${form.get('message')}`);
  location.href = `mailto:contact@medizin.com?subject=${subject}&body=${body}`;
  $('.contact-form-section .form-note').textContent = 'Your email app will open with this message.';
});

$('#review-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.target);
  const id = new URLSearchParams(location.search).get('id') || 'temperature-gun';
  const reviews = readList(`reviews-${id}`);
  reviews.push({name:form.get('name'), rating:form.get('rating'), text:form.get('review')});
  saveList(`reviews-${id}`, reviews);
  event.target.reset();
  renderReviews();
});

function syncStickyHeader() {
  const header = $('.main-header');
  if (header) header.classList.toggle('is-stuck', scrollY > 44);
  const backTop = $('.back-top');
  if (backTop) backTop.classList.toggle('visible', scrollY > 300);
}
addEventListener('scroll', syncStickyHeader, {passive: true});
syncStickyHeader();

document.addEventListener('submit', event => {
  if (event.target.id === 'checkout-form') {
    event.preventDefault();
    const form = new FormData(event.target);
    const total = $('#checkout-total-amount')?.textContent || '₹0';
    const orderId = `MEA-${Math.floor(10000 + Math.random() * 90000)}`;
    saveList('cart', []);
    updateCartCount();
    $('.checkout-grid').hidden = true;
    $('#checkout-success').hidden = false;
    $('#checkout-success-text').textContent = `Order ${orderId} (${total}, ${form.get('payment')}) for ${form.get('fullName')} at ${form.get('address')}, ${form.get('city')} - ${form.get('pincode')} has been placed. Our Varanasi team will contact you at ${form.get('phone')}.`;
    showToast('Order placed successfully');
  }

  if (event.target.id === 'account-login-form') {
    event.preventDefault();
    const form = new FormData(event.target);
    const identity = String(form.get('identity') || '').trim();
    if (!identity) return;
    localStorage.setItem('medizin-user', JSON.stringify({identity, signedInAt: Date.now()}));
    showToast('Signed in successfully');
    openPanel('account');
  }
});

if (document.body.dataset.page === 'home') {
  const popup = $('#promo-popup');
  if (popup) {
    setTimeout(() => { popup.hidden = false; }, 6000);
    popup.addEventListener('click', event => {
      if (event.target === popup || event.target.closest('#promo-popup-close')) {
        popup.hidden = true;
      }
    });
  }
}

initShop();
initProduct();
updateCartCount();
startDealClock();
