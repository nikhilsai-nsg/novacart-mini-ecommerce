/**
 * NovaCart — Mini E-Commerce Storefront
 * Vanilla JavaScript product catalog, persistent shopping cart, and checkout preview.
 */

'use strict';

/* ==========================================================================
   Product Data Source
   ========================================================================== */

const PRODUCTS = [
  {
    id: 'nc-01',
    name: 'Aura ANC Wireless Headphones',
    category: 'Audio',
    price: 249.00,
    image: 'assets/images/headphones.jpg',
    description: 'Studio-grade active noise cancellation, 40-hour battery life, and memory-foam ear cushions.',
    rating: 4.9,
    reviews: 218,
    badge: 'Best Seller'
  },
  {
    id: 'nc-02',
    name: 'Pulse Portable Smart Speaker',
    category: 'Audio',
    price: 139.00,
    image: 'assets/images/speaker.jpg',
    description: '360-degree acoustic dispersion wrapped in water-resistant woven fabric and anodized aluminum.',
    rating: 4.7,
    reviews: 142,
    badge: ''
  },
  {
    id: 'nc-03',
    name: 'Echo Studio True Wireless Earbuds',
    category: 'Audio',
    price: 169.00,
    image: 'assets/images/earbuds.jpg',
    description: 'Custom 11mm dynamic drivers with adaptive transparency mode and pocketable USB-C case.',
    rating: 4.8,
    reviews: 184,
    badge: 'Popular'
  },
  {
    id: 'nc-04',
    name: 'Chronos Titanium Smartwatch',
    category: 'Wearables',
    price: 329.00,
    image: 'assets/images/smartwatch.jpg',
    description: 'Sapphire crystal display, brushed Grade-5 titanium bezel, dual-band GPS, and 7-day battery.',
    rating: 4.9,
    reviews: 96,
    badge: 'New'
  },
  {
    id: 'nc-05',
    name: 'Velo Fitness Band Pro',
    category: 'Wearables',
    price: 89.00,
    image: 'assets/images/fitness-band.jpg',
    description: 'Featherweight 24/7 heart rate, sleep stage, and recovery tracker with crisp curved OLED.',
    rating: 4.5,
    reviews: 165,
    badge: ''
  },
  {
    id: 'nc-06',
    name: 'Keycraft 75% Mechanical Keyboard',
    category: 'Workspace',
    price: 159.00,
    image: 'assets/images/keyboard.jpg',
    description: 'Hot-swappable tactile switches, CNC aluminum frame, PBT keycaps, and multi-device Bluetooth.',
    rating: 4.8,
    reviews: 203,
    badge: 'Top Rated'
  },
  {
    id: 'nc-07',
    name: 'Lumina Asymmetric Desk Lamp',
    category: 'Workspace',
    price: 119.00,
    image: 'assets/images/desk-lamp.jpg',
    description: 'Flicker-free CRI 97+ architectural task lighting with stepless color temperature dimming.',
    rating: 4.7,
    reviews: 88,
    badge: ''
  },
  {
    id: 'nc-08',
    name: 'Arc Ergonomic Wireless Mouse',
    category: 'Workspace',
    price: 79.00,
    image: 'assets/images/mouse.jpg',
    description: 'Sculpted matte graphite shell with quiet magnetic scroll wheel and 8,000 DPI optical sensor.',
    rating: 4.6,
    reviews: 129,
    badge: ''
  },
  {
    id: 'nc-09',
    name: 'MagDock 3-in-1 Charging Stand',
    category: 'Accessories',
    price: 95.00,
    image: 'assets/images/charging-dock.jpg',
    description: 'Weighted brushed-metal stand delivering simultaneous 15W fast wireless power for your daily kit.',
    rating: 4.8,
    reviews: 151,
    badge: 'Staff Pick'
  },
  {
    id: 'nc-10',
    name: 'Nomad Tech Organizer Sleeve',
    category: 'Accessories',
    price: 54.00,
    image: 'assets/images/tech-pouch.jpg',
    description: 'Structured weather-resistant waxed canvas pouch with elastic cable loops and soft microfiber pockets.',
    rating: 4.6,
    reviews: 112,
    badge: ''
  }
];

/* ==========================================================================
   Constants & Application State
   ========================================================================== */

const STORAGE_KEY = 'novacart_cart_v1';
const FREE_SHIPPING_THRESHOLD = 150;
const FLAT_SHIPPING_RATE = 12;

