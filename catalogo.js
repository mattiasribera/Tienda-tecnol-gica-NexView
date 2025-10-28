// ================== MODO OSCURO ==================
const modoBtns = document.querySelectorAll('#modo, #modo-movil');
const body = document.body;

// Cargar estado guardado
if (localStorage.getItem('modoOscuro') === 'true') {
  body.classList.add('oscuro');
  modoBtns.forEach(btn => btn.textContent = '☀️');
} else {
  modoBtns.forEach(btn => btn.textContent = '🌙');
}

// Evento para ambos botones
modoBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    body.classList.toggle('oscuro');
    const oscuroActivo = body.classList.contains('oscuro');
    localStorage.setItem('modoOscuro', oscuroActivo);
    modoBtns.forEach(boton => boton.textContent = oscuroActivo ? '☀️' : '🌙');
  });
});

// ================== MENÚ HAMBURGUESA ==================
const btnMenu = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

btnMenu.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// ================== DROPDOWN CATALOGO MOVIL ==================
const catalogoToggle = document.getElementById('catalogo-toggle');
const catalogoLinks = document.getElementById('catalogo-links');

catalogoToggle.addEventListener('click', () => {
  catalogoLinks.classList.toggle('show');
  catalogoToggle.classList.toggle('active');
});

// ================== PRODUCTOS ==================
const productos = [
  // 💻 Laptops
  { id: 1, nombre: "Laptop NexBook Air 13", precio: 3200, categoria: "Laptops", modelo: "modelos/computadoras/Laptop MacBook Pro.glb" },
  { id: 2, nombre: "Laptop Vision X15", precio: 2500, categoria: "Laptops", modelo: "modelos/computadoras/Laptop.glb" },
  { id: 3, nombre: "Laptop CoreLite 14", precio: 3105, categoria: "Laptops", modelo: "modelos/computadoras/Laptop1.glb" },
  { id: 4, nombre: "Laptop Gamer Titan 17", precio: 1250, categoria: "Laptops", modelo: "modelos/computadoras/Laptop2.glb" },
  { id: 5, nombre: "Laptop ProEdge Studio", precio: 1350, categoria: "Laptops", modelo: "modelos/computadoras/Laptop3.glb" },

  // 🖥️ PC-Desktop
  { id: 6, nombre: "PC NexCore Office", precio: 4500, categoria: "PC-Desktop", modelo: "modelos/computadoras/Computer.glb" },
  { id: 7, nombre: "PC Titanium Desk", precio: 5600, categoria: "PC-Desktop", modelo: "modelos/computadoras/Desktop computer.glb" },
  { id: 8, nombre: "PC PowerCube X", precio: 5550, categoria: "PC-Desktop", modelo: "modelos/computadoras/PC.glb" },
  { id: 9, nombre: "PC Gamer Orion Z", precio: 4450, categoria: "PC-Desktop", modelo: "modelos/computadoras/Gaming Computer.glb" },

  // 🖱️ Monitores
  { id: 10, nombre: "Monitor VisionCurve 27\"", precio: 2390, categoria: "Monitores", modelo: "modelos/monitores/Monitor.glb" },
  { id: 11, nombre: "Monitor NexView 24\"", precio: 2290, categoria: "Monitores", modelo: "modelos/monitores/Monitor1.glb" },
  { id: 12, nombre: "Monitor UltraWide X34", precio: 1560, categoria: "Monitores", modelo: "modelos/monitores/Monitor2.glb" },
  { id: 13, nombre: "Monitor CrystalEdge 32\"", precio: 1430, categoria: "Monitores", modelo: "modelos/monitores/Monitor3.glb" },
  { id: 14, nombre: "Monitor Gamer Fury 27\"", precio: 1480, categoria: "Monitores", modelo: "modelos/monitores/Monitor4.glb" },
  { id: 15, nombre: "Monitor ProDesign Studio", precio: 2620, categoria: "Monitores", modelo: "modelos/monitores/Monitor5.glb" },

  // ⌨️ Teclados
  { id: 16, nombre: "Teclado NexType K1", precio: 700, categoria: "Teclados", modelo: "modelos/teclados_mouse/Computer keyboard.glb" },
  { id: 17, nombre: "Teclado Compacto AirKey", precio: 550, categoria: "Teclados", modelo: "modelos/teclados_mouse/Keyboard.glb" },
  { id: 18, nombre: "Teclado RGB Spectrum", precio: 690, categoria: "Teclados", modelo: "modelos/teclados_mouse/Keyboard1.glb" },
  { id: 19, nombre: "Teclado Mecánico Nitro", precio: 420, categoria: "Teclados", modelo: "modelos/teclados_mouse/Keyboard2.glb" },

  // 🖱️ Mouses
  { id: 20, nombre: "Mouse Óptico Precision", precio: 105, categoria: "Mouses", modelo: "modelos/teclados_mouse/Computer Mouse.glb" },
  { id: 21, nombre: "Mouse Gamer Fury", precio: 255, categoria: "Mouses", modelo: "modelos/teclados_mouse/Computer Mouse1.glb" },

  // 🖨️ Impresoras
  { id: 22, nombre: "Impresora OfficeJet X2", precio: 4240, categoria: "Impresoras", modelo: "modelos/impresoras/Office Printer Copier.glb" },
  { id: 23, nombre: "Impresora LaserJet 400", precio: 710, categoria: "Impresoras", modelo: "modelos/impresoras/Printer.glb" },
  { id: 24, nombre: "Impresora CompactPrint 3", precio: 680, categoria: "Impresoras", modelo: "modelos/impresoras/Printer1.glb" },
  { id: 25, nombre: "Impresora PhotoMax Studio", precio: 470, categoria: "Impresoras", modelo: "modelos/impresoras/Printer2.glb" },
  { id: 26, nombre: "Impresora Multifuncional X", precio: 720, categoria: "Impresoras", modelo: "modelos/impresoras/Printer3.glb" },

  // 📱 Teléfonos
  { id: 27, nombre: "Teléfono NexPhone 10", precio: 3580, categoria: "Teléfonos", modelo: "modelos/telefonia/NotchPhone.glb" },
  { id: 28, nombre: "Teléfono Core Z5", precio: 1620, categoria: "Teléfonos", modelo: "modelos/telefonia/Phone.glb" },
  { id: 29, nombre: "Teléfono Vision Lite", precio: 1150, categoria: "Teléfonos", modelo: "modelos/telefonia/Phone1.glb" },

  // 🎧 Auriculares
  { id: 30, nombre: "Auriculares SonicBass 500", precio: 590, categoria: "Auriculares", modelo: "modelos/auriculares_audio/Headphones.glb" },
  { id: 31, nombre: "Auriculares ProTune X", precio: 630, categoria: "Auriculares", modelo: "modelos/auriculares_audio/Headphones1.glb" },
  { id: 32, nombre: "Auriculares NexPods Air", precio: 410, categoria: "Auriculares", modelo: "modelos/auriculares_audio/Headphones2.glb" },
  { id: 33, nombre: "Auriculares StudioLink", precio: 770, categoria: "Auriculares", modelo: "modelos/auriculares_audio/Headphones3.glb" },
  { id: 34, nombre: "Headset Gamer Titan", precio: 210, categoria: "Auriculares", modelo: "modelos/auriculares_audio/Headset.glb" },

  // 🎙️ Micrófonos
  { id: 35, nombre: "Micrófono NexVoice Pro", precio: 210, categoria: "Micrófonos", modelo: "modelos/auriculares_audio/micro.glb" },
  { id: 36, nombre: "Micrófono StreamLine", precio: 430, categoria: "Micrófonos", modelo: "modelos/auriculares_audio/Microphone.glb" },
  { id: 37, nombre: "Micrófono StudioCast", precio: 520, categoria: "Micrófonos", modelo: "modelos/auriculares_audio/Microphone1.glb" },

  // 🥽 Gafas VR
  { id: 38, nombre: "Gafas VR Horizon X", precio: 1760, categoria: "Gafas VR", modelo: "modelos/realidad_virtual/HTC Vive Headset.glb" },
  { id: 39, nombre: "Gafas VR Immersive 2", precio: 1110, categoria: "Gafas VR", modelo: "modelos/realidad_virtual/VR Headset.glb" },

  // 💾 Almacenamiento
  { id: 40, nombre: "Pendrive UltraSpeed 64GB", precio: 35, categoria: "Almacenamiento", modelo: "modelos/almacenamiento/Thumb drive.glb" },
  { id: 41, nombre: "Pendrive TitanDrive 128GB", precio: 60, categoria: "Almacenamiento", modelo: "modelos/almacenamiento/thumbs.glb" },

  // 📸 WebCam
  { id: 42, nombre: "WebCam Vision 1080p", precio: 695, categoria: "WebCam", modelo: "modelos/webcam/Webcam.glb" },

  // 🔊 Parlantes
  { id: 43, nombre: "Parlantes BassBoom 2.0", precio: 1190, categoria: "Parlantes", modelo: "modelos/auriculares_audio/Bass Speakers.glb" },
  { id: 44, nombre: "Parlantes NexSound X", precio: 820, categoria: "Parlantes", modelo: "modelos/auriculares_audio/Speaker.glb" },
  { id: 45, nombre: "Parlantes Crystal 3D", precio: 650, categoria: "Parlantes", modelo: "modelos/auriculares_audio/Speaker1.glb" },
  { id: 46, nombre: "Parlantes WaveAudio", precio: 930, categoria: "Parlantes", modelo: "modelos/auriculares_audio/Speaker2.glb" },
  { id: 47, nombre: "Parlantes StudioMax", precio: 970, categoria: "Parlantes", modelo: "modelos/auriculares_audio/Wall desk speakers.glb" },

  // 🎮 Consolas
  { id: 48, nombre: "Simulador Racer Pro", precio: 2200, categoria: "Consolas", modelo: "modelos/videojuegos/cockpit.glb" },
  { id: 49, nombre: "Consola RetroMax 2000", precio: 1480, categoria: "Consolas", modelo: "modelos/videojuegos/Electronic Game.glb" },
  { id: 50, nombre: "Consola PocketBoy", precio: 230, categoria: "Consolas", modelo: "modelos/videojuegos/Gameboy.glb" },
  { id: 51, nombre: "Consola HandX 2", precio: 450, categoria: "Consolas", modelo: "modelos/videojuegos/Handheld game console.glb" },
  { id: 52, nombre: "Consola LiteGame 3", precio: 370, categoria: "Consolas", modelo: "modelos/videojuegos/Handheld videogame console.glb" },
  { id: 53, nombre: "Arcade NexPlay", precio: 1650, categoria: "Consolas", modelo: "modelos/videojuegos/INCUB'ARCADE V3.0.glb" },
  { id: 54, nombre: "Consola Switch Pro", precio: 2250, categoria: "Consolas", modelo: "modelos/videojuegos/Nintendo Switch.glb" },
  { id: 55, nombre: "Consola NexSwitch Mini", precio: 1880, categoria: "Consolas", modelo: "modelos/videojuegos/Switch.glb" },
  { id: 56, nombre: "Consola Portátil EvoPlay", precio: 420, categoria: "Consolas", modelo: "modelos/videojuegos/Portable game device.glb" },

  // 🎮 Mandos
  { id: 57, nombre: "Mando ProGamer Black", precio: 190, categoria: "Mandos", modelo: "modelos/videojuegos/Black Game Pad Controller.glb" },
  { id: 58, nombre: "Mando CubeControl", precio: 285, categoria: "Mandos", modelo: "modelos/videojuegos/Game Cube Controller.glb" },
  { id: 59, nombre: "Joystick RetroFly", precio: 320, categoria: "Mandos", modelo: "modelos/videojuegos/Joystick.glb" },
  { id: 60, nombre: "Control NexForce", precio: 410, categoria: "Mandos", modelo: "modelos/videojuegos/Low Poly Controller.glb" }
  ];

