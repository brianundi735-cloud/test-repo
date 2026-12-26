// Mobile Navigation
const menuBtn = document.querySelector('#menu-btn');
const navbar = document.querySelector('.navbar');

if (menuBtn && navbar) {
    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('fa-times');
        navbar.classList.toggle('active');
    });

    window.addEventListener('scroll', () => {
        menuBtn.classList.remove('fa-times');
        navbar.classList.remove('active');
    });
}

// Plugin 1: Swiper
if (typeof Swiper !== 'undefined') {
    document.querySelectorAll('.review-slider, .product-slider').forEach(slider => {
        new Swiper(slider, {
            spaceBetween: 20,
            loop: true,
            grabCursor: true,
            pagination: { el: slider.querySelector('.swiper-pagination'), clickable: true },
            autoplay: { delay: 6000, disableOnInteraction: false },
            breakpoints: {
                0: { slidesPerView: 1 },
                768: { slidesPerView: 2 }
            }
        });
    });
}

// Plugin 2: AOS
if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 700, once: true });
}

// Plugin 3: GLightbox
if (typeof GLightbox !== 'undefined') {
    GLightbox({ selector: '.glightbox' });
}

// Product Search Filter
const productSearch = document.querySelector('#product-search');
if (productSearch) {
    productSearch.addEventListener('input', () => {
        const query = productSearch.value.trim().toLowerCase();
        document.querySelectorAll('.product-card').forEach(card => {
            const name = (card.dataset.name || card.textContent).toLowerCase();
            card.style.display = name.includes(query) ? 'flex' : 'none';
        });
    });
}

// Q&A Search & Accordion
const faqSearch = document.querySelector('#faq-search');
if (faqSearch) {
    faqSearch.addEventListener('input', () => {
        const query = faqSearch.value.trim().toLowerCase();
        document.querySelectorAll('.faq-item').forEach(item => {
            item.style.display = item.textContent.toLowerCase().includes(query) ? 'block' : 'none';
        });
    });
}

document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.parentElement.classList.toggle('open');
    });
});

// Shopping Basket (localStorage)
const CART_KEY = 'bean_boutique_cart';
const getCart = () => JSON.parse(localStorage.getItem(CART_KEY) || '[]');
const saveCart = cart => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
};

const updateCartCount = () => {
    const countEl = document.querySelector('#cart-count');
    if (countEl) {
        const totalQty = getCart().reduce((sum, item) => sum + item.qty, 0);
        countEl.textContent = totalQty;
    }
};

document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
        const cart = getCart();
        const id = button.dataset.id;
        const name = button.dataset.name;
        const price = parseFloat(button.dataset.price);
        const existing = cart.find(item => item.id === id);

        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ id, name, price, qty: 1 });
        }

        saveCart(cart);
        button.textContent = 'added!';
        setTimeout(() => (button.textContent = 'add to basket'), 900);
    });
});

// Render Basket Page
const basketItemsEl = document.querySelector('#basket-items');
const basketTotalEl = document.querySelector('#basket-total');

const renderBasket = () => {
    if (!basketItemsEl || !basketTotalEl) return;
    const cart = getCart();

    if (cart.length === 0) {
        basketItemsEl.innerHTML = '<p>Your basket is currently empty.</p>';
        basketTotalEl.textContent = '$0.00';
        return;
    }

    let total = 0;
    basketItemsEl.innerHTML = cart.map((item, idx) => {
        const subtotal = item.price * item.qty;
        total += subtotal;
        return `
            <div class="basket-row">
                <span><strong>${item.name}</strong> ($${item.price.toFixed(2)} &times; ${item.qty})</span>
                <span>$${subtotal.toFixed(2)}</span>
                <button type="button" class="btn remove-item" data-index="${idx}">remove</button>
            </div>
        `;
    }).join('');

    basketTotalEl.textContent = `$${total.toFixed(2)}`;

    basketItemsEl.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', () => {
            const updated = getCart();
            updated.splice(Number(btn.dataset.index), 1);
            saveCart(updated);
            renderBasket();
        });
    });
};

const clearBtn = document.querySelector('#clear-basket');
if (clearBtn) {
    clearBtn.addEventListener('click', () => {
        saveCart([]);
        renderBasket();
    });
}

const checkoutBtn = document.querySelector('#checkout-btn');
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (getCart().length === 0) {
            alert('Your basket is empty.');
            return;
        }
        alert('Thank you for your order! Your coffee is being prepared.');
        saveCart([]);
        renderBasket();
    });
}

updateCartCount();
renderBasket();