const state = {
  selectedCategory: 'All',
  searchQuery: '',
  sortBy: 'featured',
  cart: [],
  isLoading: true
};

let lastFocusedElement = null;
let toastCounter = 0;

/* ==========================================================================
   DOM Element References
   ========================================================================== */

const dom = {
  searchInput: document.getElementById('search-input'),
  clearSearchBtn: document.getElementById('clear-search-btn'),
  sortSelect: document.getElementById('sort-select'),
  categoryFilters: document.getElementById('category-filters'),
  productGrid: document.getElementById('product-grid'),
  catalogResultsCount: document.getElementById('catalog-results-count'),
  catalogEmptyState: document.getElementById('catalog-empty-state'),
  emptyStateDescription: document.getElementById('empty-state-description'),
  resetFiltersBtn: document.getElementById('reset-filters-btn'),
  heroFeaturedBtn: document.getElementById('hero-featured-btn'),

  // Header & Cart Drawer
  cartToggleBtn: document.getElementById('cart-toggle-btn'),
  headerCartCount: document.getElementById('header-cart-count'),
  cartBackdrop: document.getElementById('cart-backdrop'),
  cartDrawer: document.getElementById('cart-drawer'),
  closeCartBtn: document.getElementById('close-cart-btn'),
  drawerItemCount: document.getElementById('drawer-item-count'),
  shippingProgressText: document.getElementById('shipping-progress-text'),
  shippingProgressFill: document.getElementById('shipping-progress-fill'),
  cartItemsList: document.getElementById('cart-items-list'),
  cartEmptyState: document.getElementById('cart-empty-state'),
  emptyCartBrowseBtn: document.getElementById('empty-cart-browse-btn'),
  cartSubtotal: document.getElementById('cart-subtotal'),
  cartShipping: document.getElementById('cart-shipping'),
  cartTotal: document.getElementById('cart-total'),
  openCheckoutBtn: document.getElementById('open-checkout-btn'),
  clearCartBtn: document.getElementById('clear-cart-btn'),

  // Checkout Modal
  checkoutModalOverlay: document.getElementById('checkout-modal-overlay'),
  checkoutModal: document.getElementById('checkout-modal'),
  closeCheckoutBtn: document.getElementById('close-checkout-btn'),
  checkoutFormView: document.getElementById('checkout-form-view'),
  checkoutItemsList: document.getElementById('checkout-items-list'),
  checkoutSubtotal: document.getElementById('checkout-subtotal'),
  checkoutShipping: document.getElementById('checkout-shipping'),
  checkoutTotal: document.getElementById('checkout-total'),
  checkoutForm: document.getElementById('checkout-form'),
  checkoutFormAlert: document.getElementById('checkout-form-alert'),
  customerNameInput: document.getElementById('customer-name'),
  customerEmailInput: document.getElementById('customer-email'),
  customerAddressInput: document.getElementById('customer-address'),
  nameError: document.getElementById('name-error'),
  emailError: document.getElementById('email-error'),
  addressError: document.getElementById('address-error'),
  checkoutBackBtn: document.getElementById('checkout-back-btn'),

  // Confirmation View
  checkoutConfirmationView: document.getElementById('checkout-confirmation-view'),
  confirmCustomerName: document.getElementById('confirm-customer-name'),
  confirmOrderId: document.getElementById('confirm-order-id'),
  confirmCustomerEmail: document.getElementById('confirm-customer-email'),
  confirmCustomerAddress: document.getElementById('confirm-customer-address'),
  confirmOrderTotal: document.getElementById('confirm-order-total'),
  confirmItemsList: document.getElementById('confirm-items-list'),
  continueShoppingBtn: document.getElementById('continue-shopping-btn'),

  // Toast
  toastContainer: document.getElementById('toast-container')
};

/* ==========================================================================
   Utility Functions
   ========================================================================== */

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(Number(amount) || 0);
}

function getFallbackImageDataUri(label) {
  const safeText = encodeURIComponent(label || 'NovaCart');
  return (
    'data:image/svg+xml;utf8,' +
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">` +
    `<rect width="400" height="300" fill="%23F3F2EE"/>` +
    `<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" ` +
    `fill="%237C828C" font-family="sans-serif" font-size="16" font-weight="600">${safeText}</text>` +
    `</svg>`
  );
}

function findProductById(productId) {
  return PRODUCTS.find((product) => product.id === productId) || null;
}

