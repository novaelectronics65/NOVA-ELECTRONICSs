// Traer productos originales y los guardados
let todosProductos = productos.map((p,index)=>{
  if(!p.id) p.id = 1000 + index
  return p
})
const productosAdmin = JSON.parse(localStorage.getItem("productosAdmin")) || []
todosProductos = todosProductos.map(p=>{
  const editado = productosAdmin.find(pa=>pa.id===p.id)
  return editado ? editado : p
})

// Mostrar productos en admin
mostrarAdminProductos()

function guardarDatos(){
  localStorage.setItem("productosAdmin", JSON.stringify(todosProductos))
}

// Mostrar productos en admin
function mostrarAdminProductos(){
  const cont = document.getElementById("admin-productos")
  cont.innerHTML = ""
  todosProductos.forEach(p=>{
    const div = document.createElement("div")
    div.style.marginBottom="10px"
    div.innerHTML = `<b>${p.nombre}</b> | $${p.precio} | ${p.categoria}
      <button onclick="editarProducto(${p.id})">✏️ Editar</button>
      <button onclick="eliminarProducto(${p.id})">❌ Eliminar</button>`
    cont.appendChild(div)
  })
}

// Agregar producto nuevo
function agregarProductoAdmin(){
  const nombre = document.getElementById("admin-nombre").value
  const categoria = document.getElementById("admin-categoria").value
  const precio = Number(document.getElementById("admin-precio").value)
  const imagen = document.getElementById("admin-imagen").value
  const datasheet = document.getElementById("admin-datasheet").value
  const destacado = document.getElementById("admin-destacado").checked

  if(!nombre || !categoria || !precio || !imagen){ alert("Completa todos los campos"); return }

  const nuevo = { id: Date.now(), nombre, categoria, precio, imagen, datasheet, destacado }
  todosProductos.push(nuevo)
  guardarDatos()
  mostrarAdminProductos()
}

// Editar producto
function editarProducto(id){
  const p = todosProductos.find(x=>x.id===id)
  if(!p) return
  const nuevoNombre = prompt("Nombre", p.nombre)
  const nuevaCategoria = prompt("Categoría", p.categoria)
  const nuevoPrecio = prompt("Precio", p.precio)
  const nuevaImagen = prompt("URL Imagen", p.imagen)
  const nuevoDatasheet = prompt("URL Datasheet", p.datasheet)
  const nuevoDestacado = confirm("¿Destacado?")
  p.nombre=nuevoNombre; p.categoria=nuevaCategoria; p.precio=Number(nuevoPrecio); p.imagen=nuevaImagen; p.datasheet=nuevoDatasheet; p.destacado=nuevoDestacado
  guardarDatos(); mostrarAdminProductos()
}

// Eliminar producto
function eliminarProducto(id){
  if(!confirm("¿Eliminar este producto?")) return
  todosProductos = todosProductos.filter(p=>p.id!==id)
  guardarDatos()
  mostrarAdminProductos()
}