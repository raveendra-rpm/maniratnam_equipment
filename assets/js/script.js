const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const findProduct = id => storeData.products.find(product => product.id === id) || storeData.products[7];
const productUrl = product => `product.html?id=${encodeURIComponent(product.id)}`;
const priceText = product => product.price || 'Price on request';
const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const categoryUrl = name => `shop.html?category=${encodeURIComponent(name)}`;

function cardHtml(product, cartQty = 0) {
  const img = productImage(product);
  const badgeLabel = product.badge || '';
  return `<a aria-label="View ${esc(product.title)}" class="product-media" href="${productUrl(product)}">`
    + (badgeLabel ? `<span class="badge">${esc(badgeLabel)}</span>` : '')
    + `<img alt="${esc(product.title)}" class="product-image" height="400" loading="lazy" src="${img.src}" width="400"/></a>`
    + `<div class="product-card-body">`
    + `<div class="product-meta">${esc(product.category)}</div>`
    + `<a class="product-title" href="${productUrl(product)}">${esc(product.title)}</a>`
    + `<div class="product-price"><span class="price">${esc(priceText(product))}</span>`
    + (cartQty > 0 ? `<span class="card-qty-pill">Qty: ${cartQty}</span>` : '')
    + `</div></div>`;
}

function detectBrand(p) {
  const t = `${p.title} ${p.desc || ''}`.toLowerCase();
  if (t.includes('stryker')) return 'Stryker';
  if (t.includes('karl storz') || t.includes('storz')) return 'Karl Storz';
  if (t.includes('olympus')) return 'Olympus';
  if (t.includes('g-med')) return 'G-MED';
  if (t.includes('drager')) return 'Drager';
  if (t.includes('maquet') || t.includes('servo-air')) return 'Maquet / Getinge';
  if (t.includes('philips')) return 'Philips';
  if (t.includes('valleylab') || t.includes('covidien') || t.includes('nellcor')) return 'Valleylab / Covidien';
  if (t.includes('zoncare')) return 'Zoncare';
  if (t.includes('beyond') || t.includes('topson')) return 'Beyond / Topson';
  if (t.includes('zeiss')) return 'Carl Zeiss';
  if (t.includes('leica')) return 'Leica';
  if (t.includes('erbe')) return 'Erbe';
  if (t.includes('fujinon') || t.includes('fujifilm')) return 'Fujinon';
  if (t.includes('ethicon')) return 'Ethicon';
  if (t.includes('datascope')) return 'Datascope';
  if (t.includes('masimo')) return 'Masimo';
  if (t.includes('yonker')) return 'Yonker';
  if (t.includes('konsung')) return 'Konsung';
  return 'Other / OEM';
}

function detectDepartment(p) {
  const idx = storeData.categories.indexOf(p.category);
  if (idx >= 0 && idx <= 3) return 'Endoscopy & Laparoscopy';
  if (idx >= 4 && idx <= 6) return 'Surgery, Cautery & Scopes';
  if (idx === 7 || idx === 9 || idx === 11) return 'ICU, Anesthesia & Respiratory';
  if (idx === 8 || idx === 10 || idx === 12) return 'Monitoring, ECG & Infusion';
  return 'NICU, Microscopes & Accessories';
}

/* Build category mega menu and home cards from storeData (assets/js/data.js) */
function renderCatalog() {
  const mega = $('.mega-menu');
  if (mega) {
    mega.querySelectorAll(':scope > div').forEach(col => col.remove());
    const groups = [['Endoscopy & Surgery', 0, 7], ['ICU & Critical Care', 7, 13], ['Mother, Child & Others', 13, 17]];
    const feature = mega.querySelector('.mega-feature');
    groups.forEach(([title, from, to]) => {
      const col = document.createElement('div');
      col.innerHTML = `<h3>${title}</h3>` + storeData.categories.slice(from, to).map(c => `<a href="${categoryUrl(c)}">${esc(c)}</a>`).join('');
      mega.insertBefore(col, feature);
    });
    if (feature) {
      const fp = storeData.products[0];
      feature.href = productUrl(fp);
      feature.style.background = `#f5f7fa url('${productImage(fp).src}') right 18px center/115px auto no-repeat`;
      feature.querySelector('span').textContent = fp.category.toUpperCase();
      feature.querySelector('strong').textContent = fp.title;
      feature.querySelector('em').textContent = priceText(fp);
    }
  }
  if (document.body.dataset.page === 'home') {
    const featured = storeData.categories.map(c => storeData.products.find(p => p.category === c)).filter(Boolean);
    $$('.product-card').forEach((card, i) => { card.innerHTML = cardHtml(featured[i % featured.length]); });
  }
}