function calculateCartTotals() {
  const subtotal = state.cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  const itemCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const shipping = itemCount === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_RATE;
  const total = subtotal + shipping;

  return {
    itemCount,
    subtotal,
    shipping,
    total
  };
}

/* ==========================================================================
   LocalStorage Persistence
   ========================================================================== */

function saveCartToStorage() {
  try {
    const serialized = JSON.stringify(
      state.cart.map((item) => ({
        id: item.id,
        quantity: item.quantity
      }))
    );
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch (error) {
    console.warn('Unable to persist cart to localStorage:', error);
  }
}

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    // Rehydrate against canonical PRODUCTS list to prevent stale prices or invalid IDs
    const hydrated = [];
    for (const entry of parsed) {
      if (!entry || typeof entry.id !== 'string') continue;
      const product = findProductById(entry.id);
      const qty = Number(entry.quantity);

      if (product && Number.isInteger(qty) && qty > 0) {
        const existing = hydrated.find((item) => item.id === product.id);
        if (existing) {
          existing.quantity += qty;
        } else {
          hydrated.push({
            id: product.id,
            name: product.name,
            category: product.category,
            price: product.price,
            image: product.image,
            quantity: Math.min(qty, 99)
          });
        }
      }
    }

    return hydrated;
  } catch (error) {
    console.warn('Corrupted cart data in localStorage, resetting cart:', error);
    return [];
  }
}

/* ==========================================================================
   Toast Notifications
   ========================================================================== */

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  const id = `toast-${++toastCounter}`;
  toast.id = id;
  toast.className = `toast toast-${type}`;
  toast.setAttribute('role', 'status');
  toast.textContent = message;

  dom.toastContainer.appendChild(toast);

  window.setTimeout(() => {
    toast.classList.add('is-leaving');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    window.setTimeout(() => {
      if (toast.parentNode) toast.remove();
    }, 250);
  }, 2600);
}

/* ==========================================================================
   Catalog Filtering, Sorting & Rendering
   ========================================================================== */

function getCategoriesWithCounts() {
  const counts = new Map();
  counts.set('All', PRODUCTS.length);

  for (const product of PRODUCTS) {
    counts.set(product.category, (counts.get(product.category) || 0) + 1);
  }

  return Array.from(counts.entries());
}

function renderCategoryFilters() {
  const categories = getCategoriesWithCounts();
  dom.categoryFilters.innerHTML = '';

  for (const [category, count] of categories) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `filter-pill${state.selectedCategory === category ? ' is-active' : ''}`;
    button.dataset.category = category;
    button.setAttribute('aria-pressed', String(state.selectedCategory === category));

    const labelSpan = document.createElement('span');
    labelSpan.textContent = category;

    const countSpan = document.createElement('span');
    countSpan.className = 'filter-pill-count';
    countSpan.textContent = String(count);

    button.append(labelSpan, countSpan);
    dom.categoryFilters.appendChild(button);
  }
}

function getFilteredProducts() {
  const query = state.searchQuery.trim().toLowerCase();

  let filtered = PRODUCTS.filter((product) => {
    const matchesCategory =
      state.selectedCategory === 'All' || product.category === state.selectedCategory;

    if (!matchesCategory) return false;
    if (!query) return true;

    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    );
  });

  if (state.sortBy === 'price-asc') {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (state.sortBy === 'price-desc') {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  } else if (state.sortBy === 'rating-desc') {
    filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  }

  return filtered;
}

function renderLoadingSkeletons(count = 8) {
  dom.productGrid.innerHTML = '';
  dom.catalogEmptyState.hidden = true;

  for (let i = 0; i < count; i += 1) {
    const card = document.createElement('div');
    card.className = 'skeleton-card';
    card.setAttribute('aria-hidden', 'true');
    card.innerHTML = `
      <div class="skeleton-box skeleton-media"></div>
      <div class="skeleton-box skeleton-line short"></div>
      <div class="skeleton-box skeleton-line medium"></div>
      <div class="skeleton-box skeleton-line"></div>
    `;
    dom.productGrid.appendChild(card);
  }
}

