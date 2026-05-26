// Operación de Enlace: Asigna los escuchadores nativos y controla su remoción
const iniciarJuego = (mascota) => {
    const btnAlimentar = document.getElementById("btn-alimentar");
    const btnJugar = document.getElementById("btn-jugar");
    const btnDormir = document.getElementById("btn-dormir");
    const btnDuchar = document.getElementById("btn-duchar");
    const btnReprender = document.getElementById("btn-reprender");
    const btnAcariciar = document.getElementById("btn-acariciar");

    // Definimos las referencias de las funciones con nombre vinculadas a la instancia
    accionesMascota.alimentar = () => mascota.alimentar();
    accionesMascota.jugar = () => mascota.jugar();
    accionesMascota.dormir = () => mascota.dormir();
    accionesMascota.duchar = () => mascota.duchar();
    accionesMascota.reprender = () => mascota.reprender();
    accionesMascota.acariciar = () => mascota.acariciar();

    // Agregar los escuchadores de eventos nativos
    btnAlimentar.addEventListener("click", accionesMascota.alimentar);
    btnJugar.addEventListener("click", accionesMascota.jugar);
    btnDormir.addEventListener("click", accionesMascota.dormir);
    btnDuchar.addEventListener("click", accionesMascota.duchar);
    btnReprender.addEventListener("click", accionesMascota.reprender);
    btnAcariciar.addEventListener("click", accionesMascota.acariciar);

    // Operación de Tiempo: Reloj automático que gestiona el decaimiento cada 5 segundos
    setInterval(() => {
        mascota.bajarStatsAutomatico();

        // CONTROL DE REMOCIÓN DE EVENTOS: Si una propiedad llega a cero, se remueve el escuchador
        if (mascota.energia === 0) {
            btnAlimentar.removeEventListener("click", accionesMascota.alimentar);
            btnAlimentar.classList.add("opacity-40", "cursor-not-allowed");
        }
        if (mascota.felicidad === 0) {
            btnJugar.removeEventListener("click", accionesMascota.jugar);
            btnAcariciar.removeEventListener("click", accionesMascota.acariciar);
            btnJugar.classList.add("opacity-40", "cursor-not-allowed");
            btnAcariciar.classList.add("opacity-40", "cursor-not-allowed");
        }
        if (mascota.limpieza === 0) {
            btnDuchar.removeEventListener("click", accionesMascota.duchar);
            btnDuchar.classList.add("opacity-40", "cursor-not-allowed");
        }
        if (mascota.salud === 0) {
            // Remoción absoluta por Game Over
            btnAlimentar.removeEventListener("click", accionesMascota.alimentar);
            btnJugar.removeEventListener("click", accionesMascota.jugar);
            btnDormir.removeEventListener("click", accionesMascota.dormir);
            btnDuchar.removeEventListener("click", accionesMascota.duchar);
            btnReprender.removeEventListener("click", accionesMascota.reprender);
            btnAcariciar.removeEventListener("click", accionesMascota.acariciar);

            const todosLosBotones = [btnAlimentar, btnJugar, btnDormir, btnDuchar, btnReprender, btnAcariciar];
            todosLosBotones.forEach(btn => btn.classList.add("opacity-30", "cursor-not-allowed"));
            
        }
    }, 5000);
};

// Operación de Arranque General: Instancia el objeto real cuando el DOM está listo
document.addEventListener("DOMContentLoaded", () => {
    // Fabricamos la instancia real cruzando la Clase con los Datos del segundo script
    const tamagotchi = new Tamagotchi(SALUD_INICIAL, FELICIDAD_INICIAL, LIMPIEZA_INICIAL, ENERGIA_INICIAL);

    // Pintar la interfaz por primera vez con los datos cargados
    tamagotchi.actualizarPantalla();

    // Lanzar la operación de enlace
    iniciarJuego(tamagotchi);
});
