const sampleProducts = [
    {
        name: 'Noir Utility Jacket',
        price: 55000,
        image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80'
    },
    {
        name: 'Raf Sierra Hoodie',
        price: 42000,
        image: 'https://images.unsplash.com/photo-1495121605193-b116b5b9c5d1?auto=format&fit=crop&w=900&q=80'
    },
    {
        name: 'Elevated Cargo Pants',
        price: 32000,
        image: 'https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=900&q=80'
    }
];

let cartCount = 0;

function showSection(sectionId) {
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateCartCount() {
    document.querySelector('#cart-count span').innerText = cartCount;
}

function addToCart() {
    cartCount += 1;
    updateCartCount();
    alert('Item added to bag.');
}

function formatPrice(value) {
    return value.toLocaleString('en-US') + ' RWF';
}

function renderProducts() {
    const display = document.getElementById('product-display');
    display.innerHTML = '';

    if (sampleProducts.length === 0) {
        display.innerHTML = '<div id="empty-msg">Showroom is currently empty. Add a new product from Upload.</div>';
        return;
    }

    sampleProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-img">
                <button class="delete-btn" onclick="this.closest('.card').remove()"><i class="fas fa-times"></i></button>
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="card-info">
                <h3>${product.name}</h3>
                <span class="price-tag">${formatPrice(product.price)}</span>
                <button class="add-btn" onclick="addToCart()">Add To Bag</button>
            </div>
        `;
        display.appendChild(card);
    });
}

function uploadProduct() {
    const name = document.getElementById('prodName').value.trim();
    const priceVal = document.getElementById('prodPrice').value.trim();
    const file = document.getElementById('prodFile').files[0];

    if (!name || !priceVal || !file) {
        alert('Please fill all fields.');
        return;
    }

    const cleanPrice = Number(priceVal.replace(/[^0-9]/g, ''));
    if (!cleanPrice) {
        alert('Enter a valid numerical price.');
        return;
    }

    const imageUrl = URL.createObjectURL(file);

    sampleProducts.unshift({
        name,
        price: cleanPrice,
        image: imageUrl
    });

    renderProducts();
    showSection('products');

    document.getElementById('prodName').value = '';
    document.getElementById('prodPrice').value = '';
    document.getElementById('prodFile').value = '';
}

window.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartCount();
});
