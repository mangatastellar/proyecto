let carrito = JSON.parse(localStorage.getItem("carrito")) || [];


const imagenesProductos = {
    "galletitas 9deoro": "../imagenes_en_general/imagenes-almacen/9deoro.webp",
    "arroz": "../imagenes_en_general/imagenes-almacen/arroz.jpg",
    "azucar": "../imagenes_en_general/imagenes-almacen/azucar.jpg",
    "dulce de leche": "../imagenes_en_general/imagenes-almacen/dulcedeleche.webp",
    "fideos largos": "../imagenes_en_general/imagenes-almacen/fideolargo.webp",
    "mermelada de fresa": "../imagenes_en_general/imagenes-almacen/mermeladadefrutilla.webp",
    "oreo": "../imagenes_en_general/imagenes-almacen/oreo.webp",
    "lentejas": "../imagenes_en_general/imagenes-almacen/lentejas.jpg",
    "coca cola": "../imagenes_en_general/imagenes_de_ofertas/coca.jpeg",
    "pepsi": "../imagenes_en_general/imagenes_de_ofertas/pepsi.jpeg",
    "sprite": "../imagenes_en_general/imagenes_de_ofertas/sprite.jpeg",
    "acelga": "../imagenes_en_general/frutas_verduras/acelga.jpg",
    "anana": "../imagenes_en_general/frutas_verduras/Anana.jpg",
    "arandano": "../imagenes_en_general/frutas_verduras/arandano-rojo.jpg",
    "frutilla": "../imagenes_en_general/frutas_verduras/frutilla.jpg",
    "lechuga": "../imagenes_en_general/frutas_verduras/lechuga.jpg",
    "manzana": "../imagenes_en_general/frutas_verduras/manzana-deliciosa.jpg",
    "papa": "../imagenes_en_general/frutas_verduras/papa.jpeg",
    "zanahoria": "../imagenes_en_general/frutas_verduras/zanahoria.jpg",
    "camarones": "../imagenes_en_general/imagenes-congelados/camarones.jpg",
    "durazno": "../imagenes_en_general/imagenes-congelados/durazno.png",
    "leche": "../imagenes_en_general/imagenes-congelados/lecha.png",
    "paty": "../imagenes_en_general/imagenes-congelados/paty2.jpg",
    "paty express": "../imagenes_en_general/imagenes-congelados/paty.webp",
    "pulpo": "../imagenes_en_general/imagenes-congelados/pulpo.jpg",
    "queso crema": "../imagenes_en_general/imagenes-congelados/quesocrema.jpg",
    "jabon ariel": "../imagenes_en_general/imagenes-congelados/jabon ariel 3l.jpg",
    "jabon ariel para diluir": "../imagenes_en_general/imagenes-congelados/jabon concentrado para diluir ariel 500ml.jpg"

        
};

function formatoPrecio(precio) {
    return "$ " + Number(precio).toLocaleString("es-AR", {
        maximumFractionDigits: 0,
        minimumFractionDigits: 0
    });
}

// Agregar productos desde las páginas de categorías
function agregarAlCarrito(nombre, precio) {
    carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    const existente = carrito.find(function(producto) {
        return producto.nombre === nombre;
    });

    if (existente) {
        existente.cantidad = (Number(existente.cantidad) || 1) + 1;
    } else {
        carrito.push({
            nombre: nombre,
            precio: Number(precio),
            cantidad: 1
        });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));

    alert(nombre + " se agregó al carrito.");
}

