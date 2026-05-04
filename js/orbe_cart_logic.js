// 🛒 Orbe Cart Logic (Memoria Asíncrona)
// Este script maneja la bóveda local del usuario (localStorage)

$(document).ready(function() {
    actualizarIconoCarrito();
    
    // Si estamos en la pagina cart.html, disparamos el render
    if(window.location.pathname.includes("cart.html")) {
        renderizarPaginaCarrito();
    }
});

function agregarAlCarrito(id, name, price, image) {
    let carrito = JSON.parse(localStorage.getItem('orbe_cart')) || [];
    
    // Buscar si ya existe
    let productoExistente = carrito.find(item => item.id === id);
    if (productoExistente) {
        productoExistente.cantidad += 1;
    } else {
        carrito.push({
            id: id,
            name: name,
            price: parseFloat(price),
            image: image,
            cantidad: 1
        });
    }
    
    localStorage.setItem('orbe_cart', JSON.stringify(carrito));
    actualizarIconoCarrito();
    
    // Crear un mini-toast visual elegante en lugar del molesto alert
    let toast = $('<div class="bg-success text-white px-4 py-2 rounded shadow position-fixed" style="top: 20px; right: 20px; z-index: 9999; display: none;">¡Producto Asegurado en la Bóveda!</div>');
    $('body').append(toast);
    toast.fadeIn(300).delay(1500).fadeOut(300, function() { $(this).remove(); });
}

function eliminarDelCarrito(id) {
    let carrito = JSON.parse(localStorage.getItem('orbe_cart')) || [];
    carrito = carrito.filter(item => item.id !== id);
    localStorage.setItem('orbe_cart', JSON.stringify(carrito));
    actualizarIconoCarrito();
    renderizarPaginaCarrito();
}

function actualizarIconoCarrito() {
    let carrito = JSON.parse(localStorage.getItem('orbe_cart')) || [];
    let sumTotal = 0;
    
    carrito.forEach(item => {
        sumTotal += (item.price * item.cantidad);
    });

    // En index y cart el selector es el span al lado del fa-shopping-cart
    // Encontramos el icono .fa-shopping-cart, subimos al padre y ubicamos el ms-2
    $('.fa-shopping-cart').parent().next('.text-dark.ms-2').text(`$${sumTotal.toFixed(2)}`);
}

function renderizarPaginaCarrito() {
    let carrito = JSON.parse(localStorage.getItem('orbe_cart')) || [];
    const tbody = $('.table tbody');
    tbody.empty();
    
    let subtotal = 0;

    if(carrito.length === 0) {
        tbody.append(`<tr><td colspan="6" class="text-center py-5"><h4>La Bóveda está Vacía</h4></td></tr>`);
    } else {
        carrito.forEach(item => {
            let itemTotal = item.price * item.cantidad;
            subtotal += itemTotal;
            
            let html = `
                <tr>
                    <th scope="row">
                        <div class="d-flex align-items-center mt-2">
                            <img src="${item.image}" class="img-fluid rounded-circle" style="width: 90px; height: 90px;" alt="">
                        </div>
                    </th>
                    <td>
                        <p class="mb-0 py-4">${item.name}</p>
                    </td>
                    <td>
                        <p class="mb-0 py-4">$${item.price.toFixed(2)}</p>
                    </td>
                    <td>
                        <div class="input-group quantity py-4" style="width: 100px;">
                            <input type="text" class="form-control form-control-sm text-center border-0" value="${item.cantidad}" readonly>
                        </div>
                    </td>
                    <td>
                        <p class="mb-0 py-4">$${itemTotal.toFixed(2)}</p>
                    </td>
                    <td class="py-4">
                        <button onclick="eliminarDelCarrito('${item.id}')" class="btn btn-md rounded-circle bg-light border">
                            <i class="fa fa-times text-danger"></i>
                        </button>
                    </td>
                </tr>
            `;
            tbody.append(html);
        });
    }
    
    // Actualizar Subtotal visual en Summary
    $('.bg-light .d-flex.justify-content-between.mb-4 p').text(`$${subtotal.toFixed(2)}`);
    
    // Actualizar Total visual (+ $3 shipping fijo de momento)
    let total = subtotal > 0 ? subtotal + 3.0 : 0;
    $('.py-4.mb-4.border-top.border-bottom p').text(`$${total.toFixed(2)}`);
}
