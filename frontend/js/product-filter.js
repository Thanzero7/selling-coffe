document.addEventListener('DOMContentLoaded', function() {
    // Sample product data
    const products = [
        {
            id: 1,
            name: "Gayo Honey Process",
            origin: "Aceh",
            process: "Honey",
            flavorProfile: ["Fruity", "Sweet"],
            roastLevel: "Medium",
            price: 95000,
            image: "assets/products/gayo-honey.jpg"
        },
        {
            id: 2,
            name: "Flores Bajawa Washed",
            origin: "Flores",
            process: "Washed",
            flavorProfile: ["Floral", "Tea-like"],
            roastLevel: "Light",
            price: 105000,
            image: "assets/products/flores-bajawa.jpg"
        },
        {
            id: 3,
            name: "Kintamani Natural",
            origin: "Bali",
            process: "Natural",
            flavorProfile: ["Berry", "Chocolate"],
            roastLevel: "Medium",
            price: 110000,
            image: "assets/products/kintamani.jpg"
        },
        {
            id: 4,
            name: "Java Preanger",
            origin: "Java",
            process: "Washed",
            flavorProfile: ["Nutty", "Chocolate"],
            roastLevel: "Medium-Dark",
            price: 90000,
            image: "assets/products/java-preanger.jpg"
        },
        {
            id: 5,
            name: "Toraja Sapan",
            origin: "Sulawesi",
            process: "Washed",
            flavorProfile: ["Spicy", "Dark Chocolate"],
            roastLevel: "Dark",
            price: 120000,
            image: "assets/products/toraja.jpg"
        },
        {
            id: 6,
            name: "Mandheling Lintong",
            origin: "Sumatra",
            process: "Wet-Hulled",
            flavorProfile: ["Earthy", "Herbal"],
            roastLevel: "Medium",
            price: 100000,
            image: "assets/products/mandheling.jpg"
        }
    ];

    // DOM Elements
    const productGrid = document.querySelector('.product-grid');
    const originFilter = document.getElementById('origin-filter');
    const processFilter = document.getElementById('process-filter');
    const flavorFilter = document.getElementById('flavor-filter');
    const roastFilter = document.getElementById('roast-filter');
    const sortSelect = document.getElementById('sort-by');
    const filterButton = document.querySelector('.filter-button');
    const filterPanel = document.querySelector('.filter-panel');
    const applyFiltersButton = document.querySelector('.apply-filters');
    const clearFiltersButton = document.querySelector('.clear-filters');

    // Initialize filters
    function initFilters() {
        // Get unique values for each filter
        const origins = [...new Set(products.map(p => p.origin))];
        const processes = [...new Set(products.map(p => p.process))];
        const flavors = [...new Set(products.flatMap(p => p.flavorProfile))];
        const roasts = [...new Set(products.map(p => p.roastLevel))];

        // Populate origin filter
        origins.forEach(origin => {
            const option = document.createElement('option');
            option.value = origin;
            option.textContent = origin;
            originFilter.appendChild(option);
        });

        // Populate process filter
        processes.forEach(process => {
            const option = document.createElement('option');
            option.value = process;
            option.textContent = process;
            processFilter.appendChild(option);
        });

        // Populate flavor filter
        flavors.forEach(flavor => {
            const option = document.createElement('option');
            option.value = flavor;
            option.textContent = flavor;
            flavorFilter.appendChild(option);
        });

        // Populate roast filter
        roasts.forEach(roast => {
            const option = document.createElement('option');
            option.value = roast;
            option.textContent = roast;
            roastFilter.appendChild(option);
        });
    }

    // Render products
    function renderProducts(productsToRender) {
        productGrid.innerHTML = '';

        if (productsToRender.length === 0) {
            productGrid.innerHTML = '<p class="no-results">Tidak ada produk yang sesuai dengan filter Anda.</p>';
            return;
        }

        productsToRender.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            
            productCard.innerHTML = `
                <a href="product-detail.html?id=${product.id}">
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-origin">${product.origin}</p>
                        <p class="product-tasting">${product.flavorProfile.join(" • ")}</p>
                        <p class="product-price">Rp ${product.price.toLocaleString('id-ID')}</p>
                    </div>
                </a>
            `;
            
            productGrid.appendChild(productCard);
        });
    }

    // Filter products
    function filterProducts() {
        const originValue = originFilter.value;
        const processValue = processFilter.value;
        const flavorValue = flavorFilter.value;
        const roastValue = roastFilter.value;
        const sortValue = sortSelect.value;

        let filteredProducts = [...products];

        // Apply filters
        if (originValue) {
            filteredProducts = filteredProducts.filter(p => p.origin === originValue);
        }

        if (processValue) {
            filteredProducts = filteredProducts.filter(p => p.process === processValue);
        }

        if (flavorValue) {
            filteredProducts = filteredProducts.filter(p => p.flavorProfile.includes(flavorValue));
        }

        if (roastValue) {
            filteredProducts = filteredProducts.filter(p => p.roastLevel === roastValue);
        }

        // Apply sorting
        switch (sortValue) {
            case 'price-asc':
                filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'name-asc':
                filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'name-desc':
                filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
                break;
            default:
                // Default sorting (by ID)
                filteredProducts.sort((a, b) => a.id - b.id);
        }

        renderProducts(filteredProducts);
    }

    // Toggle filter panel on mobile
    if (filterButton && filterPanel) {
        filterButton.addEventListener('click', function() {
            filterPanel.classList.toggle('active');
        });
    }

    // Apply filters
    if (applyFiltersButton) {
        applyFiltersButton.addEventListener('click', function() {
            filterProducts();
            if (filterPanel) {
                filterPanel.classList.remove('active');
            }
        });
    }

    // Clear filters
    if (clearFiltersButton) {
        clearFiltersButton.addEventListener('click', function() {
            originFilter.value = '';
            processFilter.value = '';
            flavorFilter.value = '';
            roastFilter.value = '';
            sortSelect.value = 'default';
            filterProducts();
            if (filterPanel) {
                filterPanel.classList.remove('active');
            }
        });
    }

    // Sort products
    if (sortSelect) {
        sortSelect.addEventListener('change', filterProducts);
    }

    // Initialize
    initFilters();
    renderProducts(products);
});