// 📜 Orbe Dropship Bridge
// Carga productos desde nuestro Soldado Tienda (Intermediario Seguro)

$(document).ready(function() {
    console.log("Iniciando conexión con Soldado Tienda...");

    // Solo ejecutamos si existe la sección de productos ('#tab-1' en index.html)
    if ($('#tab-1 .row').length > 0) {
        cargarCatalogoDropship();
    }
});

function cargarCatalogoDropship() {
    // Apuntamos al backend local en Python
    fetch('http://localhost:5000/obtener_catalogo')
        .then(response => response.json())
        .then(data => {
            if(data.status === "success") {
                console.log("Catálogo recibido!", data.data);
                renderizarProductos(data.data);
            }
        })
        .catch(error => {
            console.error("Fallo la comunicación con el Soldado Tienda:", error);
        });
}

function renderizarProductos(productos) {
    const contenedor = $('#tab-1 .row');
    contenedor.empty(); // Vaciamos los productos en duro

    productos.forEach(prod => {
        // Mantenemos 100% tu estética HTML original
        let badge = prod.tag ? `<div class="product-${prod.tag.toLowerCase()}">${prod.tag}</div>` : '';
        
        let template = `
            <div class="col-md-6 col-lg-4 col-xl-3">
                <div class="product-item rounded wow fadeInUp" data-wow-delay="0.1s">
                    <div class="product-item-inner border rounded">
                        <div class="product-item-inner-item">
                            <img src="${prod.image}" class="img-fluid w-100 rounded-top" alt="${prod.name}">
                            ${badge}
                            <div class="product-details">
                                <a href="#"><i class="fa fa-eye fa-1x"></i></a>
                            </div>
                        </div>
                        <div class="text-center rounded-bottom p-4">
                            <a href="#" class="d-block mb-2">SmartPhone</a>
                            <a href="#" class="d-block h4">${prod.name}</a>
                            <del class="me-2 fs-5">$${prod.original_price.toFixed(2)}</del>
                            <span class="text-primary fs-5">$${prod.price.toFixed(2)}</span>
                        </div>
                    </div>
                    <div class="product-item-add border border-top-0 rounded-bottom text-center p-4 pt-0">
                        <a href="javascript:void(0)" onclick="agregarAlCarrito('${prod.id}', '${prod.name.replace(/'/g, "\\'")}', '${prod.price}', '${prod.image}')" class="btn btn-primary border-secondary rounded-pill py-2 px-4 mb-4">
                            <i class="fas fa-shopping-cart me-2"></i> Add To Cart
                        </a>
                        <div class="d-flex justify-content-between align-items-center">
                            <div class="d-flex">
                                <i class="fas fa-star text-primary"></i>
                                <i class="fas fa-star text-primary"></i>
                                <i class="fas fa-star text-primary"></i>
                                <i class="fas fa-star text-primary"></i>
                                <i class="fas fa-star"></i>
                            </div>
                            <div class="d-flex">
                                <a href="#" class="text-primary d-flex align-items-center justify-content-center me-3"><span class="rounded-circle btn-sm-square border"><i class="fas fa-random"></i></span></a>
                                <a href="#" class="text-primary d-flex align-items-center justify-content-center me-0"><span class="rounded-circle btn-sm-square border"><i class="fas fa-heart"></i></span></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        contenedor.append(template);
    });
}
