document.addEventListener('DOMContentLoaded', function() {
    // Featured Products
    const featuredProducts = [
        {
            id: 1,
            name: "Gayo Honey Process",
            origin: "Aceh, Indonesia",
            price: "Rp 95.000",
            image: "assets/products/gayo-honey.jpg",
            tastingNotes: ["Mangga", "Madu", "Coklat Gelap"]
        },
        {
            id: 2,
            name: "Flores Bajawa Washed",
            origin: "Nusa Tenggara Timur",
            price: "Rp 105.000",
            image: "assets/products/flores-bajawa.jpg",
            tastingNotes: ["Jeruk", "Karamel", "Teh Hitam"]
        },
        {
            id: 3,
            name: "Kintamani Natural",
            origin: "Bali, Indonesia",
            price: "Rp 110.000",
            image: "assets/products/kintamani.jpg",
            tastingNotes: ["Berry", "Coklat Susu", "Vanila"]
        }
    ];

    const productGrid = document.querySelector('.product-grid');
    
    if (productGrid) {
        featuredProducts.forEach(product => {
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
                        <p class="product-tasting">${product.tastingNotes.join(" • ")}</p>
                        <p class="product-price">${product.price}</p>
                    </div>
                </a>
            `;
            
            productGrid.appendChild(productCard);
        });
    }

    // Interactive Map
    const coffeeOrigins = [
        { name: "Aceh Gayo", top: "25%", left: "15%", coffee: "Gayo Honey" },
        { name: "Flores Bajawa", top: "65%", left: "50%", coffee: "Flores Washed" },
        { name: "Bali Kintamani", top: "60%", left: "30%", coffee: "Kintamani Natural" },
        { name: "Toraja", top: "55%", left: "45%", coffee: "Toraja Sapan" },
        { name: "Java Preanger", top: "50%", left: "35%", coffee: "Java Preanger" }
    ];

    const mapContainer = document.querySelector('.map-container');
    
    if (mapContainer) {
        coffeeOrigins.forEach(origin => {
            const mapPoint = document.createElement('div');
            mapPoint.className = 'map-point';
            mapPoint.style.top = origin.top;
            mapPoint.style.left = origin.left;
            
            mapPoint.setAttribute('data-name', origin.name);
            mapPoint.setAttribute('data-coffee', origin.coffee);
            
            mapPoint.addEventListener('mouseenter', function() {
                const tooltip = document.createElement('div');
                tooltip.className = 'map-tooltip';
                tooltip.innerHTML = `<strong>${origin.name}</strong><br>${origin.coffee}`;
                tooltip.style.top = `calc(${origin.top} - 40px)`;
                tooltip.style.left = origin.left;
                
                mapContainer.appendChild(tooltip);
                
                this.tooltip = tooltip;
            });
            
            mapPoint.addEventListener('mouseleave', function() {
                if (this.tooltip) {
                    mapContainer.removeChild(this.tooltip);
                }
            });
            
            mapContainer.appendChild(mapPoint);
        });
    }

    // Testimonials Slider
    const testimonials = [
        {
            content: "Sejak berlangganan Nusantara Roastworks, saya bisa menjelajahi berbagai rasa kopi Indonesia tanpa harus keluar rumah. Kualitasnya konsisten dan cerita di balik setiap kopi membuat pengalaman ngopi lebih bermakna.",
            author: "Andi Wijaya",
            handle: "@andiwjy",
            image: "assets/testimonials/andi.jpg"
        },
        {
            content: "Saya memberikan kopi dari Nusantara Roastworks sebagai hadiah untuk kolega dari luar negeri. Mereka sangat terkesan dengan kemasan premium dan cerita petaninya. Sekarang mereka minta dikirimi setiap bulan!",
            author: "Rina Santoso",
            handle: "@rinasanto",
            image: "assets/testimonials/rina.jpg"
        },
        {
            content: "Sebagai barista, saya sangat menghargai transparansi dan kualitas kopi dari Nusantara Roastworks. QR code-nya membantu saya menjelaskan asal kopi kepada pelanggan dengan lebih baik.",
            author: "Budi Hartono",
            handle: "@budihartono",
            image: "assets/testimonials/budi.jpg"
        }
    ];

    const testimonialSlider = document.querySelector('.testimonial-slider');
    
    if (testimonialSlider) {
        testimonials.forEach(testimonial => {
            const testimonialElement = document.createElement('div');
            testimonialElement.className = 'testimonial';
            
            testimonialElement.innerHTML = `
                <div class="testimonial-content">
                    <p>"${testimonial.content}"</p>
                </div>
                <div class="testimonial-author">
                    <img src="${testimonial.image}" alt="${testimonial.author}">
                    <div>
                        <div class="author-name">${testimonial.author}</div>
                        <div class="author-handle">${testimonial.handle}</div>
                    </div>
                </div>
            `;
            
            testimonialSlider.appendChild(testimonialElement);
        });
        
        // Initialize slider (simplified version)
        let currentSlide = 0;
        const slides = document.querySelectorAll('.testimonial');
        
        function showSlide(n) {
            slides.forEach(slide => {
                slide.style.display = 'none';
            });
            
            slides[n].style.display = 'block';
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }
        
        // Show first slide
        showSlide(currentSlide);
        
        // Auto-rotate every 5 seconds
        setInterval(nextSlide, 5000);
    }

    // Mobile Navigation Toggle
    const mobileNavToggle = document.createElement('button');
    mobileNavToggle.className = 'mobile-nav-toggle';
    mobileNavToggle.innerHTML = '<span></span><span></span><span></span>';
    
    const header = document.querySelector('.main-header .container');
    if (header) {
        header.prepend(mobileNavToggle);
        
        const nav = document.querySelector('.main-nav');
        mobileNavToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
});