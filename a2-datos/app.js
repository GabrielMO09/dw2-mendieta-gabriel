// 1. Array de objetos
const productos = [
    {
        id: 1,
        nombre: "AMD Ryzen 5 5600",
        categoria: "Procesador",
        precio: 950,
        stock: 10
    },
    {
        id: 2,
        nombre: "Intel Core i5 12400F",
        categoria: "Procesador",
        precio: 1100,
        stock: 5
    },
    {
        id: 3,
        nombre: "NVIDIA RTX 4060",
        categoria: "Tarjeta gráfica",
        precio: 2800,
        stock: 3
    },
    {
        id: 4,
        nombre: "Kingston Fury 16GB",
        categoria: "Memoria RAM",
        precio: 350,
        stock: 15
    },
    {
        id: 5,
        nombre: "Samsung SSD 1TB",
        categoria: "Almacenamiento",
        precio: 650,
        stock: 8
    },
    {
        id: 6,
        nombre: "MSI B550M",
        categoria: "Placa madre",
        precio: 850,
        stock: 0
    },
    {
        id: 7,
        nombre: "Corsair 650W",
        categoria: "Fuente de poder",
        precio: 550,
        stock: 6
    },
    {
        id: 8,
        nombre: "Cooler Master Q300L",
        categoria: "Gabinete",
        precio: 450,
        stock: 0
    }
];

// 2. Guardar datos en formato JSON
localStorage.setItem(
    "productos",
    JSON.stringify(productos)
);

// 3. Recuperar los datos almacenados
const datos = JSON.parse(
    localStorage.getItem("productos")
);

// 4. FILTER: productos disponibles
const disponibles = datos.filter(
    producto => producto.stock > 0
);

// 5. MAP: transformar los productos
const productosTransformados = datos.map(producto => ({
    nombre: producto.nombre,
    precio: `Bs. ${producto.precio}`,
    estado: producto.stock > 0
        ? "Disponible"
        : "Agotado"
}));

// 6. REDUCE: calcular el valor del inventario
const totalInventario = datos.reduce(
    (total, producto) =>
        total + producto.precio * producto.stock,
    0
);

// 7. Mostrar resultados en consola
console.log("Array original:", datos);
console.log("FILTER:", disponibles);
console.log("MAP:", productosTransformados);
console.log("REDUCE:", totalInventario);

// 8. Mostrar productos en HTML
function mostrarProductos(lista) {
    const tabla = document.getElementById("productos");

    tabla.innerHTML = lista.map(producto => `
        <tr>
            <td>${producto.id}</td>
            <td>${producto.nombre}</td>
            <td>${producto.categoria}</td>
            <td>Bs. ${producto.precio}</td>
            <td>${producto.stock}</td>
            <td>
                <span class="${producto.stock > 0
                    ? "disponible"
                    : "agotado"}">
                    ${producto.stock > 0
                        ? "Disponible"
                        : "Agotado"}
                </span>
            </td>
        </tr>
    `).join("");
}

// 9. Eventos de los botones
document.getElementById("btnTodos")
    .addEventListener("click", () => {
        mostrarProductos(datos);
    });

document.getElementById("btnDisponibles")
    .addEventListener("click", () => {
        mostrarProductos(disponibles);
    });

document.getElementById("btnAgotados")
    .addEventListener("click", () => {
        mostrarProductos(
            datos.filter(producto => producto.stock === 0)
        );
    });

// 10. Mostrar estadísticas
document.getElementById("totalProductos")
    .textContent = datos.length;

document.getElementById("totalDisponibles")
    .textContent = disponibles.length;

document.getElementById("totalInventario")
    .textContent = `Bs. ${totalInventario.toLocaleString("es-BO")}`;

mostrarProductos(datos);