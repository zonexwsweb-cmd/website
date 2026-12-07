/**
 * cart.js — localStorage cart state, drawer open/close, quantity controls
 * Phase 02: UI behaviour. Full AJAX add-to-cart in Phase 03.
 */

const CART_KEY = 'vapier_cart';

export function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || { items: [] };
  } catch { return { items: [] }; }
}

export function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
  renderCartDrawer();
}

function updateCartCount() {
  const cart  = getCart();
  const total = cart.items.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? '' : 'none';
  });
}

function formatPrice(cents) {
  return '$' + (cents / 100).toFixed(2);
}

function renderCartDrawer() {
  const body    = document.querySelector('.cart-drawer__body');
  const footer  = document.querySelector('.cart-drawer__footer');
  if (!body) return;

  const cart = getCart();
  if (cart.items.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty__icon">🛒</div>
        <p>Your cart is empty</p>
        <a href="collection.html" class="btn btn--dark btn--sm" style="margin-top:16px">Start Shopping</a>
      </div>`;
    if (footer) footer.style.display = 'none';
    return;
  }

  if (footer) footer.style.display = '';

  body.innerHTML = cart.items.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <img class="cart-item__img" src="${item.image}" alt="${item.name}" width="80" height="80" loading="lazy">
      <div>
        <div class="cart-item__name">${item.name}</div>
        <div class="cart-item__variant">${item.variant || ''}</div>
        <div class="cart-item__price-row">
          <div class="cart-item__qty">
            <button class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Decrease quantity">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
          <span>${formatPrice(item.price * item.qty)}</span>
        </div>
      </div>
    </div>`).join('');

  // Quantity controls
  body.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id     = btn.dataset.id;
      const action = btn.dataset.action;
      const c      = getCart();
      const idx    = c.items.findIndex(i => i.id === id);
      if (idx < 0) return;
      if (action === 'inc') c.items[idx].qty++;
      else {
        c.items[idx].qty--;
        if (c.items[idx].qty <= 0) c.items.splice(idx, 1);
      }
      saveCart(c);
    });
  });

  // Subtotal
  const subtotal = cart.items.reduce((s, i) => s + i.price * i.qty, 0);
  const subEl = document.querySelector('.cart-subtotal-amount');
  if (subEl) subEl.textContent = formatPrice(subtotal);
}

export function addToCart(item) {
  const cart = getCart();
  const idx  = cart.items.findIndex(i => i.id === item.id);
  if (idx >= 0) cart.items[idx].qty++;
  else cart.items.push({ ...item, qty: 1 });
  saveCart(cart);
  openCartDrawer();
}

function openCartDrawer() {
  const drawer  = document.querySelector('.cart-drawer');
  const overlay = document.querySelector('.overlay');
  drawer?.classList.add('is-open');
  overlay?.classList.add('is-visible');
  document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
  const drawer  = document.querySelector('.cart-drawer');
  const overlay = document.querySelector('.overlay');
  drawer?.classList.remove('is-open');
  overlay?.classList.remove('is-visible');
  document.body.style.overflow = '';
}

export function initCart() {
  updateCartCount();
  renderCartDrawer();

  // Open cart drawer
  document.querySelectorAll('[data-cart-open]').forEach(btn => {
    btn.addEventListener('click', openCartDrawer);
  });

  // Close cart drawer
  document.querySelectorAll('[data-cart-close]').forEach(btn => {
    btn.addEventListener('click', closeCartDrawer);
  });

  document.querySelector('.overlay')?.addEventListener('click', closeCartDrawer);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCartDrawer(); });

  // Add-to-cart buttons
  document.querySelectorAll('[data-add-to-cart]').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('[data-product-id]') || btn.closest('.product-card');
      addToCart({
        id:      btn.dataset.addToCart  || 'unknown',
        name:    card?.dataset.productName || btn.dataset.name || 'Product',
        price:   parseInt(card?.dataset.productPrice || btn.dataset.price || '0'),
        image:   card?.dataset.productImage || btn.dataset.image || '',
        variant: btn.dataset.variant || ''
      });
    });
  });
}
