
// ==========================================
// 1. ARRAY DE LA ACTIVIDAD 02
// ==========================================

const productos = [
    { id: 1, nombre: "AMD Ryzen 5 5600", categoria: "Procesador", precio: 950, stock: 10 },
    { id: 2, nombre: "Intel Core i5 12400F", categoria: "Procesador", precio: 1100, stock: 5 },
    { id: 3, nombre: "NVIDIA RTX 4060", categoria: "Tarjeta gráfica", precio: 2800, stock: 3 },
    { id: 4, nombre: "Kingston Fury 16GB", categoria: "Memoria RAM", precio: 350, stock: 15 },
    { id: 5, nombre: "Samsung SSD 1TB", categoria: "Almacenamiento", precio: 650, stock: 8 },
    { id: 6, nombre: "MSI B550M", categoria: "Placa madre", precio: 850, stock: 0 },
    { id: 7, nombre: "Corsair 650W", categoria: "Fuente de poder", precio: 550, stock: 6 },
    { id: 8, nombre: "Cooler Master Q300L", categoria: "Gabinete", precio: 450, stock: 0 }
];

// ==========================================
// 2. OBTENER ELEMENTOS DEL DOM
// ==========================================

const listaProductos = document.getElementById("listaProductos");
const buscador = document.getElementById("buscador");
const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");
const resultados = document.getElementById("resultados");

const nombreInput = document.getElementById("nombre");
const categoriaInput = document.getElementById("categoria");
const precioInput = document.getElementById("precio");
const stockInput = document.getElementById("stock");

// ==========================================
// 3. GENERAR TARJETAS DINÁMICAMENTE
// ==========================================

const renderizarProductos = (lista) => {

    // Limpiar las tarjetas anteriores
    listaProductos.innerHTML = "";

    resultados.textContent = `${lista.length} productos encontrados`;

    // Verificar si existen resultados
    if (lista.length === 0) {

        const aviso = document.createElement("p");

        aviso.className = "sin-resultados";
        aviso.textContent = "No se encontraron productos.";

        listaProductos.appendChild(aviso);

        return;
    }

    // Transformar cada producto en una tarjeta
    const tarjetas = lista.map(producto => {

        const { nombre, categoria, precio, stock } = producto;

        const tarjeta = document.createElement("article");

        tarjeta.className = "tarjeta";

        tarjeta.innerHTML = `
            <span class="categoria"></span>

            <h3 class="nombre-producto"></h3>

            <p class="precio">
                Bs. ${precio.toFixed(2)}
            </p>

            <p class="stock ${stock > 0 ? "disponible" : "agotado"}">
                ${stock > 0
                    ? `${stock} unidades disponibles`
                    : "Producto agotado"}
            </p>
        `;

        tarjeta.querySelector(".categoria").textContent = categoria;

        tarjeta.querySelector(".nombre-producto").textContent = nombre;

        return tarjeta;
    });

    // Insertar las tarjetas en el DOM
    tarjetas.forEach(tarjeta => {
        listaProductos.appendChild(tarjeta);
    });
};

// ==========================================
// 4. ESTADÍSTICAS CON REDUCE
// ==========================================

const actualizarEstadisticas = () => {

    const totalProductos = productos.length;

    const totalStock = productos.reduce(
        (acumulador, producto) => acumulador + producto.stock,
        0
    );

    const valorInventario = productos.reduce(
        (acumulador, producto) =>
            acumulador + producto.precio * producto.stock,
        0
    );

    document.getElementById("totalProductos").textContent =
        totalProductos;

    document.getElementById("totalStock").textContent =
        totalStock;

    document.getElementById("valorInventario").textContent =
        `Bs. ${valorInventario.toFixed(2)}`;
};

// ==========================================
// 5. BUSCADOR EN TIEMPO REAL
// ==========================================

buscador.addEventListener("input", () => {

    const texto = buscador.value.toLowerCase().trim();

    const productosFiltrados = productos.filter(producto =>

        producto.nombre.toLowerCase().includes(texto) ||

        producto.categoria.toLowerCase().includes(texto)

    );

    renderizarProductos(productosFiltrados);
});

// ==========================================
// 6. MOSTRAR MENSAJES
// ==========================================

const mostrarMensaje = (texto, tipo) => {

    mensaje.textContent = texto;

    mensaje.className = tipo;
};

// ==========================================
// 7. FORMULARIO Y VALIDACIONES
// ==========================================

formulario.addEventListener("submit", (evento) => {

    // Evitar que la página se recargue
    evento.preventDefault();

    // Obtener los valores del formulario
    const nombre = nombreInput.value.trim();
    const categoria = categoriaInput.value.trim();
    const precio = precioInput.value.trim();
    const stock = stockInput.value.trim();

    // Validar campos vacíos
    if (
        nombre === "" ||
        categoria === "" ||
        precio === "" ||
        stock === ""
    ) {

        mostrarMensaje(
            "Todos los campos son obligatorios.",
            "error"
        );

        return;
    }

    // Validar valores numéricos
    if (
        !Number.isFinite(Number(precio)) ||
        Number(precio) <= 0 ||
        Number(stock) < 0 ||
        !Number.isInteger(Number(stock))
    ) {

        mostrarMensaje(
            "El precio debe ser positivo y el stock un entero no negativo.",
            "error"
        );

        return;
    }

    // Crear un nuevo objeto
    const nuevoProducto = {

        id: Math.max(...productos.map(p => p.id), 0) + 1,

        nombre,
        categoria,

        precio: Number(precio),

        stock: Number(stock)
    };

    // Agregar al array
    productos.push(nuevoProducto);

    // Limpiar el buscador
    buscador.value = "";

    // Actualizar la interfaz
    renderizarProductos(productos);

    actualizarEstadisticas();

    // Limpiar formulario
    formulario.reset();

    mostrarMensaje(
        "Producto registrado correctamente.",
        "exito"
    );
});

// ==========================================
// 8. INICIALIZACIÓN
// ==========================================

renderizarProductos(productos);

actualizarEstadisticas();