function createProductCard(product) {
  const article = document.createElement('article');
  article.className = 'product-card';

  // Media wrapper
  const media = document.createElement('div');
  media.className = 'product-media';

  const img = document.createElement('img');
  img.className = 'product-image';
  img.src = product.image;
  img.alt = product.name;
  img.addEventListener('error', () => {
    if (!img.dataset.fallbackApplied) {
      img.dataset.fallbackApplied = 'true';
      img.src = getFallbackImageDataUri(product.name);
    }
  });
  media.appendChild(img);

  if (product.badge) {
    const badge = document.createElement('span');
    badge.className = 'product-badge';
    badge.textContent = product.badge;
    media.appendChild(badge);
  }

  // Card body
  const body = document.createElement('div');
  body.className = 'product-body';

  const metaRow = document.createElement('div');
  metaRow.className = 'product-meta-row';

  const category = document.createElement('span');
  category.className = 'product-category';
  category.textContent = product.category;

  const rating = document.createElement('span');
  rating.className = 'product-rating';
  rating.setAttribute('aria-label', `Rated ${product.rating} out of 5 from ${product.reviews} reviews`);
  rating.innerHTML = `<span class="rating-star" aria-hidden="true">&#9733;</span> ${product.rating.toFixed(1)} <span>(${product.reviews})</span>`;

  metaRow.append(category, rating);

  const title = document.createElement('h3');
  title.className = 'product-title';
  title.textContent = product.name;

  const description = document.createElement('p');
  description.className = 'product-description';
  description.textContent = product.description;

  const footer = document.createElement('div');
  footer.className = 'product-footer';

  const price = document.createElement('span');
  price.className = 'product-price tabular-nums';
  price.textContent = formatCurrency(product.price);

  const addButton = document.createElement('button');
  addButton.type = 'button';
  addButton.className = 'btn btn-primary add-to-cart-btn';
  addButton.dataset.productId = product.id;
  addButton.setAttribute('aria-label', `Add ${product.name} to cart`);
  addButton.textContent = 'Add to Cart';

  footer.append(price, addButton);
  body.append(metaRow, title, description, footer);
  article.append(media, body);

  return article;
}

function renderCatalog() {
  if (state.isLoading) {
    renderLoadingSkeletons();
    return;
  }

  const products = getFilteredProducts();
  dom.productGrid.innerHTML = '';

  const totalLabel = products.length === 1 ? '1 product' : `${products.length} products`;
  if (state.searchQuery.trim() || state.selectedCategory !== 'All') {
    dom.catalogResultsCount.textContent = `Showing ${totalLabel} (filtered from ${PRODUCTS.length})`;
  } else {
    dom.catalogResultsCount.textContent = `Showing ${totalLabel}`;
  }

  if (products.length === 0) {
    dom.catalogEmptyState.hidden = false;
    const trimmedQuery = state.searchQuery.trim();
    if (trimmedQuery) {
      dom.emptyStateDescription.textContent = `No products matched "${trimmedQuery}" in ${state.selectedCategory}.`;
    } else {
      dom.emptyStateDescription.textContent = 'No products matched your current filter selection.';
    }
    return;
  }

  dom.catalogEmptyState.hidden = true;
  const fragment = document.createDocumentFragment();
  for (const product of products) {
    fragment.appendChild(createProductCard(product));
  }
  dom.productGrid.appendChild(fragment);
}

/* ==========================================================================
   Cart Operations & Rendering
   ========================================================================== */

function animateCartBadge() {
  dom.headerCartCount.classList.remove('bump');
  // Force reflow so rapid clicks retrigger the bump animation
  void dom.headerCartCount.offsetWidth;
  dom.headerCartCount.classList.add('bump');
  window.setTimeout(() => dom.headerCartCount.classList.remove('bump'), 200);
}

function addToCart(productId, triggerButton = null) {
  const product = findProductById(productId);
  if (!product) {
    showToast('Unable to add product: item not found.', 'error');
    return;
  }

  const existingItem = state.cart.find((item) => item.id === product.id);
  if (existingItem) {
    if (existingItem.quantity >= 99) {
      showToast(`Maximum quantity (99) reached for ${product.name}.`, 'info');
      return;
    }
    existingItem.quantity += 1;
    showToast(`Updated ${product.name} quantity to ${existingItem.quantity}.`, 'info');
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      quantity: 1
    });
    showToast(`Added ${product.name} to your cart.`, 'success');
  }

  if (triggerButton) {
    if (!triggerButton.dataset.originalLabel) {
      triggerButton.dataset.originalLabel = triggerButton.textContent;
    }
    triggerButton.textContent = 'Added!';
    triggerButton.classList.add('is-added');
    window.setTimeout(() => {
      if (document.body.contains(triggerButton)) {
        triggerButton.textContent = triggerButton.dataset.originalLabel;
        triggerButton.classList.remove('is-added');
      }
    }, 900);
  }

  saveCartToStorage();
  renderCart();
  animateCartBadge();
}

