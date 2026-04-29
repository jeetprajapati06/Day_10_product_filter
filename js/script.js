const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 89.99,
    description: 'Noise-cancelling design with up to 24 hours of battery life.',
  },
  {
    id: 2,
    name: 'Coffee Maker',
    category: 'Home',
    price: 49.0,
    description: 'Brew fresh coffee in minutes with a compact design.',
  },
  {
    id: 3,
    name: 'Running Shoes',
    category: 'Sports',
    price: 69.99,
    description: 'Lightweight cushioning and breathable upper for daily runs.',
  },
  {
    id: 4,
    name: 'Smart Watch',
    category: 'Electronics',
    price: 129.99,
    description: 'Track workouts, heart rate, and notifications on the go.',
  },
  {
    id: 5,
    name: 'Desk Lamp',
    category: 'Home',
    price: 29.99,
    description: 'Adjustable LED light with warm and cool color modes.',
  },
  {
    id: 6,
    name: 'Yoga Mat',
    category: 'Sports',
    price: 24.99,
    description: 'Non-slip surface and extra cushioning for comfortable practice.',
  },
];

const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const productList = document.getElementById('productList');

function initCategoryOptions() {
  const categories = Array.from(new Set(products.map((product) => product.category)));
  categories.sort();
  categories.forEach((category) => {
    const option = document.createElement('option');
    option.value = category.toLowerCase();
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

function renderProducts(items) {
  productList.innerHTML = '';

  if (!items.length) {
    const emptyCard = document.createElement('div');
    emptyCard.className = 'empty-state';
    emptyCard.textContent = 'No products match your search or selected category.';
    productList.appendChild(emptyCard);
    return;
  }

  items.forEach((product) => {
    const card = document.createElement('article');
    card.className = 'card';

    card.innerHTML = `
      <div class="category">${product.category}</div>
      <h2>${product.name}</h2>
      <p class="description">${product.description}</p>
      <p class="price">$${product.price.toFixed(2)}</p>
    `;

    productList.appendChild(card);
  });
}

function filterProducts() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filtered = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchText) ||
      product.description.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === 'all' ||
      product.category.toLowerCase() === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  renderProducts(filtered);
}

searchInput.addEventListener('input', filterProducts);
categoryFilter.addEventListener('change', filterProducts);

initCategoryOptions();
renderProducts(products);
