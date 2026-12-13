<script setup>
defineProps({
    nombre: {
        type: String,
        required: true
    },
    categoria: {
        type: String,
        required: true
    },
    descripcion: {
        type: String,
        required: true
    },
    precio: {
        type: Number,
        required: true
    },
    icono: {
        type: String,
        required: true
    }
});
</script>

<template>
    <article class="tarjeta">

        <div class="tarjeta-imagen">
            <span>{{ icono }}</span>
        </div>

        <div class="tarjeta-contenido">

            <span class="categoria">
                {{ categoria }}
            </span>

            <h2>{{ nombre }}</h2>

            <p>{{ descripcion }}</p>

            <div class="tarjeta-footer">
                <strong>
                    ${{ precio.toFixed(2) }}
                </strong>

                <span class="disponible">
                    Disponible
                </span>
            </div>

        </div>

    </article>
</template>

<style scoped>
.tarjeta {
    background: #172033;
    border: 1px solid #26344b;
    border-radius: 18px;
    overflow: hidden;
    transition: transform 0.3s,
                border-color 0.3s,
                box-shadow 0.3s;
}

.tarjeta:hover {
    transform: translateY(-7px);
    border-color: #38bdf8;
    box-shadow: 0 12px 30px #0005;
}

.tarjeta-imagen {
    height: 155px;
    margin: 12px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    background: radial-gradient(
        circle,
        #243b55,
        #0f172a
    );
}

.tarjeta-imagen span {
    font-size: 65px;
    transition: transform 0.3s;
}

.tarjeta:hover .tarjeta-imagen span {
    transform: scale(1.15);
}

.tarjeta-contenido {
    padding: 8px 20px 22px;
}

.categoria {
    color: #38bdf8;
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
}

h2 {
    font-size: 18px;
    margin: 12px 0 8px;
}

p {
    color: #94a3b8;
    font-size: 14px;
}

.tarjeta-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 24px;
    gap: 10px;
}

strong {
    font-size: 23px;
}

.disponible {
    color: #4ade80;
    background: #4ade8012;
    padding: 6px 9px;
    border-radius: 6px;
    font-size: 11px;
}
</style>