function updateCartItemQuantity(productId, delta) {
  const item = state.cart.find((entry) => entry.id === productId);
  if (!item) return;

  const nextQty = item.quantity + delta;
  if (nextQty < 1) {
    return;
  }
  if (nextQty > 99) {
    showToast('Maximum quantity per item is 99.', 'info');
    return;
  }

  item.quantity = nextQty;
  saveCartToStorage();
  renderCart();
}

function removeFromCart(productId) {
  const target = state.cart.find((entry) => entry.id === productId);
  if (!target) return;

  state.cart = state.cart.filter((entry) => entry.id !== productId);
  saveCartToStorage();
  renderCart();
  showToast(`Removed ${target.name} from cart.`, 'info');
}

function clearCart(silent = false) {
  if (state.cart.length === 0) return;
  state.cart = [];
  saveCartToStorage();
  renderCart();
  if (!silent) {
    showToast('Your shopping cart has been cleared.', 'info');
  }
}

function renderShippingProgress(subtotal, itemCount) {
  if (itemCount === 0) {
    dom.shippingProgressText.textContent = `Free express shipping on orders over ${formatCurrency(FREE_SHIPPING_THRESHOLD)}`;
    dom.shippingProgressText.classList.remove('is-free');
    dom.shippingProgressFill.style.width = '0%';
    dom.shippingProgressFill.classList.remove('is-complete');
    return;
  }

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  dom.shippingProgressFill.style.width = `${pct}%`;

  if (remaining === 0) {
    dom.shippingProgressText.textContent = 'You unlocked Free Express Shipping!';
    dom.shippingProgressText.classList.add('is-free');
    dom.shippingProgressFill.classList.add('is-complete');
  } else {
    dom.shippingProgressText.textContent = `Add ${formatCurrency(remaining)} more for free express shipping`;
    dom.shippingProgressText.classList.remove('is-free');
    dom.shippingProgressFill.classList.remove('is-complete');
  }
}

function renderCart() {
  const { itemCount, subtotal, shipping, total } = calculateCartTotals();

  dom.headerCartCount.textContent = String(itemCount);
  dom.drawerItemCount.textContent = `(${itemCount} ${itemCount === 1 ? 'item' : 'items'})`;

  dom.cartSubtotal.textContent = formatCurrency(subtotal);
  dom.cartShipping.textContent =
    itemCount === 0 ? '$0.00' : shipping === 0 ? 'Free' : formatCurrency(shipping);
  dom.cartTotal.textContent = formatCurrency(total);

  renderShippingProgress(subtotal, itemCount);

  dom.cartItemsList.innerHTML = '';

  if (state.cart.length === 0) {
    dom.cartEmptyState.hidden = false;
    dom.openCheckoutBtn.disabled = true;
    dom.clearCartBtn.hidden = true;
    return;
  }

  dom.cartEmptyState.hidden = true;
  dom.openCheckoutBtn.disabled = false;
  dom.clearCartBtn.hidden = false;

  const fragment = document.createDocumentFragment();

  for (const item of state.cart) {
    const li = document.createElement('li');
    li.className = 'cart-item';

    const img = document.createElement('img');
    img.className = 'cart-item-image';
    img.src = item.image;
    img.alt = item.name;
    img.addEventListener('error', () => {
      if (!img.dataset.fallbackApplied) {
        img.dataset.fallbackApplied = 'true';
        img.src = getFallbackImageDataUri(item.name);
      }
    });

    const details = document.createElement('div');
    details.className = 'cart-item-details';

    const top = document.createElement('div');
    top.className = 'cart-item-top';

    const nameWrap = document.createElement('div');
    const nameEl = document.createElement('p');
    nameEl.className = 'cart-item-name';
    nameEl.textContent = item.name;

    const unitPriceEl = document.createElement('p');
    unitPriceEl.className = 'cart-item-unit-price tabular-nums';
    unitPriceEl.textContent = `${formatCurrency(item.price)} each`;
    nameWrap.append(nameEl, unitPriceEl);

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'cart-remove-btn';
    removeBtn.dataset.action = 'remove';
    removeBtn.dataset.productId = item.id;
    removeBtn.setAttribute('aria-label', `Remove ${item.name} from cart`);
    removeBtn.textContent = 'Remove';

    top.append(nameWrap, removeBtn);

    const bottom = document.createElement('div');
    bottom.className = 'cart-item-bottom';

    const qtyControl = document.createElement('div');
    qtyControl.className = 'qty-control';

    const decBtn = document.createElement('button');
    decBtn.type = 'button';
    decBtn.className = 'qty-btn';
    decBtn.dataset.action = 'decrease';
    decBtn.dataset.productId = item.id;
    decBtn.disabled = item.quantity <= 1;
    decBtn.setAttribute('aria-label', `Decrease quantity of ${item.name}`);
    decBtn.textContent = '−';

    const qtyValue = document.createElement('span');
    qtyValue.className = 'qty-value tabular-nums';
    qtyValue.textContent = String(item.quantity);

    const incBtn = document.createElement('button');
    incBtn.type = 'button';
    incBtn.className = 'qty-btn';
    incBtn.dataset.action = 'increase';
    incBtn.dataset.productId = item.id;
    incBtn.disabled = item.quantity >= 99;
    incBtn.setAttribute('aria-label', `Increase quantity of ${item.name}`);
    incBtn.textContent = '+';

    qtyControl.append(decBtn, qtyValue, incBtn);

    const lineTotal = document.createElement('span');
    lineTotal.className = 'cart-item-line-total tabular-nums';
    lineTotal.textContent = formatCurrency(item.price * item.quantity);

    bottom.append(qtyControl, lineTotal);
    details.append(top, bottom);
    li.append(img, details);
    fragment.appendChild(li);
  }

  dom.cartItemsList.appendChild(fragment);
}