// ====== AGRUPAR POR CATEGORÍA ======
const categorias = {};
productos.forEach(p => {
  if (!categorias[p.categoria]) categorias[p.categoria] = [];
  categorias[p.categoria].push(p);
});

// ====== GENERAR CATALOGO ======
const catalogo = document.getElementById("catalogo-productos");

for (const categoria in categorias) {
  const seccion = document.createElement("section");
  seccion.innerHTML = `
    <h2 id="${categoria.replace(/\s+/g, '-')}">${categoria}</h2>
    <div class="grid">
      ${categorias[categoria].map(p => `
        <div class="producto">
          <model-viewer src="${p.modelo}" camera-controls auto-rotate ar style="width:100%; height:200px;"></model-viewer>
          <h3>${p.nombre}</h3>
          <p>Bs ${p.precio}</p>
          <button class="btn-agregar" data-nombre="${p.nombre}" data-precio="${p.precio}">Agregar al carrito</button>
        </div>
      `).join('')}
    </div>
  `;
  catalogo.appendChild(seccion);
}

// ====== CARRITO ======
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const contenedorCarrito = document.getElementById("carrito-items");
const contenedorTotal = document.getElementById("carrito-total");
const carritoFlotante = document.getElementById("carrito-flotante");
const abrirCarritoBtn = document.getElementById("abrir-carrito");
const cerrarCarritoBtn = document.getElementById("cerrar-carrito");

