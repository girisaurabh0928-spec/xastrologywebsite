(function () {
  'use strict';

  const WHATSAPP_NUMBER = '918375890764';
  const $ = function (id) { return document.getElementById(id); };
  const t = function (key) { return window.I18N ? window.I18N.t(key) : key; };

  const products = [
    { id:'rudraksha-mala', kind:'product', category:'rudraksha', price:501, image:'assets/products/Gemini_Generated_Image_rlq6j9rlq6j9rlq6.png',
      name:{en:'5 Mukhi Rudraksha Mala',hi:'५ मुखी रुद्राक्ष माला'},
      desc:{en:'Traditional 108-bead spiritual mala for japa and daily practice.',hi:'जप और दैनिक साधना के लिए पारंपरिक 108 मनकों की माला।'} },
    { id:'gomed-gemstone', kind:'product', category:'gemstone', price:2201, image:'assets/products/Gemini_Generated_Image_xjvtm9xjvtm9xjvt.png',
      name:{en:'Gomed Gemstone',hi:'गोमेद रत्न'},
      desc:{en:'Gemstone guidance available after personal suitability review.',hi:'व्यक्तिगत उपयुक्तता समीक्षा के बाद रत्न मार्गदर्शन उपलब्ध।'} },
    { id:'shree-yantra', kind:'product', category:'yantra', price:701, image:'assets/products/Gemini_Generated_Image_ocqvhwocqvhwocqv.png',
      name:{en:'Shree Yantra',hi:'श्री यंत्र'},
      desc:{en:'A traditional geometric yantra for respectful worship and meditation.',hi:'पूजा और ध्यान के लिए पारंपरिक ज्यामितीय यंत्र।'} },
    { id:'puja-kit', kind:'product', category:'puja', price:899, image:'assets/products/Gemini_Generated_Image_k341f9k341f9k341.png',
      name:{en:'Navagraha Puja Kit',hi:'नवग्रह पूजा किट'},
      desc:{en:'A basic puja samagri collection prepared for Navagraha worship.',hi:'नवग्रह पूजा के लिए तैयार की गई बुनियादी पूजा सामग्री।'} },
    { id:'brahma-kavach', kind:'product', category:'spiritual', price:451, image:'assets/products/Gemini_Generated_Image_nkhbznkhbznkhbzn.png',
      name:{en:'Protective Kavach',hi:'रक्षा कवच'},
      desc:{en:'A devotional spiritual kavach for regular remembrance and protection.',hi:'नियमित स्मरण और संरक्षण के लिए एक भक्ति आधारित आध्यात्मिक कवच।'} }
  ];

  const courses = [
    { id:'vedic-basics', kind:'course', price:1501, image:'assets/products/Gemini_Generated_Image_nvl3qgnvl3qgnvl3.png',
      name:{en:'Jyotish Fundamentals',hi:'ज्योतिष मूलभूत'},
      desc:{en:'Foundational concepts, houses, planets and chart interpretation.',hi:'मूल अवधारणाएँ, भाव, ग्रह और कुंडली विवेचन।'} },
    { id:'kundli-learning', kind:'course', price:2501, image:'assets/products/Gemini_Generated_Image_ewbqvbewbqvbewbq.png',
      name:{en:'Kundli Learning',hi:'कुंडली सीखें'},
      desc:{en:'Learn to read a birth chart and explain planetary combinations.',hi:'जन्म कुंडली पढ़ना और ग्रह संयोजन समझना सीखें।'} },
    { id:'vedic-astrology', kind:'course', price:3501, image:'assets/products/Gemini_Generated_Image_pwy4sbpwy4sbpwy4.png',
      name:{en:'Vedic Astrology',hi:'वैदिक ज्योतिष'},
      desc:{en:'A structured study of traditional Vedic astrology principles.',hi:'पारंपरिक वैदिक ज्योतिष सिद्धांतों का सुव्यवस्थित अध्ययन।'} },
    { id:'advanced-astrology', kind:'course', price:5001, image:'assets/products/Gemini_Generated_Image_qg8vnsqg8vnsqg8v.png',
      name:{en:'Advanced Astrology',hi:'उन्नत ज्योतिष'},
      desc:{en:'Advanced dashas, yogas, transits and practical chart analysis.',hi:'उन्नत दशाएँ, योग, गोचर और व्यावहारिक कुंडली विश्लेषण।'} }
  ];

  const cart = new Map();
  let cardQuantities = {};
  let ui = {};

  function lang() { return window.I18N ? window.I18N.lang : 'en'; }
  function text(value) { return value[lang()] || value.en; }
  function rupees(value) { return '₹' + Number(value).toLocaleString('en-IN'); }

  function getCardQty(id) { return cardQuantities[id] || 1; }
  function setCardQty(id, value) {
    cardQuantities[id] = Math.max(1, Math.min(99, value));
  }

  function itemInCart(item, quantity) {
    const current = cart.get(item.id);
    cart.set(item.id, { item:item, qty:(current ? current.qty : 0) + quantity });
  }

  function renderCard(item, course) {
    const card = document.createElement('article');
    card.className = 'shop-card reveal' + (course ? ' shop-card--course' : '') +
      (item.id === 'rudraksha-mala' ? ' shop-card--rudraksha' : '') +
      (item.id === 'gomed-gemstone' ? ' shop-card--gomed' : '') +
      (item.id === 'shree-yantra' ? ' shop-card--yantra' : '') +
      (item.id === 'puja-kit' ? ' shop-card--puja' : '') +
      (item.id === 'brahma-kavach' ? ' shop-card--kavach' : '');
    card.innerHTML =
      '<div class="shop-card__media"><img src="' + item.image + '" alt="' + text(item.name) + '" loading="lazy" decoding="async"></div>' +
      '<div class="shop-card__body">' +
        (item.category ? '<small class="shop-card__category">' + t('shop.category.' + item.category) + '</small>' : '<small class="shop-card__category">' + t('shop.course') + '</small>') +
        '<h3>' + text(item.name) + '</h3>' +
        '<p>' + text(item.desc) + '</p>' +
        '<p class="shop-card__price">' + rupees(item.price) + '<small>' + t('shop.price.confirm') + '</small></p>' +
        (course ? '' :
          '<div class="shop-card__qty" aria-label="' + t('shop.quantity') + '">' +
            '<button type="button" data-card-minus="' + item.id + '" aria-label="Decrease quantity">−</button>' +
            '<span data-card-qty="' + item.id + '">1</span>' +
            '<button type="button" data-card-plus="' + item.id + '" aria-label="Increase quantity">+</button>' +
          '</div>') +
        '<div class="shop-card__actions">' +
          (course ? '' : '<button type="button" class="btn btn--glass" data-add="' + item.id + '">' + t('shop.add') + '</button>') +
          '<button type="button" class="btn btn--gold" data-buy="' + item.id + '">' + (course ? t('shop.buyCourse') : t('shop.buy')) + '</button>' +
        '</div>' +
      '</div>';
    return card;
  }

  function renderCatalog() {
    const productGrid = $('shop-grid');
    const courseGrid = $('course-grid');
    if (productGrid) {
      productGrid.textContent = '';
      products.forEach(function (item) { productGrid.appendChild(renderCard(item, false)); });
    }
    if (courseGrid) {
      courseGrid.textContent = '';
      courses.forEach(function (item) { courseGrid.appendChild(renderCard(item, true)); });
    }
  }

  function findItem(id) {
    return products.concat(courses).find(function (item) { return item.id === id; });
  }

  function cartCount() {
    let count = 0;
    cart.forEach(function (entry) { count += entry.qty; });
    return count;
  }

  function cartTotal() {
    let total = 0;
    cart.forEach(function (entry) { total += entry.item.price * entry.qty; });
    return total;
  }

  function hasPhysicalItems() {
    let found = false;
    cart.forEach(function (entry) { if (entry.item.kind === 'product') found = true; });
    return found;
  }

  function openCart() {
    if (!ui.cart || !ui.backdrop) return;
    ui.cart.classList.add('is-open');
    ui.cart.setAttribute('aria-hidden', 'false');
    ui.backdrop.hidden = false;
    document.body.classList.add('cart-open');
  }

  function closeCart() {
    if (!ui.cart || !ui.backdrop) return;
    ui.cart.classList.remove('is-open');
    ui.cart.setAttribute('aria-hidden', 'true');
    ui.backdrop.hidden = true;
    document.body.classList.remove('cart-open');
  }

  function renderCart() {
    const rows = $('cart-items');
    const fabCount = $('cart-count');
    if (!rows) return;
    rows.textContent = '';

    if (!cart.size) {
      const empty = document.createElement('p');
      empty.className = 'cart__empty';
      empty.textContent = t('shop.empty');
      rows.appendChild(empty);
    } else {
      cart.forEach(function (entry, id) {
        const row = document.createElement('div');
        row.className = 'cart-row';
        row.innerHTML =
          '<div class="cart-row__info"><strong>' + text(entry.item.name) + '</strong><small>' + rupees(entry.item.price) + ' × ' + entry.qty + '</small></div>' +
          '<div class="cart-row__qty">' +
            '<button type="button" data-cart-minus="' + id + '" aria-label="Decrease quantity">−</button>' +
            '<span>' + entry.qty + '</span>' +
            '<button type="button" data-cart-plus="' + id + '" aria-label="Increase quantity">+</button>' +
          '</div>' +
          '<button type="button" class="cart-row__rm" data-cart-remove="' + id + '">' + t('shop.remove') + '</button>';
        rows.appendChild(row);
      });
    }

    $('cart-total').textContent = t('shop.total') + ': ' + rupees(cartTotal());
    if (fabCount) fabCount.textContent = String(cartCount());
    if (ui.fab) ui.fab.hidden = cartCount() === 0;

    const address = $('cart-address-wrap');
    if (address) address.hidden = !hasPhysicalItems();
  }

  function addItem(id, quantity) {
    const item = findItem(id);
    if (!item) return;
    itemInCart(item, quantity || 1);
    renderCart();
  }

  function buyNow(id) {
    cart.clear();
    addItem(id, 1);
    openCart();
  }

  function buildWhatsAppMessage() {
    if (!cart.size) return '';
    const name = $('cart-name').value.replace(/\s+/g,' ').trim();
    const phone = $('cart-phone').value.replace(/\D/g,'');
    const address = $('cart-address').value.replace(/\s+/g,' ').trim();
    const lines = ['*' + t('shop.wa.title') + '*', '', '*' + t('shop.customer') + '*', '*' + t('shop.name') + ':* ' + name, '*' + t('shop.phone') + ':* +91 ' + phone];
    if (hasPhysicalItems()) lines.push('*' + t('shop.address') + ':* ' + address);
    lines.push('', '*Items:*');
    cart.forEach(function (entry) {
      lines.push('- ' + text(entry.item.name) + ' × ' + entry.qty + ' = ' + rupees(entry.item.price * entry.qty));
    });
    lines.push('', '*' + t('shop.total') + ':* ' + rupees(cartTotal()), '', '_' + t('shop.wa.note') + '_');
    return lines.join('\n');
  }

  function submitCart(e) {
    e.preventDefault();
    if (!cart.size) return;
    const name = $('cart-name');
    const phone = $('cart-phone');
    const address = $('cart-address');
    let valid = true;
    name.classList.toggle('is-invalid', name.value.trim().length < 2);
    if (name.value.trim().length < 2) valid = false;
    const normalizedPhone = phone.value.replace(/\D/g,'').replace(/^91/, '').replace(/^0/, '');
    phone.classList.toggle('is-invalid', !/^[6-9]\d{9}$/.test(normalizedPhone));
    if (!/^[6-9]\d{9}$/.test(normalizedPhone)) valid = false;
    if (hasPhysicalItems()) {
      address.classList.toggle('is-invalid', address.value.trim().length < 8);
      if (address.value.trim().length < 8) valid = false;
    }
    if (!valid) {
      $('cart-status').textContent = t('shop.err.name');
      if (name.value.trim().length < 2) { name.focus(); return; }
      $('cart-status').textContent = t('shop.err.phone');
      if (!/^[6-9]\d{9}$/.test(normalizedPhone)) { phone.focus(); return; }
      $('cart-status').textContent = t('shop.err.address');
      address.focus();
      return;
    }
    const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(buildWhatsAppMessage());
    const win = window.open(url, '_blank', 'noopener');
    if (!win) {
      $('cart-status').innerHTML = '<a href="' + url + '" target="_blank" rel="noopener noreferrer" style="text-decoration:underline">' + t('shop.checkout') + '</a>';
    } else {
      $('cart-status').textContent = t('booking.status.opening');
    }
  }

  function createUI() {
    const fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'cart-fab';
    fab.id = 'cart-fab';
    fab.hidden = true;
    fab.innerHTML = '<span>' + t('shop.cart') + '</span><b id="cart-count">0</b>';

    const backdrop = document.createElement('div');
    backdrop.className = 'cart-backdrop';
    backdrop.id = 'cart-backdrop';
    backdrop.hidden = true;

    const cartPanel = document.createElement('aside');
    cartPanel.className = 'cart';
    cartPanel.id = 'cart-panel';
    cartPanel.setAttribute('aria-hidden', 'true');
    cartPanel.setAttribute('aria-label', t('shop.cart'));
    cartPanel.innerHTML =
      '<button type="button" class="cart__close" id="cart-close" aria-label="Close">×</button>' +
      '<h3>' + t('shop.cart') + '</h3>' +
      '<div id="cart-items"></div>' +
      '<p class="cart__total" id="cart-total"></p>' +
      '<form id="cart-form" novalidate>' +
        '<h4>' + t('shop.customer') + '</h4>' +
        '<div class="field"><label for="cart-name">' + t('shop.name') + '</label><input id="cart-name" autocomplete="name" maxlength="80" required></div>' +
        '<div class="field"><label for="cart-phone">' + t('shop.phone') + '</label><input id="cart-phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="16" required></div>' +
        '<div class="field" id="cart-address-wrap" hidden><label for="cart-address">' + t('shop.address') + '</label><textarea id="cart-address" rows="3" maxlength="300"></textarea></div>' +
        '<button type="submit" class="btn btn--gold btn--block">' + t('shop.checkout') + '</button>' +
        '<p id="cart-status" class="form-status" role="status" aria-live="polite"></p>' +
      '</form>';
    document.body.append(fab, backdrop, cartPanel);
    ui = { fab:fab, backdrop:backdrop, cart:cartPanel };
  }

  function bindEvents() {
    document.addEventListener('click', function (e) {
      const minus = e.target.closest('[data-card-minus]');
      const plus = e.target.closest('[data-card-plus]');
      const add = e.target.closest('[data-add]');
      const buy = e.target.closest('[data-buy]');
      const cartMinus = e.target.closest('[data-cart-minus]');
      const cartPlus = e.target.closest('[data-cart-plus]');
      const remove = e.target.closest('[data-cart-remove]');

      if (minus) {
        const id = minus.getAttribute('data-card-minus');
        setCardQty(id, getCardQty(id) - 1);
        document.querySelector('[data-card-qty="' + id + '"]').textContent = getCardQty(id);
      } else if (plus) {
        const id = plus.getAttribute('data-card-plus');
        setCardQty(id, getCardQty(id) + 1);
        document.querySelector('[data-card-qty="' + id + '"]').textContent = getCardQty(id);
      } else if (add) {
        const id = add.getAttribute('data-add');
        addItem(id, getCardQty(id));
        openCart();
      } else if (buy) {
        buyNow(buy.getAttribute('data-buy'));
      } else if (cartMinus) {
        const id = cartMinus.getAttribute('data-cart-minus');
        const entry = cart.get(id);
        if (entry.qty > 1) entry.qty--; else cart.delete(id);
        renderCart();
      } else if (cartPlus) {
        const id = cartPlus.getAttribute('data-cart-plus');
        cart.get(id).qty = Math.min(99, cart.get(id).qty + 1);
        renderCart();
      } else if (remove) {
        cart.delete(remove.getAttribute('data-cart-remove'));
        renderCart();
      }
    });
    ui.fab.addEventListener('click', openCart);
    ui.backdrop.addEventListener('click', closeCart);
    $('cart-close').addEventListener('click', closeCart);
    $('cart-form').addEventListener('submit', submitCart);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeCart(); });
  }

  function rerender() {
    renderCatalog();
    fabText();
    cartText();
    renderCart();
  }

  function fabText() {
    if (!ui.fab) return;
    ui.fab.querySelector('span').textContent = t('shop.cart');
  }
  function cartText() {
    if (!ui.cart) return;
    ui.cart.querySelector('h3').textContent = t('shop.cart');
  }

  function init() {
    if (!$('shop-grid') || !$('course-grid')) return;
    renderCatalog();
    createUI();
    bindEvents();
    renderCart();
    if (window.I18N && typeof window.I18N.onChange === 'function') window.I18N.onChange(rerender);
  }

  window.ShopModule = { init:init };
})();