/* ==========================================================================
   Drawer & Modal Controls
   ========================================================================== */

function openCartDrawer() {
  lastFocusedElement = document.activeElement;
  dom.cartBackdrop.hidden = false;
  dom.cartDrawer.hidden = false;
  dom.cartToggleBtn.setAttribute('aria-expanded', 'true');
  document.body.classList.add('modal-open');

  requestAnimationFrame(() => {
    dom.cartBackdrop.classList.add('is-open');
    dom.cartDrawer.classList.add('is-open');
  });

  dom.closeCartBtn.focus();
}

function closeCartDrawer(restoreFocus = true) {
  if (dom.cartDrawer.hidden) return;

  dom.cartBackdrop.classList.remove('is-open');
  dom.cartDrawer.classList.remove('is-open');
  dom.cartToggleBtn.setAttribute('aria-expanded', 'false');

  window.setTimeout(() => {
    dom.cartBackdrop.hidden = true;
    dom.cartDrawer.hidden = true;
    if (dom.checkoutModalOverlay.hidden) {
      document.body.classList.remove('modal-open');
    }
    if (restoreFocus && lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }, 220);
}

function resetCheckoutValidation() {
  dom.checkoutFormAlert.hidden = true;
  const fields = [
    { input: dom.customerNameInput, errorEl: dom.nameError },
    { input: dom.customerEmailInput, errorEl: dom.emailError },
    { input: dom.customerAddressInput, errorEl: dom.addressError }
  ];

  for (const { input, errorEl } of fields) {
    input.removeAttribute('aria-invalid');
    errorEl.textContent = '';
  }
}

function renderCheckoutSummary() {
  const { subtotal, shipping, total } = calculateCartTotals();
  dom.checkoutItemsList.innerHTML = '';

  for (const item of state.cart) {
    const li = document.createElement('li');
    li.className = 'checkout-item';

    const info = document.createElement('div');
    info.className = 'checkout-item-info';

    const title = document.createElement('p');
    title.className = 'checkout-item-title';
    title.textContent = item.name;

    const meta = document.createElement('p');
    meta.className = 'checkout-item-meta tabular-nums';
    meta.textContent = `Qty: ${item.quantity} × ${formatCurrency(item.price)}`;
    info.append(title, meta);

    const price = document.createElement('span');
    price.className = 'checkout-item-price tabular-nums';
    price.textContent = formatCurrency(item.price * item.quantity);

    li.append(info, price);
    dom.checkoutItemsList.appendChild(li);
  }

  dom.checkoutSubtotal.textContent = formatCurrency(subtotal);
  dom.checkoutShipping.textContent = shipping === 0 ? 'Free' : formatCurrency(shipping);
  dom.checkoutTotal.textContent = formatCurrency(total);
}

function openCheckoutModal() {
  if (state.cart.length === 0) {
    showToast('Add at least one item to your cart before checking out.', 'error');
    return;
  }

  lastFocusedElement = document.activeElement;
  closeCartDrawer(false);

  dom.checkoutFormView.hidden = false;
  dom.checkoutConfirmationView.hidden = true;
  resetCheckoutValidation();
  renderCheckoutSummary();

  dom.checkoutModalOverlay.hidden = false;
  document.body.classList.add('modal-open');

  requestAnimationFrame(() => {
    dom.checkoutModalOverlay.classList.add('is-open');
    dom.customerNameInput.focus();
  });
}

function closeCheckoutModal() {
  if (dom.checkoutModalOverlay.hidden) return;

  dom.checkoutModalOverlay.classList.remove('is-open');
  window.setTimeout(() => {
    dom.checkoutModalOverlay.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }, 220);
}

/* ==========================================================================
   Checkout Validation & Demo Order Submission
   ========================================================================== */

function validateField(input, errorEl, validatorFn) {
  const errorMessage = validatorFn(input.value);
  if (errorMessage) {
    input.setAttribute('aria-invalid', 'true');
    errorEl.textContent = errorMessage;
    return false;
  }
  input.removeAttribute('aria-invalid');
  errorEl.textContent = '';
  return true;
}

function validateName(value) {
  const trimmed = value.trim();
  if (!trimmed) return 'Full name is required.';
  if (trimmed.length < 2) return 'Please enter at least 2 characters.';
  return '';
}

function validateEmail(value) {
  const trimmed = value.trim();
  if (!trimmed) return 'Email address is required.';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmed)) return 'Please enter a valid email address.';
  return '';
}

