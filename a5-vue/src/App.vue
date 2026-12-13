<script setup>
import { ref, computed } from 'vue';
import Tarjeta from './components/Tarjeta.vue';
import { productos } from './data/productos.js';

const busqueda = ref('');
const categoriaSeleccionada = ref('Todos');

const categorias = [
    'Todos',
    ...new Set(productos.map(p => p.categoria))
];

const productosFiltrados = computed(() => {

    const texto = busqueda.value
        .toLowerCase()
        .trim();

    return productos.filter(producto => {

        const coincideBusqueda =
            producto.nombre.toLowerCase().includes(texto) ||
            producto.categoria.toLowerCase().includes(texto) ||
            producto.descripcion.toLowerCase().includes(texto);

        const coincideCategoria =
            categoriaSeleccionada.value === 'Todos' ||
            producto.categoria === categoriaSeleccionada.value;

        return coincideBusqueda && coincideCategoria;
    });
});

const precioTotal = computed(() => {
    return productosFiltrados.value.reduce(
        (total, producto) => total + producto.precio,
        0
    );
});

function limpiarFiltros() {
    busqueda.value = '';
    categoriaSeleccionada.value = 'Todos';
}
</script>

<template>

    <header class="navbar">
        <div class="marca">
            HARDWARE<span>LAB</span>
        </div>

        <span class="etiqueta">
            Vue.js · Actividad 05
        </span>
    </header>

    <main class="contenedor">

        <section class="hero">

            <span class="subtitulo">
                CATÁLOGO TECNOLÓGICO
            </span>

            <h1>
                Construye tu
                <span>próximo PC.</span>
            </h1>

            <p>
                Explora nuestro catálogo de componentes
                y encuentra el hardware ideal.
            </p>

        </section>

        <section class="estadisticas">

            <div class="estadistica">
                <span>Total de productos</span>
                <strong>{{ productos.length }}</strong>
            </div>

            <div class="estadistica">
                <span>Resultados encontrados</span>
                <strong>
                    {{ productosFiltrados.length }}
                </strong>
            </div>

            <div class="estadistica">
                <span>Valor de los resultados</span>
                <strong>
                    ${{ precioTotal.toFixed(2) }}
                </strong>
            </div>

        </section>

        <section class="filtros">

            <input
                type="search"
                v-model="busqueda"
                placeholder="Buscar componentes..."
                aria-label="Buscar componentes"
            >

            <select
                v-model="categoriaSeleccionada"
                aria-label="Filtrar por categoría"
            >
                <option
                    v-for="categoria in categorias"
                    :key="categoria"
                    :value="categoria"
                >
                    {{ categoria }}
                </option>
            </select>

            <button @click="limpiarFiltros">
                Limpiar filtros
            </button>

        </section>

        <div class="resultados">
            Mostrando {{ productosFiltrados.length }}
            de {{ productos.length }} productos
        </div>

        <section
            v-if="productosFiltrados.length > 0"
            class="catalogo"
        >

            <Tarjeta
                v-for="producto in productosFiltrados"
                :key="producto.id"
                :nombre="producto.nombre"
                :categoria="producto.categoria"
                :descripcion="producto.descripcion"
                :precio="producto.precio"
                :icono="producto.icono"
            />

        </section>

        <section v-else class="sin-resultados">

            <span>🔍</span>

            <h2>No encontramos componentes</h2>

            <p>
                Intenta buscar otro nombre o categoría.
            </p>

            <button @click="limpiarFiltros">
                Ver todos los productos
            </button>

        </section>

    </main>

    <footer>
        HardwareLab © 2026 |
        Diseño Web II |
        Gabriel Mendieta
    </footer>

</template>