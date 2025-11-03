function toggleMenu() {
    const menu = document.getElementById("myMenu");
    const overlay = document.getElementById("menuOverlay");
    const body = document.body;

    if (menu.classList.contains('show')) {
        menu.classList.remove('show');
        if (overlay) overlay.classList.remove('show');
        body.style.overflow = 'auto';
    } else {
        menu.classList.add('show');
        if (overlay) overlay.classList.add('show');
        body.style.overflow = 'hidden'; 
    }
}


window.onclick = function (event) {
    const menu = document.getElementById("myMenu");
    const button = document.querySelector('.hamburger-btn');
    const overlay = document.getElementById("menuOverlay");

    if (!event.target.matches('.hamburger-btn') && !event.target.closest('.hamburguer-menu') && !event.target.closest('.hamburger-menu')) {
        if (menu && menu.classList.contains('show')) {
            menu.classList.remove('show');
            button.innerHTML = '☰';
            if (overlay) overlay.classList.remove('show');
        }
    }
}


document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        const menu = document.getElementById("myMenu");
        const button = document.querySelector('.hamburger-btn');
        const overlay = document.getElementById("menuOverlay");

        if (menu && menu.classList.contains('show')) {
            menu.classList.remove('show');
            button.innerHTML = '☰';
            if (overlay) overlay.classList.remove('show');
        }
    }
});


// Funcionalidad para el carrito y métodos de pago
document.addEventListener('DOMContentLoaded', function() {
    const checkoutBtn = document.getElementById('checkout');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            // Obtener el método de pago seleccionado
            const selectedPayment = document.querySelector('input[name="payment"]:checked');
            
            if (!selectedPayment) {
                alert('Por favor selecciona un método de pago');
                return;
            }
            
            const paymentMethod = selectedPayment.value;
            const cartItems = getCartItems();
            
            if (cartItems.length === 0) {
                alert('Tu carrito está vacío');
                return;
            }
            
            // Calcular el total
            const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            
            // Mostrar confirmación
            alert(`Compra finalizada con éxito!\n\nMétodo de pago: ${getPaymentMethodName(paymentMethod)}\nTotal: $${total.toFixed(2)} USD`);
            
            // Limpiar el carrito después de la compra
            localStorage.removeItem('cart');
            updateCartDisplay();
        });
    }
    
    // Función para obtener el nombre del método de pago
    function getPaymentMethodName(method) {
        const methods = {
            'credit-card': 'Tarjeta de Crédito',
            'debit-card': 'Tarjeta de Débito',
            'paypal': 'PayPal',
            'mercado-pago': 'Mercado Pago'
        };
        return methods[method] || method;
    }
    
    // Función para obtener los items del carrito
    function getCartItems() {
        const cartData = localStorage.getItem('cart');
        return cartData ? JSON.parse(cartData) : [];
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const overlay = document.getElementById("menuOverlay");
    if (overlay) {
        overlay.addEventListener('click', function () {
            const menu = document.getElementById("myMenu");
            if (menu) {
                menu.classList.remove('show');
                overlay.classList.remove('show');
                document.body.style.overflow = 'auto';
            }
        });
    }
});



function searchGames() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    const searchTerm = searchInput.value.toLowerCase().trim();

    if (searchTerm === '') {
        return;
    }

    console.log('Buscando:', searchTerm);


    const items = document.querySelectorAll('.item');
    if (items.length > 0) {
        searchGamesInMainPage(searchTerm, items);
    }
}

function searchGamesInMainPage(searchTerm, items) {
    const searchResults = document.getElementById('searchResults');
    const searchResultsContainer = document.getElementById('searchResultsContainer');

    if (!searchResults || !searchResultsContainer) return;

    let foundGames = [];

    items.forEach(item => {
        const gameName = item.getAttribute('data-game').toLowerCase();
        const console = item.getAttribute('data-console').toLowerCase();
        const genre = item.getAttribute('data-genre').toLowerCase();
        const description = item.querySelector('p').textContent.toLowerCase();

        if (gameName.includes(searchTerm) ||
            console.includes(searchTerm) ||
            genre.includes(searchTerm) ||
            description.includes(searchTerm)) {
            item.classList.remove('hidden');
            foundGames.push({
                name: item.getAttribute('data-game'),
                console: item.getAttribute('data-console'),
                genre: item.getAttribute('data-genre'),
                element: item
            });
        } else {
            item.classList.add('hidden');
        }
    });

    if (foundGames.length > 0) {
        searchResultsContainer.innerHTML = `
            <p><strong>Se encontraron ${foundGames.length} juego${foundGames.length > 1 ? 's' : ''} para "${searchTerm}":</strong></p>
            <ul style="list-style: none; padding: 0;">
                ${foundGames.map(game => `
                    <li style="margin: 10px 0; padding: 10px; background: rgba(0,123,255,0.1); border-radius: 8px; border-left: 4px solid #007bff;">
                        <strong>${game.name}</strong> - ${game.console.toUpperCase()} (${game.genre})
                    </li>
                `).join('')}
            </ul>
        `;
        searchResults.classList.add('show');
    } else {
        searchResultsContainer.innerHTML = `
            <div class="no-results">
                <p>No se encontraron juegos para "${searchTerm}"</p>
                <p>Intenta buscar por:</p>
                <ul style="list-style: none; padding: 0; margin-top: 10px;">
                    <li>• Nombre del juego (ej: "doom", "fortnite")</li>
                    <li>• Consola (ej: "playstation", "pc")</li>
                    <li>• Género (ej: "shooter", "aventura", "horror")</li>
                </ul>
            </div>
        `;
        searchResults.classList.add('show');
    }
}

