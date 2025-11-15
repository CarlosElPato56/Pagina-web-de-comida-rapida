// Variables principales
const carrito = document.querySelector('#lista-carrito tbody');
const vaciarCarritoBtn = document.querySelector('#vaciar-carrito');
const listaProductos = document.querySelector('#lista-1');
let articulosCarrito = [];

// Eventos
cargarEventos();
function cargarEventos() {
  listaProductos.addEventListener('click', agregarProducto);
  carrito.addEventListener('click', eliminarProducto);
  vaciarCarritoBtn.addEventListener('click', () => {
    articulosCarrito = [];
    limpiarHTML();
  });
}

// Agregar producto
function agregarProducto(e) {
  e.preventDefault();
  if (e.target.classList.contains('agregar-carrito')) {
    const productoSeleccionado = e.target.parentElement;
    leerDatosProducto(productoSeleccionado);
  }
}

// Leer datos del producto
function leerDatosProducto(producto) {
  const infoProducto = {
    imagen: producto.querySelector('img').getAttribute('src'),
    nombre: producto.querySelector('h3').textContent,
    precio: producto.querySelector('.precio').textContent,
    id: producto.querySelector('.agregar-carrito').getAttribute('data-id')
  };

  articulosCarrito.push(infoProducto);
  carritoHTML();
}

// Mostrar carrito en HTML
function carritoHTML() {
  limpiarHTML();

  articulosCarrito.forEach(producto => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><img src="${producto.imagen}" width="50"></td>
      <td>${producto.nombre}</td>
      <td>${producto.precio}</td>
      <td><a href="#" class="borrar" data-id="${producto.id}">X</a></td>
    `;
    carrito.appendChild(row);
  });
}

// Eliminar producto
function eliminarProducto(e) {
  if (e.target.classList.contains('borrar')) {
    const productoId = e.target.getAttribute('data-id');
    articulosCarrito = articulosCarrito.filter(item => item.id !== productoId);
    carritoHTML();
  }
}

// Limpiar HTML
function limpiarHTML() {
  while (carrito.firstChild) {
    carrito.removeChild(carrito.firstChild);
  }
}