function validateAddress(value) {
  const trimmed = value.trim();
  if (!trimmed) return 'Shipping address is required.';
  if (trimmed.length < 8) return 'Please enter a complete street address.';
  return '';
}

function handleCheckoutSubmit(event) {
  event.preventDefault();

  if (state.cart.length === 0) {
    showToast('Your cart is empty.', 'error');
    closeCheckoutModal();
    return;
  }

  const isNameValid = validateField(dom.customerNameInput, dom.nameError, validateName);
  const isEmailValid = validateField(dom.customerEmailInput, dom.emailError, validateEmail);
  const isAddressValid = validateField(dom.customerAddressInput, dom.addressError, validateAddress);

  if (!isNameValid || !isEmailValid || !isAddressValid) {
    dom.checkoutFormAlert.hidden = false;
    const firstInvalid = dom.checkoutForm.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  dom.checkoutFormAlert.hidden = true;

  const { total } = calculateCartTotals();
  const orderId = `#NC-${Math.floor(100000 + Math.random() * 900000)}`;
  const customerName = dom.customerNameInput.value.trim();
  const customerEmail = dom.customerEmailInput.value.trim();
  const customerAddress = dom.customerAddressInput.value.trim();

  // Populate confirmation summary before clearing cart
  dom.confirmCustomerName.textContent = customerName;
  dom.confirmOrderId.textContent = orderId;
  dom.confirmCustomerEmail.textContent = customerEmail;
  dom.confirmCustomerAddress.textContent = customerAddress;
  dom.confirmOrderTotal.textContent = formatCurrency(total);

  dom.confirmItemsList.innerHTML = '';
  for (const item of state.cart) {
    const li = document.createElement('li');
    const left = document.createElement('span');
    left.textContent = `${item.quantity} × ${item.name}`;

    const right = document.createElement('strong');
    right.className = 'tabular-nums';
    right.textContent = formatCurrency(item.price * item.quantity);

    li.append(left, right);
    dom.confirmItemsList.appendChild(li);
  }

  // Switch modal view and clear demo cart
  dom.checkoutFormView.hidden = true;
  dom.checkoutConfirmationView.hidden = false;
  dom.checkoutForm.reset();
  clearCart(true);
  showToast(`Demo order ${orderId} confirmed!`, 'success');
  dom.continueShoppingBtn.focus();
}

/* ==========================================================================
   Event Listeners & Initialization
   ========================================================================== */

function bindEvents() {
  // Search input
  dom.searchInput.addEventListener('input', (event) => {
    state.searchQuery = event.target.value;
    dom.clearSearchBtn.hidden = state.searchQuery.length === 0;
    renderCatalog();
  });

  dom.clearSearchBtn.addEventListener('click', () => {
    state.searchQuery = '';
    dom.searchInput.value = '';
    dom.clearSearchBtn.hidden = true;
    renderCatalog();
    dom.searchInput.focus();
  });

  // Sort select
  dom.sortSelect.addEventListener('change', (event) => {
    state.sortBy = event.target.value;
    renderCatalog();
  });

  // Category filter delegation
  dom.categoryFilters.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-pill');
    if (!button) return;

    state.selectedCategory = button.dataset.category;
    renderCategoryFilters();
    renderCatalog();
  });

  // Reset filters
  dom.resetFiltersBtn.addEventListener('click', () => {
    state.selectedCategory = 'All';
    state.searchQuery = '';
    state.sortBy = 'featured';
    dom.searchInput.value = '';
    dom.clearSearchBtn.hidden = true;
    dom.sortSelect.value = 'featured';
    renderCategoryFilters();
    renderCatalog();
  });

  // Hero quick add button
  if (dom.heroFeaturedBtn) {
    dom.heroFeaturedBtn.addEventListener('click', () => {
      addToCart('nc-01', dom.heroFeaturedBtn);
    });
  }

  // Product grid Add to Cart delegation
  dom.productGrid.addEventListener('click', (event) => {
    const button = event.target.closest('.add-to-cart-btn');
    if (!button) return;
    addToCart(button.dataset.productId, button);
  });

  // Cart drawer open/close
  dom.cartToggleBtn.addEventListener('click', openCartDrawer);
  dom.closeCartBtn.addEventListener('click', () => closeCartDrawer());
  dom.cartBackdrop.addEventListener('click', () => closeCartDrawer());
  dom.emptyCartBrowseBtn.addEventListener('click', () => {
    closeCartDrawer();
    document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth' });
  });

  // Cart item quantity & removal delegation
  dom.cartItemsList.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;

    const { action, productId } = button.dataset;
    if (action === 'increase') {
      updateCartItemQuantity(productId, 1);
    } else if (action === 'decrease') {
      updateCartItemQuantity(productId, -1);
    } else if (action === 'remove') {
      removeFromCart(productId);
    }
  });

  dom.clearCartBtn.addEventListener('click', () => clearCart(false));

  // Checkout modal open/close
  dom.openCheckoutBtn.addEventListener('click', openCheckoutModal);
  dom.closeCheckoutBtn.addEventListener('click', closeCheckoutModal);
  dom.checkoutBackBtn.addEventListener('click', () => {
    closeCheckoutModal();
    window.setTimeout(openCartDrawer, 230);
  });
  dom.continueShoppingBtn.addEventListener('click', closeCheckoutModal);

  // Backdrop click closes modal
  dom.checkoutModalOverlay.addEventListener('click', (event) => {
    if (event.target === dom.checkoutModalOverlay) {
      closeCheckoutModal();
    }
  });

  // Real-time error clearing & form submit
  dom.customerNameInput.addEventListener('input', () => {
    if (dom.customerNameInput.hasAttribute('aria-invalid')) {
      validateField(dom.customerNameInput, dom.nameError, validateName);
    }
  });
  dom.customerEmailInput.addEventListener('input', () => {
    if (dom.customerEmailInput.hasAttribute('aria-invalid')) {
      validateField(dom.customerEmailInput, dom.emailError, validateEmail);
    }
  });
  dom.customerAddressInput.addEventListener('input', () => {
    if (dom.customerAddressInput.hasAttribute('aria-invalid')) {
      validateField(dom.customerAddressInput, dom.addressError, validateAddress);
    }
  });

  dom.checkoutForm.addEventListener('submit', handleCheckoutSubmit);

  // Escape key closes open modal or drawer
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;

    if (!dom.checkoutModalOverlay.hidden) {
      closeCheckoutModal();
    } else if (!dom.cartDrawer.hidden) {
      closeCartDrawer();
    }
  });
}

function init() {
  state.cart = loadCartFromStorage();
  renderCategoryFilters();
  renderCart();
  renderCatalog(); // Shows loading skeleton initially
  bindEvents();

  // Brief non-blocking loading transition for clean visual polish
  window.setTimeout(() => {
    state.isLoading = false;
    renderCatalog();
  }, 180);
}

document.addEventListener('DOMContentLoaded', init);