function clearSearch() {
    const searchInput = document.getElementById('searchInput');
    const items = document.querySelectorAll('.item');
    const searchResults = document.getElementById('searchResults');

    if (searchInput) searchInput.value = '';
    
    items.forEach(item => {
        item.classList.remove('hidden');
    });
    
    if (searchResults) searchResults.classList.remove('show');
    if (searchInput) searchInput.focus();
}


document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                searchGames();
            }
        });
    }
});


// Cargar juegos desde JSON en la página principal usando AJAX (XMLHttpRequest)
document.addEventListener('DOMContentLoaded', function () {
    const gamesContainer = document.getElementById('gamesContainer');
    if (!gamesContainer) return;

    function renderGames(games) {
        gamesContainer.innerHTML = '';
        games.forEach(game => {
            const item = document.createElement('div');
            item.className = 'item';
            item.setAttribute('data-game', game.name.toLowerCase());
            item.setAttribute('data-console', game.console.toLowerCase());
            item.setAttribute('data-genre', game.genre.toLowerCase());

            item.innerHTML = `
                <h3>${game.console.toUpperCase()}</h3>
                <img src="${game.image}" class="imagen-1" alt="${game.name.toLowerCase()}">
                <p>${game.description}</p>
                <div class="game-price-cart">
                    <p class="game-price">${game.price === 0 ? 'FREE' : `$${game.price.toFixed(2)} USD`}</p>
                    <button class="add-to-cart" onclick="addToCart('${game.name}', ${game.price}, '${game.image}')">
                        <i class="fas fa-shopping-cart"></i> Agregar al carrito
                    </button>
                </div>
                <a href="${game.detailLink}" class="btn">ver más</a>
            `;

            gamesContainer.appendChild(item);
        });
    }

    function loadGamesViaAjax() {
        // Usando Fetch API (más moderna y fácil de usar que XMLHttpRequest)
        fetch('data/games.json')
            .then(response => {
                // Verificar si la respuesta fue exitosa
                if (!response.ok) {
                    throw new Error(`Error de red: ${response.status} - ${response.statusText}`);
                }
                return response.json(); // Parsea automáticamente el JSON
            })
            .then(data => {
                // Renderiza los juegos con los datos obtenidos
                renderGames(data);
            })
            .catch(error => {
                // Manejo de errores mejorado
                console.error('Error cargando juegos:', error);
                gamesContainer.innerHTML = `
                    <div class="error-container">
                        <p><i class="fas fa-exclamation-triangle"></i> No se pudieron cargar los juegos</p>
                        <p class="error-details">Detalles: ${error.message}</p>
                        <button onclick="loadGamesViaAjax()" class="retry-btn">
                            <i class="fas fa-sync"></i> Reintentar
                        </button>
                    </div>
                `;
            });
    }

    // Mostrar estado de carga inicial con animación
    gamesContainer.innerHTML = `
        <div class="loading-container">
            <div class="loading-spinner"></div>
            <p>Cargando juegos...</p>
        </div>
    `;
    loadGamesViaAjax();
});


document.addEventListener('DOMContentLoaded', function() {
    const gameCards = document.querySelectorAll('.game-card');
    
    if (gameCards.length > 0) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        gameCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px)';
            card.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            observer.observe(card);
        });
    }
});



function createParticle() {
    if (document.querySelectorAll('.game-card').length === 0) return;

    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.top = '100vh';
    particle.style.opacity = '0.7';

    document.body.appendChild(particle);

    const animation = particle.animate([
        { transform: 'translateY(100vh) rotate(0deg)', opacity: 0.7 },
        { transform: 'translateY(-100vh) rotate(360deg)', opacity: 0 }
    ], {
        duration: Math.random() * 3000 + 2000,
        easing: 'linear'
    });

    animation.onfinish = () => particle.remove();
}