/* Show placeholder when a product image file is missing */
document.addEventListener('error', event => {
  const img = event.target;
  if (img.tagName === 'IMG' && !img.src.endsWith('placeholder-product.svg') && img.src.includes('/products/')) img.src = PLACEHOLDER_IMG;
}, true);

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
  const initCat = params.get('category');
  const initQuery = params.get('q') || '';
  const view = params.get('view');
  const wishlist = readList('wishlist');
  const cart = readList('cart');

  $('.shop-layout').classList.toggle('right-sidebar', params.get('layout') === 'right');

  const isSpecialView = ['wishlist', 'cart', 'checkout'].includes(view);
  const sidebar = $('.shop-sidebar');
  const toolbar = $('#shop-toolbar');
  $('.shop-layout').classList.toggle('no-sidebar', isSpecialView);
  if (sidebar) sidebar.hidden = isSpecialView;
  if (toolbar) toolbar.hidden = isSpecialView;

  const PAGE_SIZE = 16;
  const state = {
    condition: 'all',
    categories: initCat ? [storeData.categories.find(c => c.toLowerCase() === initCat.toLowerCase()) || initCat] : [],
    brands: [],
    departments: [],
    query: initQuery,
    sort: 'default',
    page: 1,
    extraVisible: 0,
    viewMode: 'grid'
  };

  const searchInput = $('#shop-search-input');
  if (searchInput && state.query) searchInput.value = state.query;

  // Build filter option lists
  const allProds = storeData.products.map((p, idx) => ({...p, _idx: idx, _brand: detectBrand(p), _dept: detectDepartment(p)}));

  function buildFilterLists() {
    const condWrap = $('#filter-condition-list');
    if (condWrap) {
      const refurbCount = allProds.filter(p => p.badge === 'REFURB').length;
      const newCount = allProds.length - refurbCount;
      const conds = [
        ['all', 'All Equipment', allProds.length],
        ['refurb', 'Refurbished', refurbCount],
        ['standard', 'New / Standard', newCount]
      ];
      condWrap.innerHTML = conds.map(([val, label, cnt]) => `
        <label class="filter-option" data-type="radio">
          <input type="radio" name="condition" value="${val}" ${state.condition === val ? 'checked' : ''}/>
          <span class="filter-mark"></span>
          <span class="filter-option-label">${label}</span>
          <span class="filter-option-count">${cnt}</span>
        </label>`).join('');
    }

    const catWrap = $('#filter-category-list');
    if (catWrap) {
      const catCounts = {};
      allProds.forEach(p => { catCounts[p.category] = (catCounts[p.category] || 0) + 1; });
      const catFilterText = ($('#cat-filter-search')?.value || '').toLowerCase();
      const cats = storeData.categories.filter(c => c.toLowerCase().includes(catFilterText));
      catWrap.innerHTML = cats.map(c => `
        <label class="filter-option" data-type="checkbox">
          <input type="checkbox" name="category" value="${esc(c)}" ${state.categories.includes(c) ? 'checked' : ''}/>
          <span class="filter-mark"></span>
          <span class="filter-option-label" title="${esc(c)}">${esc(c)}</span>
          <span class="filter-option-count">${catCounts[c] || 0}</span>
        </label>`).join('');
      const cg = $('#cat-group-count');
      if (cg) cg.textContent = storeData.categories.length;
    }

    const brandWrap = $('#filter-brand-list');
    if (brandWrap) {
      const brandCounts = {};
      allProds.forEach(p => { brandCounts[p._brand] = (brandCounts[p._brand] || 0) + 1; });
      const brandFilterText = ($('#brand-filter-search')?.value || '').toLowerCase();
      const brands = Object.keys(brandCounts)
        .sort((a, b) => brandCounts[b] - brandCounts[a] || a.localeCompare(b))
        .filter(b => b.toLowerCase().includes(brandFilterText));
      brandWrap.innerHTML = brands.map(b => `
        <label class="filter-option" data-type="checkbox">
          <input type="checkbox" name="brand" value="${esc(b)}" ${state.brands.includes(b) ? 'checked' : ''}/>
          <span class="filter-mark"></span>
          <span class="filter-option-label" title="${esc(b)}">${esc(b)}</span>
          <span class="filter-option-count">${brandCounts[b]}</span>
        </label>`).join('');
      const bg = $('#brand-group-count');
      if (bg) bg.textContent = Object.keys(brandCounts).length;
    }

    const deptWrap = $('#filter-department-list');
    if (deptWrap) {
      const depts = ['Endoscopy & Laparoscopy', 'Surgery, Cautery & Scopes', 'ICU, Anesthesia & Respiratory', 'Monitoring, ECG & Infusion', 'NICU, Microscopes & Accessories'];
      const deptCounts = {};
      allProds.forEach(p => { deptCounts[p._dept] = (deptCounts[p._dept] || 0) + 1; });
      deptWrap.innerHTML = depts.map(d => `
        <label class="filter-option" data-type="checkbox">
          <input type="checkbox" name="department" value="${esc(d)}" ${state.departments.includes(d) ? 'checked' : ''}/>
          <span class="filter-mark"></span>
          <span class="filter-option-label" title="${esc(d)}">${esc(d)}</span>
          <span class="filter-option-count">${deptCounts[d] || 0}</span>
        </label>`).join('');
    }
  }

  function renderChips() {
    const chipsWrap = $('#active-chips');
    if (!chipsWrap) return;
    const chips = [];
    if (state.condition !== 'all') {
      chips.push({type: 'condition', val: 'all', label: state.condition === 'refurb' ? 'Refurbished' : 'New / Standard'});
    }
    state.categories.forEach(c => chips.push({type: 'category', val: c, label: c}));
    state.brands.forEach(b => chips.push({type: 'brand', val: b, label: b}));
    state.departments.forEach(d => chips.push({type: 'department', val: d, label: d}));
    if (state.query) chips.push({type: 'query', val: '', label: `"${state.query}"`});

    chipsWrap.innerHTML = chips.map(ch =>
      `<button class="filter-chip" data-chip-type="${esc(ch.type)}" data-chip-val="${esc(ch.val)}" type="button">${esc(ch.label)} <span aria-hidden="true">&times;</span></button>`
    ).join('');
    const resetBtn = $('#filter-reset-btn');
    if (resetBtn) resetBtn.hidden = chips.length === 0;
  }

  function applyAndRender() {
    const q = state.query.trim().toLowerCase();
    let list = allProds.filter(p => {
      if (view === 'wishlist' && !wishlist.includes(p.id)) return false;
      if (['cart', 'checkout'].includes(view) && !cart.some(item => item.id === p.id)) return false;
      if (state.condition === 'refurb' && p.badge !== 'REFURB') return false;
      if (state.condition === 'standard' && p.badge === 'REFURB') return false;
      if (state.categories.length && !state.categories.includes(p.category)) return false;
      if (state.brands.length && !state.brands.includes(p._brand)) return false;
      if (state.departments.length && !state.departments.includes(p._dept)) return false;
      if (q && !`${p.title} ${p.category} ${p.desc || ''} ${(p.features || []).join(' ')}`.toLowerCase().includes(q)) return false;
      return true;
    });

    if (state.sort === 'az') list.sort((a, b) => a.title.localeCompare(b.title));
    else if (state.sort === 'za') list.sort((a, b) => b.title.localeCompare(a.title));
    else if (state.sort === 'page') list.sort((a, b) => (a.page || 999) - (b.page || 999) || a._idx - b._idx);
    else list.sort((a, b) => a._idx - b._idx);

    const total = list.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (state.page > totalPages) state.page = totalPages;

    const start = isSpecialView ? 0 : (state.page - 1) * PAGE_SIZE;
    const end = isSpecialView ? total : Math.min(total, start + PAGE_SIZE + state.extraVisible);
    const slice = list.slice(start, end);

    const grid = $('.shop-grid');
    if (grid) {
      grid.classList.toggle('list-view', state.viewMode === 'list');
      const existingBanner = $('#cart-bulk-banner');
      if (existingBanner) existingBanner.remove();
      grid.hidden = view === 'checkout';
      if (view === 'cart') {
        grid.insertAdjacentHTML('beforebegin', '<div class="cart-bulk-banner" id="cart-bulk-banner"><span>Here you can know the price of bulk items — adjust quantities or proceed to request a bulk quote.</span><a class="button small-button" href="contact.html">Request Bulk Quote</a></div>');
      }
      grid.innerHTML = view === 'checkout' ? '' : slice.map(p => {
        const entry = view === 'cart' ? cart.find(item => item.id === p.id) : null;
        return `<article class="product-card">${cardHtml(p, entry ? entry.quantity : 0)}</article>`;
      }).join('');
    }

    const headingTitle = view === 'wishlist' ? 'My Wishlist'
      : view === 'cart' ? 'Shopping Cart'
      : view === 'checkout' ? 'Order Details'
      : state.categories.length === 1 ? state.categories[0]
      : 'Medical Equipment Catalog';
    $('.shop-page .section-heading h1').textContent = headingTitle;
    const hCount = $('#shop-heading-count');
    if (hCount) hCount.textContent = `${total} product${total === 1 ? '' : 's'}`;

    $('#shop-empty').hidden = total > 0;
    $('#shop-checkout-button').hidden = view !== 'cart' || total === 0;
    const topCheckout = $('#shop-top-checkout');
    if (topCheckout) topCheckout.hidden = view === 'checkout';
    const pageHero = $('.shop-page .page-hero');
    if (pageHero) pageHero.hidden = view === 'cart';

    // Pagination & Show More
    const pagWrap = $('#shop-pagination-wrap');
    const showMoreBtn = $('#shop-show-more');
    const pagBar = $('#shop-pagination');
    if (pagWrap && !isSpecialView && total > 0) {
      pagWrap.hidden = total <= PAGE_SIZE && end >= total;
      if (showMoreBtn) showMoreBtn.hidden = end >= total;
      if (pagBar) {
        let btns = `<button class="page-btn" data-page="${state.page - 1}" ${state.page <= 1 ? 'disabled' : ''} aria-label="Previous page">&lsaquo;</button>`;
        for (let i = 1; i <= totalPages; i++) {
          btns += `<button class="page-btn ${i === state.page ? 'active' : ''}" data-page="${i}">${i}</button>`;
        }
        btns += `<button class="page-btn" data-page="${state.page + 1}" ${state.page >= totalPages ? 'disabled' : ''} aria-label="Next page">&rsaquo;</button>`;
        pagBar.innerHTML = btns;
      }
    } else if (pagWrap) {
      pagWrap.hidden = true;
    }

    renderChips();
  }

  buildFilterLists();
  applyAndRender();

  // Event bindings on shop page
  sidebar?.addEventListener('change', e => {
    const inp = e.target;
    if (inp.name === 'condition') {
      state.condition = inp.value;
    } else if (inp.name === 'category') {
      state.categories = inp.checked
        ? [...new Set([...state.categories, inp.value])]
        : state.categories.filter(x => x !== inp.value);
    } else if (inp.name === 'brand') {
      state.brands = inp.checked
        ? [...new Set([...state.brands, inp.value])]
        : state.brands.filter(x => x !== inp.value);
    } else if (inp.name === 'department') {
      state.departments = inp.checked
        ? [...new Set([...state.departments, inp.value])]
        : state.departments.filter(x => x !== inp.value);
    }
    state.page = 1;
    state.extraVisible = 0;
    applyAndRender();
  });

  sidebar?.addEventListener('click', e => {
    const toggle = e.target.closest('.filter-group-toggle');
    if (toggle) {
      const grp = toggle.closest('.filter-group');
      const collapsed = grp.classList.toggle('is-collapsed');
      toggle.setAttribute('aria-expanded', !collapsed);
      toggle.querySelector('.fg-icon').textContent = collapsed ? '+' : '−';
    }
  });

  $('#cat-filter-search')?.addEventListener('input', buildFilterLists);
  $('#brand-filter-search')?.addEventListener('input', buildFilterLists);

  $('#shop-search-form')?.addEventListener('submit', e => {
    e.preventDefault();
    state.query = searchInput?.value || '';
    state.page = 1;
    state.extraVisible = 0;
    applyAndRender();
  });
  searchInput?.addEventListener('input', () => {
    state.query = searchInput.value;
    state.page = 1;
    state.extraVisible = 0;
    applyAndRender();
  });

  $('#filter-reset-btn')?.addEventListener('click', () => {
    state.condition = 'all';
    state.categories = [];
    state.brands = [];
    state.departments = [];
    state.query = '';
    state.page = 1;
    state.extraVisible = 0;
    if (searchInput) searchInput.value = '';
    if ($('#cat-filter-search')) $('#cat-filter-search').value = '';
    if ($('#brand-filter-search')) $('#brand-filter-search').value = '';
    buildFilterLists();
    applyAndRender();
  });

  $('#active-chips')?.addEventListener('click', e => {
    const btn = e.target.closest('.filter-chip');
    if (!btn) return;
    const {chipType, chipVal} = btn.dataset;
    if (chipType === 'condition') state.condition = 'all';
    else if (chipType === 'category') state.categories = state.categories.filter(x => x !== chipVal);
    else if (chipType === 'brand') state.brands = state.brands.filter(x => x !== chipVal);
    else if (chipType === 'department') state.departments = state.departments.filter(x => x !== chipVal);
    else if (chipType === 'query') { state.query = ''; if (searchInput) searchInput.value = ''; }
    state.page = 1;
    state.extraVisible = 0;
    buildFilterLists();
    applyAndRender();
  });

  $('#shop-sort')?.addEventListener('change', e => {
    state.sort = e.target.value;
    state.page = 1;
    state.extraVisible = 0;
    applyAndRender();
  });

  $$('[data-view-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.viewMode = btn.dataset.viewMode;
      $$('[data-view-mode]').forEach(b => b.classList.toggle('active', b === btn));
      applyAndRender();
    });
  });

  $('#shop-show-more')?.addEventListener('click', () => {
    state.extraVisible += PAGE_SIZE;
    applyAndRender();
  });

  $('#shop-pagination')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-page]');
    if (!btn || btn.disabled) return;
    state.page = Number(btn.dataset.page);
    state.extraVisible = 0;
    applyAndRender();
    $('.shop-layout')?.scrollIntoView({behavior: 'smooth', block: 'start'});
  });

  const checkoutPanel = $('#checkout-panel');
  if (checkoutPanel) {
    checkoutPanel.hidden = view !== 'checkout' || !cart.length;
    if (view === 'checkout' && cart.length > 0) {
      const itemsWrap = $('#checkout-items');
      let total = 0;
      const rows = cart.map(entry => {
        const p = findProduct(entry.id);
        const unit = Number(String(p.price).replace(/[^0-9.]/g, '')) || 0;
        const line = unit * entry.quantity;
        total += line;
        const lineText = unit > 0 ? `₹${line.toLocaleString('en-IN')}` : priceText(p);
        return `<div class="checkout-item"><span>${esc(p.title)} &times; ${entry.quantity}</span><b>${esc(lineText)}</b></div>`;
      }).join('');
      if (itemsWrap) itemsWrap.innerHTML = rows;
      const totalEl = $('#checkout-total-amount');
      if (totalEl) totalEl.textContent = total > 0 ? `₹${total.toLocaleString('en-IN')}` : 'Price on request';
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
  $('.detail-price .price').textContent = priceText(product);
  $('.detail-price .price').classList.toggle('sale-price', Boolean(product.old));
  $('.detail-price del').textContent = product.old || '';
  $('.detail-price del').hidden = !product.old;
  $('.quantity-row label').textContent = `${product.title} quantity`;
  const soldOut = product.badge === 'SOLD OUT';
  $('.in-stock').textContent = soldOut ? 'Sold out' : product.stock ? `●  ${product.stock} in stock` : 'Available on request — call or WhatsApp us';
  $('[data-add-cart]').dataset.addCart = product.id;
  $('[data-add-cart]').disabled = soldOut;
  $('[data-add-cart]').textContent = soldOut ? 'Sold out' : 'Add to cart';
  $('[data-wishlist]').dataset.wishlist = product.id;
  const qtyInput = $('#quantity');
  if (qtyInput) {
    const existing = readList('cart').find(entry => entry.id === product.id);
    qtyInput.value = existing ? existing.quantity : 1;
  }
  const categoryLink = $('.breadcrumbs a[href^="shop.html?category"]');
  categoryLink.href = `shop.html?category=${encodeURIComponent(product.category)}`;
  categoryLink.textContent = product.category;
  $('#breadcrumb-product').textContent = product.title;
  $('.description p').textContent = product.desc || product.title;
  $$('.description .spec-list').forEach(el => el.remove());
  if (product.features && product.features.length) {
    const list = document.createElement('ul');
    list.className = 'spec-list';
    list.innerHTML = product.features.map(f => `<li>${esc(f)}</li>`).join('');
    $('.description p').insertAdjacentElement('afterend', list);
  }
  $('.product-info .socials a[href^="mailto:"]').href = `mailto:?subject=${encodeURIComponent(product.title)}`;

  // Populate Hot items sidebar with actual PDF products
  const hotBox = $$('.product-sidebar .sidebar-box').find(b => b.querySelector('h3')?.textContent.trim() === 'Hot items');
  if (hotBox) {
    const hotProducts = storeData.products.filter(p => p.id !== product.id).slice(0, 3);
    hotBox.innerHTML = '<h3>Hot items</h3>' + hotProducts.map(p => `
      <a class="sidebar-product" href="${productUrl(p)}">
        <img alt="${esc(p.title)}" height="400" loading="lazy" src="${productImage(p).src}" width="400"/>
        <span>${esc(p.title)}<br/><b>${esc(priceText(p))}</b></span>
      </a>`).join('');
  }

  // Populate Related products from same category (fallback to other PDF items) with clean Add to cart button
  const relGrid = $('#related-products-grid');
  if (relGrid) {
    const sameCat = storeData.products.filter(p => p.id !== product.id && p.category === product.category);
    const others = storeData.products.filter(p => p.id !== product.id && p.category !== product.category);
    const related = [...sameCat, ...others].slice(0, 5);
    const cartIds = new Set(readList('cart').map(e => e.id));
    relGrid.innerHTML = related.map(p => {
      const added = cartIds.has(p.id);
      return `<article class="product-card">${cardHtml(p)}<button class="card-add-btn ${added ? 'in-cart' : ''}" data-card-add="${esc(p.id)}" type="button">${added ? 'Added in cart' : 'Add to cart'}</button></article>`;
    }).join('');
  }
  renderReviews();
}

const heroSlides = [
  {title:'Digital<br>Thermometer <span class="hero-accent">Pro</span>', copy:'Check temperatures quickly and comfortably at home with clinical-grade accuracy.', image:'assets/images/home-03-slider-slide-01-image.png', alt:'Three digital thermometers', href:'shop.html'},
  {title:'ECG Monitor &amp;<br>Diagnostic <span class="hero-accent">Kit</span>', copy:'Accurate vital-sign monitoring, stethoscope, and sterile clinical essentials for hospitals and clinics.', image:'assets/images/hero-ecg-monitor.png', alt:'ECG patient monitor with stethoscope and syringe', href:'shop.html?category=ECG%20%2F%20Defibrillator'},
  {title:'Acoustic<br>Dual <span class="hero-accent">Stethoscope</span>', copy:'Precision dual-head stainless steel stethoscope engineered for clear, reliable clinical auscultation.', image:'assets/images/hero-stethoscope.png', alt:'Blue acoustic dual-head stethoscope', href:'shop.html?category=Patient%20%2F%20Cardiac%20Monitor'}
];
let heroSlideIndex = 1;

function selectHeroSlide(index) {
  heroSlideIndex = index;
  const slide = heroSlides[index];
  if (!$('.hero') || !$('.hero-image')) return;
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

if ($('.hero') && $('.hero-image')) {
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
    const bulkNote = '<p class="cart-bulk-note">Here you can know the price of bulk items. Add equipment here to request a quote or view your selected items.</p>';
    content.innerHTML = `<h2>Shopping Cart</h2>${bulkNote}${items.length ? items.map(item => {
      const p = findProduct(item.id);
      return `<div class="drawer-item"><div class="drawer-item-info"><a href="${productUrl(p)}">${esc(p.title)}</a><span class="drawer-item-price">${esc(priceText(p))}</span></div><span>&times; ${item.quantity}</span><button data-remove-cart="${item.id}" aria-label="Remove item">&times;</button></div>`;
    }).join('') + '<div class="drawer-actions"><a class="button" href="shop.html?view=cart">View cart</a><button class="clear-cart-btn" data-clear-cart="" type="button">Clear all</button></div>' : '<p>Your cart is empty.</p>'}`;
  } else if (type === 'wishlist') {
    const items = readList('wishlist');
    content.innerHTML = `<h2>My Wishlist</h2>${items.length ? items.map(id => `<div class="drawer-item"><a href="${productUrl(findProduct(id))}">${findProduct(id).title}</a><button data-remove-wishlist="${id}" aria-label="Remove item">×</button></div>`).join('') + '<a class="button" href="shop.html?view=wishlist">View wishlist</a>' : '<p>Your wishlist is empty.</p>'}`;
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
      const min = Number(input.min) || 1;
      const max = Number(input.max) || 99;
      const next = Math.min(max, Math.max(min, (Number(input.value) || min) + Number(qtyButton.dataset.qtyStep)));
      if (addBtn?.disabled) return;
      input.value = next;
    }
  }

  const cardAddBtn = event.target.closest('[data-card-add]');
  if (cardAddBtn) {
    const id = cardAddBtn.dataset.cardAdd;
    const cart = readList('cart');
    const existing = cart.find(e => e.id === id);
    setCartItemQuantity(id, existing ? existing.quantity + 1 : 1);
    cardAddBtn.classList.add('in-cart');
    cardAddBtn.textContent = 'Added in cart';
    showToast('Added to cart');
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
    if (type === 'cart') {
      if ($('[data-add-cart]')?.dataset.addCart === id && $('#quantity')) $('#quantity').value = 1;
      $$(`[data-card-add="${id}"]`).forEach(b => { b.classList.remove('in-cart'); b.textContent = 'Add to cart'; });
    }
    openPanel(type);
  }

  if (event.target.closest('[data-clear-cart]')) {
    saveList('cart', []);
    updateCartCount();
    if ($('#quantity')) $('#quantity').value = 1;
    $$('[data-card-add]').forEach(b => { b.classList.remove('in-cart'); b.textContent = 'Add to cart'; });
    openPanel('cart');
    initShop();
    showToast('Cart cleared');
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
    const total = $('#checkout-total-amount')?.textContent || 'Price on request';
    const orderId = `MEA-${Math.floor(10000 + Math.random() * 90000)}`;
    const orderedItems = readList('cart').map(entry => {
      const p = findProduct(entry.id);
      return {
        id: p.id,
        title: p.title,
        category: p.category,
        quantity: entry.quantity,
        price: priceText(p)
      };
    });
    const orderRecord = {
      orderId,
      createdAt: new Date().toISOString(),
      status: 'Pending',
      total,
      customer: {
        fullName: String(form.get('fullName') || '').trim(),
        phone: String(form.get('phone') || '').trim(),
        email: String(form.get('email') || '').trim(),
        pincode: String(form.get('pincode') || '').trim(),
        address: String(form.get('address') || '').trim(),
        city: String(form.get('city') || '').trim(),
        payment: String(form.get('payment') || '').trim()
      },
      items: orderedItems
    };
    const orders = readList('orders');
    orders.unshift(orderRecord);
    saveList('orders', orders);
    saveList('cart', []);
    updateCartCount();
    $('.checkout-grid').hidden = true;
    $('#checkout-success').hidden = false;
    $('#checkout-success-text').textContent = `Order ${orderId} (${total}, ${orderRecord.customer.payment}) for ${orderRecord.customer.fullName} at ${orderRecord.customer.address}, ${orderRecord.customer.city} - ${orderRecord.customer.pincode} has been placed. Our Varanasi team will contact you at ${orderRecord.customer.phone}.`;
    const waBtn = $('#checkout-whatsapp-btn');
    if (waBtn) {
      const lines = orderedItems.map((it, idx) => `${idx + 1}. ${it.title} x ${it.quantity} (${it.price})`).join('\n');
      const waMsg = `New Order ${orderId}\nName: ${orderRecord.customer.fullName}\nPhone: ${orderRecord.customer.phone}\nEmail: ${orderRecord.customer.email}\nAddress: ${orderRecord.customer.address}, ${orderRecord.customer.city} - ${orderRecord.customer.pincode}\nPayment: ${orderRecord.customer.payment}\n\nItems:\n${lines}`;
      waBtn.href = `https://wa.me/919026943135?text=${encodeURIComponent(waMsg)}`;
    }
    showToast('Order placed successfully');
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

function initAdminOrders() {
  if (document.body.dataset.page !== 'admin-orders') return;
  const listWrap = $('#admin-orders-list');
  const countEl = $('#admin-orders-count');
  const clearBtn = $('#admin-clear-orders');

  function render() {
    const orders = readList('orders');
    if (countEl) countEl.textContent = `${orders.length} order${orders.length === 1 ? '' : 's'}`;
    if (clearBtn) clearBtn.hidden = orders.length === 0;
    if (!listWrap) return;
    if (!orders.length) {
      listWrap.innerHTML = '<div class="admin-order-card"><p style="margin:0;color:#6b7280">No orders placed yet in this browser. Go to <a href="shop.html" style="color:var(--primary);font-weight:500">Shop</a>, add equipment to cart, and submit Billing &amp; Delivery Details.</p></div>';
      return;
    }
    listWrap.innerHTML = orders.map((ord, idx) => {
      const dt = new Date(ord.createdAt).toLocaleString('en-IN');
      const itemsRows = (ord.items || []).map(it =>
        `<tr><td>${esc(it.title)}</td><td>${esc(it.category || '')}</td><td><b>${it.quantity}</b></td><td>${esc(it.price || 'Price on request')}</td></tr>`
      ).join('');
      const c = ord.customer || {};
      return `
        <article class="admin-order-card">
          <div class="admin-order-head">
            <div>
              <span class="admin-order-id">${esc(ord.orderId)}</span>
              <span class="admin-order-date">${esc(dt)}</span>
            </div>
            <div style="display:flex;gap:10px;align-items:center">
              <select class="admin-order-status" data-order-status="${idx}">
                ${['Pending', 'Quote Sent', 'Confirmed', 'Dispatched', 'Completed'].map(st =>
                  `<option value="${st}" ${ord.status === st ? 'selected' : ''}>${st}</option>`
                ).join('')}
              </select>
            </div>
          </div>
          <div class="admin-order-grid">
            <div class="admin-customer-box">
              <h4>Customer &amp; Delivery Info</h4>
              <p><b>Name:</b> ${esc(c.fullName)}</p>
              <p><b>Mobile:</b> <a href="tel:${esc(c.phone)}" style="color:var(--primary)">${esc(c.phone)}</a></p>
              <p><b>Email:</b> ${esc(c.email)}</p>
              <p><b>Address:</b> ${esc(c.address)}, ${esc(c.city)} - ${esc(c.pincode)}</p>
              <p><b>Payment Mode:</b> ${esc(c.payment)} &bull; <b>Total:</b> ${esc(ord.total || 'Price on request')}</p>
            </div>
            <div class="admin-items-box">
              <h4>Selected Equipment (${(ord.items || []).length})</h4>
              <table class="admin-items-table">
                <thead><tr><th>Product</th><th>Category</th><th>Qty</th><th>Price</th></tr></thead>
                <tbody>${itemsRows}</tbody>
              </table>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  listWrap?.addEventListener('change', e => {
    const sel = e.target.closest('[data-order-status]');
    if (!sel) return;
    const orders = readList('orders');
    const idx = Number(sel.dataset.orderStatus);
    if (orders[idx]) {
      orders[idx].status = sel.value;
      saveList('orders', orders);
      showToast(`Order ${orders[idx].orderId} updated to ${sel.value}`);
    }
  });

  clearBtn?.addEventListener('click', () => {
    saveList('orders', []);
    render();
    showToast('All local orders cleared');
  });

  render();
}

renderCatalog();
initShop();
initProduct();
initAdminOrders();
updateCartCount();
startDealClock();
