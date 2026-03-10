// ===== Header Scroll Effect =====
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// ===== Mobile Menu Toggle =====
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
}

// ===== Newsletter Form =====
const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input[type="email"]').value;
    alert(`Thank you for subscribing with ${email}! You'll receive our latest updates soon.`);
    newsletterForm.reset();
  });
}

// ===== Contact Form =====
const contactForm = document.getElementById('contactForm');
const contactFormCard = document.getElementById('contactFormCard');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Show success message
    contactFormCard.innerHTML = `
      <div class="success-message">
        <div class="success-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        </div>
        <h3>Message Sent!</h3>
        <p>Thank you for reaching out. Our team will get back to you within 24-48 hours.</p>
      </div>
    `;
  });
}

// ===== FAQ Accordion =====
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  
  question.addEventListener('click', () => {
    // Close all other items
    faqItems.forEach(otherItem => {
      if (otherItem !== item) {
        otherItem.classList.remove('open');
      }
    });
    
    // Toggle current item
    item.classList.toggle('open');
  });
});

// ===== Shop Page - Filter & Sort =====
const filterTabs = document.querySelectorAll('.filter-tab');
const productCards = document.querySelectorAll('.product-card');
const sortSelect = document.getElementById('sortSelect');

// Filter products by category
filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Update active tab
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    
    const category = tab.dataset.category;
    
    productCards.forEach(card => {
      if (category === 'all' || card.dataset.category === category) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Sort products
if (sortSelect) {
  sortSelect.addEventListener('change', () => {
    const sortValue = sortSelect.value;
    const productsGrid = document.querySelector('.products-grid');
    const products = Array.from(productCards);
    
    products.sort((a, b) => {
      const priceA = parseFloat(a.dataset.price);
      const priceB = parseFloat(b.dataset.price);
      const nameA = a.dataset.name.toLowerCase();
      const nameB = b.dataset.name.toLowerCase();
      
      switch (sortValue) {
        case 'price-low':
          return priceA - priceB;
        case 'price-high':
          return priceB - priceA;
        case 'name':
          return nameA.localeCompare(nameB);
        default:
          return 0;
      }
    });
    
    products.forEach(product => productsGrid.appendChild(product));
  });
}

// Check URL params for category filter on page load
if (window.location.pathname.includes('shop')) {
  const urlParams = new URLSearchParams(window.location.search);
  const categoryParam = urlParams.get('category');
  
  if (categoryParam) {
    const targetTab = document.querySelector(`.filter-tab[data-category="${categoryParam}"]`);
    if (targetTab) {
      targetTab.click();
    }
  }
}

// ===== Add to Cart =====
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cartCount = document.querySelector('.cart-count');
let cartItems = 0;

addToCartButtons.forEach(button => {
  button.addEventListener('click', () => {
    cartItems++;
    if (cartCount) {
      cartCount.textContent = cartItems;
    }
    
    // Visual feedback
    button.textContent = 'Added!';
    button.style.backgroundColor = '#C9A962';
    
    setTimeout(() => {
      button.textContent = 'Add to Bag';
      button.style.backgroundColor = '';
    }, 1500);
  });
});