document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelectorAll('.game-card').length > 0) {
        setInterval(createParticle, 300);
    }
});



document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.game-image').forEach(img => {
        img.addEventListener('click', function () {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
});


function submitForm(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const nombre = formData.get('nombre');
    const apellido = formData.get('apellido');
    const email = formData.get('email');
    const asunto = formData.get('asunto');
    const mensaje = formData.get('mensaje');

    if (!nombre || !apellido || !email || !asunto || !mensaje) {
        alert('Por favor, completa todos los campos obligatorios.');
        return;
    }

    console.log('Datos del formulario:', {
        nombre: nombre,
        apellido: apellido,
        email: email,
        telefono: formData.get('telefono'),
        asunto: asunto,
        consola: formData.get('consola'),
        mensaje: mensaje
    });

    const successMessage = document.getElementById('successMessage');
    if (successMessage) {
        successMessage.style.display = 'block';
        event.target.reset();
        successMessage.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
        setTimeout(() => {
            successMessage.style.display = 'none';
        }, 5000);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const contactContainer = document.querySelector('.contact-container');
    if (contactContainer) {
        contactContainer.style.opacity = '0';
        contactContainer.style.transform = 'translateY(50px)';
        
        setTimeout(() => {
            contactContainer.style.transition = 'all 0.6s ease';
            contactContainer.style.opacity = '1';
            contactContainer.style.transform = 'translateY(0)';
        }, 100);
    }
});

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(nombre, precio, image) {
    // Ajustar la ruta relativa al carrito
    const adjustedImage = image.startsWith('imagenes/') ? '../' + image : image;

    const existingItem = cart.find(item => item.nombre === nombre);
    if (existingItem) {
        existingItem.cantidad++;
    } else {
        cart.push({ nombre, precio, cantidad: 1, image: adjustedImage });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(`"${nombre}" se agregó al carrito.`);
}

function updateCartCount() {
    const cartCountElement = document.getElementById('cart-count');
    const totalItems = cart.reduce((acc, item) => acc + item.cantidad, 0);
    if (cartCountElement) {
        cartCountElement.textContent = totalItems > 0 ? totalItems : '';
    }
}

// Actualizar el contador cuando se carga la página
document.addEventListener('DOMContentLoaded', updateCartCount);

document.addEventListener('DOMContentLoaded', () => {
    const cartContainer = document.getElementById('cartContainer');
    const clearCartBtn = document.getElementById('clearCart');
    if (!cartContainer || !clearCartBtn) return; // Solo ejecutar en la página de carrito

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    function renderCart() {
        cartContainer.innerHTML = '';

        if (cart.length === 0) {
            cartContainer.innerHTML = '<p>Tu carrito está vacío.</p>';
            return;
        }

        let total = 0;

        cart.forEach((item, index) => {
            const subtotal = item.precio * item.cantidad;
            total += subtotal;

            const itemDiv = document.createElement('div');
            itemDiv.classList.add('cart-item');
            itemDiv.innerHTML = `
                <img src="${item.image}" alt="${item.nombre}" class="cart-item-img">
                <div class="cart-item-info">
                    <h3>${item.nombre}</h3>
                    <p>Precio: $${item.precio.toFixed(2)} USD</p>
                    <div class="cart-quantity">
                        <button class="qty-btn" onclick="updateQuantity(${index}, -1)">−</button>
                        <span>${item.cantidad}</span>
                        <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
                    </div>
                    <p>Subtotal: <strong>$${subtotal.toFixed(2)} USD</strong></p>
                </div>
                <button class="remove-btn" onclick="removeItem(${index})"><i class="fas fa-trash"></i></button>
            `;
            cartContainer.appendChild(itemDiv);
        });

        const totalDiv = document.createElement('div');
        totalDiv.classList.add('cart-total');
        totalDiv.innerHTML = `<h2>Total: $${total.toFixed(2)} USD</h2>`;
        cartContainer.appendChild(totalDiv);
    }

    // Eliminar un juego
    window.removeItem = (index) => {
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
    };

    // Actualizar cantidad
    window.updateQuantity = (index, change) => {
        if (cart[index]) {
            cart[index].cantidad += change;
            if (cart[index].cantidad <= 0) cart.splice(index, 1);
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
        }
    };

    // Vaciar carrito
    clearCartBtn.addEventListener('click', () => {
        if (confirm('¿Seguro que querés vaciar el carrito?')) {
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
        }
    });

    renderCart();
});



