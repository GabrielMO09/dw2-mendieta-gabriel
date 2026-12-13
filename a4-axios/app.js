
// Dirección de la API REST
const API_URL = "https://jsonplaceholder.typicode.com/users";

// Referencias a los elementos del DOM
const contenedor = document.getElementById("usuarios");
const cargando = document.getElementById("cargando");
const error = document.getElementById("error");
const total = document.getElementById("total");
const estadoApi = document.getElementById("estado-api");
const botonActualizar = document.getElementById("actualizar");

// Función asíncrona para consumir la API
async function obtenerUsuarios() {

    // Mostrar estado de carga
    cargando.classList.remove("oculto");
    error.classList.add("oculto");

    contenedor.innerHTML = "";
    total.textContent = "0";

    botonActualizar.disabled = true;

    estadoApi.textContent = "Conectando...";
    estadoApi.className = "estado";

    try {

        // Petición GET mediante Axios
        const respuesta = await axios.get(API_URL, {
            timeout: 10000
        });

        // Obtener los datos de la respuesta
        const usuarios = respuesta.data;

        // Mostrar los usuarios
        renderizarUsuarios(usuarios);

        // Actualizar contador
        total.textContent = usuarios.length;

        // Actualizar estado de conexión
        estadoApi.textContent = "● API conectada";
        estadoApi.className = "estado conectado";

    } catch (err) {

        // Controlar errores de la petición
        console.error("Error al consumir la API:", err);

        error.textContent =
            "No se pudieron cargar los usuarios. " +
            "Verifica tu conexión e intenta nuevamente.";

        error.classList.remove("oculto");

        estadoApi.textContent = "● Error de conexión";
        estadoApi.className = "estado desconectado";

    } finally {

        // Ocultar el mensaje de carga
        cargando.classList.add("oculto");

        // Habilitar nuevamente el botón
        botonActualizar.disabled = false;
    }
}

// Función para renderizar los usuarios
function renderizarUsuarios(usuarios) {

    usuarios.forEach((usuario, index) => {

        // Obtener las iniciales del nombre
        const iniciales = usuario.name
            .split(" ")
            .slice(0, 2)
            .map(palabra => palabra[0])
            .join("");

        // Crear una tarjeta
        const tarjeta = document.createElement("article");

        tarjeta.className = "tarjeta";
        tarjeta.style.animationDelay = `${index * 60}ms`;

        tarjeta.innerHTML = `
            <div class="avatar"></div>

            <h3 class="nombre"></h3>

            <div class="dato">
                <span>Correo electrónico</span>
                <p class="email"></p>
            </div>

            <div class="dato">
                <span>Ciudad</span>
                <p class="ciudad"></p>
            </div>

            <div class="tarjeta-footer">
                Usuario registrado
            </div>
        `;

        tarjeta.querySelector(".avatar").textContent = iniciales;
        tarjeta.querySelector(".nombre").textContent = usuario.name;
        tarjeta.querySelector(".email").textContent = usuario.email;
        tarjeta.querySelector(".ciudad").textContent = usuario.address.city;

        // Agregar la tarjeta al contenedor
        contenedor.appendChild(tarjeta);
    });
}

// Evento para actualizar los datos
botonActualizar.addEventListener("click", obtenerUsuarios);

// Ejecutar al iniciar la página
obtenerUsuarios();
