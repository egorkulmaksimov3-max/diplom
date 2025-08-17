const products = [

    { 
        id: 1, 
        name: "Лилии", 
        category: "Цветы", 
        price: 11000, 
        image: './image/flower1.jpg'      
    }, 
    { 
        id: 2, 
        name: "Тюльпаны", 
        category: "Цветы", 
        price: 17000,
        image: './image/flower2.jpg'      
    },
    { 
        id: 3, 
        name: "Орхидея", 
        category: "Цветы", 
        price: 3500,
        image: './image/flower3.jpg'      
    },
     { 
        id: 4, 
        name: "Розы", 
        category: "Цветы", 
        price: 10000,
        image: './image/flower4.jpg'      
    },

    { 
        id: 5, 
        name: "Климатис", 
        category: "Цветы", 
        price: 15000,
        image: './image/flower5.jpg'      
    },
      { 
        id: 6, 
        name: "Мелкоцветка", 
        category: "Цветы", 
        price: 2200, 
        image: './image/flower6.jpg'      
    }, 
     { 
        id: 7, 
        name: "Хризантема", 
        category: "Цветы", 
        price: 11000, 
        image: './image/flower7.jpg'      
    }, 
     { 
        id: 8, 
        name: "Тысячалисник", 
        category: "Цветы", 
        price: 8600, 
        image: './image/flower8.jpg'      
    }, 
    { 
        id: 9, 
        name: "Спатифиллум", 
        category: "Цветы", 
        price: 6800, 
        image: './image/flower9.jpg'      
    }, 
    { 
        id: 10, 
        name: "Антуриум", 
        category: "Цветы", 
        price: 9300, 
        image: './image/flower10.jpg'      
    }, 

    
]
let filteredProducts = [...products];




function updateProductsDisplay() {

  const searchValue = document.getElementById('search-input').value.toLowerCase();


  const sortValue = document.getElementById('sort-select').value;


  filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchValue) ||
    product.category.toLowerCase().includes(searchValue)
  );


  if (sortValue === 'price-asc') {
    filteredProducts.sort((a, b) => a.price - b.price); 
  } else if (sortValue === 'price-desc') {
    filteredProducts.sort((a, b) => b.price - a.price);  
  } else if (sortValue === 'name-asc') {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));  
  } else if (sortValue === 'name-desc') {
    filteredProducts.sort((a, b) => b.name.localeCompare(a.name)); 
  }

  renderProducts(filteredProducts);
}



function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = count;
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}


function createProductCard(product) { 
    return `
    <div class="product-card" data-id="${product.id}">
      <div class="product-image-container">
        <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
      </div>
      <div class="product-info">
        <h3 class="product-title">${product.name}</h3>
        <p class="product-category">${product.category}</p>
        <p class="product-price">${product.price.toLocaleString()} ₽</p>

        <div class="buttons">
          <button class="add-to-cart">Добавить в корзину</button>
          <a href="products/product${product.id}.html" class="more-info">Подробнее</a>
        </div>
      </div>
    </div>
    `;
}

function renderProducts(productsToRender) { 
  const productList = document.querySelector('.product-list');
  productList.innerHTML = ""; 

  productsToRender.forEach(product => { 
    productList.innerHTML += createProductCard(product);
  });

  document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', (e) => {

      const productId = parseInt(e.target.closest('.product-card').dataset.id);
      addToCart(productId);
    });
  });
}


document.getElementById('search-input').addEventListener('input', updateProductsDisplay);

document.getElementById('sort-select').addEventListener('change', updateProductsDisplay);
document.querySelector('.cart').addEventListener('click', () => { 
    window.location.href="cart.html"
})


document.addEventListener("DOMContentLoaded", () => {

  renderProducts(products);

  updateCartCount();
});



