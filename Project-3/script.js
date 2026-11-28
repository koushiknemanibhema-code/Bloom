document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-link');
  const menuCards = document.querySelectorAll('#items > div');

  const modal = document.createElement('div');
  modal.className = 'info-modal hidden';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML = `
    <div class="modal-card" role="document">
      <button class="modal-close" type="button" aria-label="Close dialog">×</button>
      <h2 id="modal-title">Bloom</h2>
      <p id="modal-text"></p>
    </div>
  `;
  document.body.appendChild(modal);

  const modalTitle = modal.querySelector('#modal-title');
  const modalText = modal.querySelector('#modal-text');
  const closeButton = modal.querySelector('.modal-close');

  const showModal = (title, text) => {
    modalTitle.textContent = title;
    modalText.textContent = text;
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
  };

  const hideModal = () => {
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
  };

  closeButton.addEventListener('click', hideModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      hideModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
      hideModal();
    }
  });

  navLinks.forEach((button) => {
    button.addEventListener('click', () => {
      navLinks.forEach((navButton) => navButton.classList.toggle('active', navButton === button));

      const action = button.dataset.nav;

      if (action === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (action === 'about') {
        showModal(
          'About Bloom',
          'Bloom is a warm and welcoming café where comforting flavors meet a cozy atmosphere. Whether you’re stopping by for your morning coffee, enjoying a fresh treat, or catching up with friends, we’re here to make every visit feel special.'
        );
        return;
      }

      if (action === 'contact') {
        showModal('Contact Bloom', 'Call us at ####-###-#### for more information.');
      }
    });
  });

  let cartCount = 0;
  const cartButton = document.createElement('button');
  cartButton.type = 'button';
  cartButton.className = 'cart-pill';
  cartButton.innerHTML = 'Cart <span id="cart-count">0</span>';
  document.body.appendChild(cartButton);

  const cartCountNode = cartButton.querySelector('#cart-count');

  const updateCart = () => {
    cartCountNode.textContent = String(cartCount);
  };

  menuCards.forEach((card) => {
    const itemName = card.querySelector('p')?.textContent.split(' - ')[0] || 'Menu item';
    const priceNode = card.querySelectorAll('p')[1];

    if (priceNode) {
      priceNode.classList.add('price-tag');
    }

    const addButton = document.createElement('button');
    addButton.type = 'button';
    addButton.className = 'add-cart';
    addButton.textContent = 'Add to cart';

    addButton.addEventListener('click', () => {
      cartCount += 1;
      updateCart();
      showModal('Added to cart', `${itemName} has been added to your order. Total items: ${cartCount}.`);
    });

    card.appendChild(addButton);
  });

  cartButton.addEventListener('click', () => {
    if (cartCount === 0) {
      showModal('Your cart is empty', 'Pick a favorite item from the menu to begin your order.');
      return;
    }

    showModal('Cart summary', `You have ${cartCount} item${cartCount > 1 ? 's' : ''} in your bag.`);
  });

  updateCart();
});