function mostrarCarrito() {
  contenedorCarrito.innerHTML = "";
  if(carrito.length === 0){
    contenedorCarrito.innerHTML = "<p>Tu carrito está vacío</p>";
    contenedorTotal.innerHTML = "";
    return;
  }

  carrito.forEach((p,i) => {
    const item = document.createElement("div");
    item.classList.add("item-carrito");
    item.innerHTML = `
      <span>${p.nombre} x${p.cantidad}</span>
      <span>Bs ${p.precio * p.cantidad}</span>
      <button class="btn-eliminar" data-index="${i}">Eliminar</button>
    `;
    contenedorCarrito.appendChild(item);
  });

  const total = carrito.reduce((acc, p) => acc + p.precio*p.cantidad, 0);
  contenedorTotal.innerHTML = `Total: Bs ${total}`;
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Eventos botones agregar
document.addEventListener("click", e => {
  if(e.target.classList.contains("btn-agregar")){
    const nombre = e.target.dataset.nombre;
    const precio = parseFloat(e.target.dataset.precio);

    const productoExistente = carrito.find(p => p.nombre === nombre);
    if(productoExistente) productoExistente.cantidad++;
    else carrito.push({nombre, precio, cantidad:1});

    mostrarCarrito();
    carritoFlotante.classList.add("abierto");
  }
});

// Evento eliminar producto
contenedorCarrito.addEventListener("click", e => {
  if(e.target.classList.contains("btn-eliminar")){
    const index = e.target.dataset.index;
    carrito.splice(index,1);
    mostrarCarrito();
  }
});

// Abrir/cerrar carrito
abrirCarritoBtn.addEventListener("click", ()=> carritoFlotante.classList.add("abierto"));
cerrarCarritoBtn.addEventListener("click", ()=> carritoFlotante.classList.remove("abierto"));

// Inicializar
mostrarCarrito();
