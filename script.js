//////////////////////////////
// LISTA DE PRODUCTOS
//////////////////////////////
let todosProductos = productos.map(p => ({ ...p })) // productos desde productos.js

//////////////////////////////
// CARRITO
//////////////////////////////
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
const carritoCont = document.getElementById("carrito");
const carritoTotal = document.getElementById("carrito-total");

function toggleCarrito() {
  document.getElementById("sidebar-carrito").classList.toggle("visible");
  document.getElementById("overlay").style.display = document.getElementById("sidebar-carrito").classList.contains("visible") ? "block" : "none";
  mostrarCarrito();
}

function agregarAlCarrito(id) {
  const prod = todosProductos.find(p => p.id === id);
  const item = carrito.find(c => c.id === id);
  if (item) {
    item.cantidad++;
  } else {
    carrito.push({ ...prod, cantidad: 1 });
  }
  guardarCarrito();
  mostrarCarrito();
}

function quitarDelCarrito(id) {
  carrito = carrito.filter(c => c.id !== id);
  guardarCarrito();
  mostrarCarrito();
}

function cambiarCantidad(id, cantidad) {
  const item = carrito.find(c => c.id === id);
  if (item) {
    item.cantidad = cantidad <= 0 ? 1 : cantidad;
    guardarCarrito();
    mostrarCarrito();
  }
}

function vaciarCarrito() {
  carrito = [];
  guardarCarrito();
  mostrarCarrito();
}

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function mostrarCarrito() {
  carritoCont.innerHTML = "";
  let total = 0;
  carrito.forEach(c => {
    const div = document.createElement("div");
    div.innerHTML = `
      <strong>${c.nombre}</strong>
      <div>$${c.precio} x 
        <input type="number" value="${c.cantidad}" style="width:40px;" onchange="cambiarCantidad(${c.id}, Number(this.value))">
        <button onclick="quitarDelCarrito(${c.id})">❌</button>
      </div>
    `;
    carritoCont.appendChild(div);
    total += c.precio * c.cantidad;
  });
  carritoTotal.textContent = `Total: $${total}`;
}

function enviarPedido() {
  if (!carrito.length) return alert("Tu carrito está vacío");
  let mensaje = "Hola, quiero comprar:\n";
  carrito.forEach(c => {
    mensaje += `${c.nombre} x${c.cantidad} - $${c.precio}\n`;
  });
  const url = `https://wa.me/573229132955?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}

//////////////////////////////
// FAVORITOS
//////////////////////////////
let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
const favCont = document.getElementById("favoritos-sidebar");

function toggleFavoritos() {
  document.getElementById("sidebar-favoritos").classList.toggle("visible");
  document.getElementById("overlay").style.display = document.getElementById("sidebar-favoritos").classList.contains("visible") ? "block" : "none";
  mostrarFavoritos();
}

function agregarAFavoritos(id) {
  const prod = todosProductos.find(p => p.id === id);
  if (!favoritos.some(f => f.id === id)) {
    favoritos.push(prod);
  }
  guardarFavoritos();
  mostrarFavoritos();
}

function quitarFavorito(id) {
  favoritos = favoritos.filter(f => f.id !== id);
  guardarFavoritos();
  mostrarFavoritos();
}

function vaciarFavoritos() {
  favoritos = [];
  guardarFavoritos();
  mostrarFavoritos();
}

function guardarFavoritos() {
  localStorage.setItem("favoritos", JSON.stringify(favoritos));
}

function mostrarFavoritos() {
  favCont.innerHTML = "";
  favoritos.forEach(f => {
    const div = document.createElement("div");
    div.innerHTML = `
      <strong>${f.nombre}</strong>
      <button onclick="quitarFavorito(${f.id})">❌</button>
    `;
    favCont.appendChild(div);
  });
}

//////////////////////////////
// OVERLAY
//////////////////////////////
function cerrarSidebars() {
  document.getElementById("sidebar-carrito").classList.remove("visible");
  document.getElementById("sidebar-favoritos").classList.remove("visible");
  document.getElementById("sidebar-categorias").classList.remove("visible");
  document.getElementById("overlay").style.display = "none";
}

//////////////////////////////
// CATEGORÍAS AUTOMÁTICAS
//////////////////////////////
function toggleCategorias() {
  document.getElementById("sidebar-categorias").classList.toggle("visible");
  document.getElementById("overlay").style.display = document.getElementById("sidebar-categorias").classList.contains("visible") ? "block" : "none";
}

function actualizarCategorias() {
  const categoriasCont = document.getElementById("categorias");
  categoriasCont.innerHTML = "";
  const categoriasSet = new Set(todosProductos.map(p => p.categoria).filter(c => c));
  categoriasSet.forEach(categoria => {
    const btn = document.createElement("button");
    btn.textContent = categoria;
    btn.className = "categoria-btn";
    btn.onclick = () => filtrarPorCategoria(categoria);
    categoriasCont.appendChild(btn);
  });
}

function filtrarPorCategoria(categoria) {
  const prodCont = document.getElementById("productos");
  prodCont.innerHTML = "";
  const filtrados = todosProductos.filter(p => p.categoria === categoria);
  filtrados.forEach(p => {
    const div = document.createElement("div");
    div.className = "producto";
    div.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}">
      <h3>${p.nombre}</h3>
      <div class="precio">$${p.precio}</div>
      <button onclick="agregarAlCarrito(${p.id})">Agregar al Carrito</button>
      <button onclick="agregarAFavoritos(${p.id})">Favoritos</button>
    `;
    prodCont.appendChild(div);
  });
}

//////////////////////////////
// BUSCADOR
//////////////////////////////
function buscar() {
  const query = document.getElementById("buscador").value.toLowerCase();
  const prodCont = document.getElementById("productos");
  prodCont.innerHTML = "";
  todosProductos.filter(p => p.nombre.toLowerCase().includes(query)).forEach(p => {
    const div = document.createElement("div");
    div.className = "producto";
    div.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}">
      <h3>${p.nombre}</h3>
      <div class="precio">$${p.precio}</div>
      <button onclick="agregarAlCarrito(${p.id})">Agregar al Carrito</button>
      <button onclick="agregarAFavoritos(${p.id})">Favoritos</button>
    `;
    prodCont.appendChild(div);
  });
}

//////////////////////////////
// INICIALIZACIÓN DE PÁGINA
//////////////////////////////
function mostrarTodosProductos() {
  const prodCont = document.getElementById("productos");
  prodCont.innerHTML = "";
  todosProductos.forEach(p => {
    const div = document.createElement("div");
    div.className = "producto";
    div.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}">
      <h3>${p.nombre}</h3>
      <div class="precio">$${p.precio}</div>
      <button onclick="agregarAlCarrito(${p.id})">Agregar al Carrito</button>
      <button onclick="agregarAFavoritos(${p.id})">Favoritos</button>
    `;
    prodCont.appendChild(div);
  });
  actualizarCategorias();
}

mostrarTodosProductos();
mostrarCarrito();
mostrarFavoritos();