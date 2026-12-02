// CARRITO DE COMPRAS

let carrito = [];

function agregarCarrito(nombre, precio) {

    const existente = carrito.find(
        producto => producto.nombre === nombre
    );

    if (existente) {
        existente.cantidad++;
    } else {
        carrito.push({
            nombre: nombre,
            precio: precio,
            cantidad: 1
        });
    }

    mostrarCarrito();
}

function mostrarCarrito() {

    const lista = document.getElementById("lista-carrito");
    const totalElemento = document.getElementById("total");

    lista.innerHTML = "";

    let total = 0;

    if (carrito.length === 0) {
        lista.innerHTML = "<p>Tu carrito está vacío.</p>";
    }

    carrito.forEach((producto, indice) => {

        let subtotal = producto.precio * producto.cantidad;

        total += subtotal;

        lista.innerHTML += `
            <div class="item-carrito">

                <span>
                    ${producto.nombre}
                    x ${producto.cantidad}
                    - $${subtotal.toFixed(2)} MXN
                </span>

                <button onclick="eliminarProducto(${indice})">
                    Eliminar
                </button>

            </div>
        `;
    });

    totalElemento.textContent = total.toFixed(2);
}

// ELIMINAR PRODUCTOS

function eliminarProducto(indice) {

    carrito.splice(indice, 1);

    mostrarCarrito();
}

// FINALIZAR PEDIDO POR WHATSAPP

function comprarWhatsApp() {

    if (carrito.length === 0) {

        alert("Tu carrito está vacío.");

        return;
    }

    let mensaje = "Hola, quiero realizar un pedido en Joyería Luné:\n\n";

    let total = 0;

    carrito.forEach(producto => {

        let subtotal = producto.precio * producto.cantidad;

        mensaje +=
            producto.nombre +
            " x " +
            producto.cantidad +
            " = $" +
            subtotal +
            " MXN\n";

        total += subtotal;
    });

    mensaje += "\nTotal: $" + total.toFixed(2) + " MXN";

    // CAMBIA ESTE NÚMERO POR TU WHATSAPP

    const telefono = "522727082709";

    window.open(
        "https://wa.me/" + telefono +
        "?text=" + encodeURIComponent(mensaje),
        "_blank"
    );
}