// Dibujar los productos
function mostrarCarrito() {
    const lista = document.getElementById("listaCarrito");

    if (!lista) return;

    carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    lista.innerHTML = "";

    let total = 0;
    let unidades = 0;

    carrito.forEach(function(producto, indice) {
        const precio = Number(producto.precio) || 0;
        const cantidad = Math.max(1, Number(producto.cantidad) || 1);

        total += precio * cantidad;
        unidades += cantidad;

        const tarjeta = document.createElement("article");
        tarjeta.className = "producto";

        const imagen = document.createElement("img");
        imagen.src = imagenesProductos[producto.nombre.toLowerCase()]
            || "../imagenes_en_general/imagenes-almacen/9deoro.webp";
        imagen.alt = producto.nombre;

        imagen.onerror = function() {
            this.style.visibility = "hidden";
        };

        const info = document.createElement("div");
        info.className = "producto-info";

        const nombre = document.createElement("h3");
        nombre.className = "nombre-producto";
        nombre.textContent = producto.nombre;

        const precioHTML = document.createElement("div");
        precioHTML.className = "precio";
        precioHTML.textContent = formatoPrecio(precio * cantidad);

        const controles = document.createElement("div");
        controles.className = "controles";

        const controlCantidad = document.createElement("div");
        controlCantidad.className = "cantidad-control";

        const menos = document.createElement("button");
        menos.type = "button";
        menos.textContent = "−";
        menos.setAttribute("aria-label", "Restar cantidad");

        menos.addEventListener("click", function() {
            cambiarCantidad(indice, -1);
        });

        const numero = document.createElement("span");
        numero.textContent = cantidad;

        const mas = document.createElement("button");
        mas.type = "button";
        mas.textContent = "+";
        mas.setAttribute("aria-label", "Sumar cantidad");

        mas.addEventListener("click", function() {
            cambiarCantidad(indice, 1);
        });

        controlCantidad.append(menos, numero, mas);

        const eliminar = document.createElement("button");
        eliminar.type = "button";
        eliminar.className = "eliminar";
        eliminar.innerHTML = '<i class="fa-regular fa-trash-can"></i> Eliminar';

        eliminar.addEventListener("click", function() {
            eliminarProducto(indice);
        });

        controles.append(controlCantidad, eliminar);
        info.append(nombre, precioHTML, controles);
        tarjeta.append(imagen, info);
        lista.appendChild(tarjeta);
    });

    const totalHTML = document.getElementById("total");
    const cantidadHTML = document.getElementById("cantidadTotal");
    const resumenHTML = document.getElementById("resumenCantidad");
    const mensajeVacio = document.getElementById("mensajeVacio");
    const botonVaciar = document.getElementById("btnVaciar");

    if (totalHTML) totalHTML.textContent = formatoPrecio(total);
    if (cantidadHTML) cantidadHTML.textContent = unidades;

    if (resumenHTML) {
        resumenHTML.textContent =
            unidades + (unidades === 1 ? " producto" : " productos");
    }

    if (mensajeVacio) mensajeVacio.hidden = carrito.length !== 0;
    if (botonVaciar) botonVaciar.hidden = carrito.length === 0;
}

// Modificar la cantidad de un producto
function cambiarCantidad(indice, cambio) {
    if (!carrito[indice]) return;

    carrito[indice].cantidad =
        (Number(carrito[indice].cantidad) || 1) + cambio;

    if (carrito[indice].cantidad <= 0) {
        carrito.splice(indice, 1);
    }

    guardarYMostrar();
}

// Eliminar un producto
function eliminarProducto(indice) {
    carrito.splice(indice, 1);
    guardarYMostrar();
}

// Vaciar el carrito
function vaciarCarrito() {
    if (!confirm("¿Querés eliminar todos los productos del carrito?")) {
        return;
    }

    carrito = [];
    guardarYMostrar();
}

function guardarYMostrar() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
}

// Botones de la página
document.addEventListener("DOMContentLoaded", function() {
    mostrarCarrito();

    const botonVaciar = document.getElementById("btnVaciar");
    if (botonVaciar) {
        botonVaciar.addEventListener("click", vaciarCarrito);
    }

    const botonContinuar = document.getElementById("btnContinuar");
    if (botonContinuar) {
        botonContinuar.addEventListener("click", function() {
            if (carrito.length === 0) {
                alert("Agregá productos antes de continuar.");
                return;
            }

            alert("Tu carrito está listo. Próximamente podrás finalizar la compra.");
        });
    }
});