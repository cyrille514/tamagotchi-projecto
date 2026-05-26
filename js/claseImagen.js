// Molde maestro para la estructura y comportamiento del Tamagotchi 
class Tamagotchi {
    constructor(salud, felicidad, limpieza, energia) {
        // Propiedades de la mascota virtual sincronizadas estrictamente con tus 4 datos
        this.salud = salud;
        this.felicidad = felicidad;
        this.limpieza = limpieza;
        this.energia = energia;
        
        this.MAX_STAT = 10;

        // Mapear elementos del DOM de forma interna
        this.imgNodo = document.getElementById('imagen-patoso');
        this.saludTxt = document.getElementById("info-salud");
        this.felicidadTxt = document.getElementById("info-felicidad");
        this.limpiezaTxt = document.getElementById("info-limpieza");
        this.energiaTxt = document.getElementById("info-energia");

        this.barraSalud = document.getElementById("barra-salud");
        this.barraFelicidad = document.getElementById("barra-felicidad");
        this.barraLimpieza = document.getElementById("barra-limpieza");
        this.barraEnergia = document.getElementById("barra-energia");
    }

    // OPERACIÓN FLUIDA RESPONSIVA: Multiplica por 10 para usar porcentajes (%) en móviles
    actualizarPantalla = () => {
        if (this.saludTxt) this.saludTxt.textContent = this.salud;
        if (this.felicidadTxt) this.felicidadTxt.textContent = this.felicidad;
        if (this.limpiezaTxt) this.limpiezaTxt.textContent = this.limpieza;
        if (this.energiaTxt) this.energiaTxt.textContent = this.energia;

        if (this.barraSalud) this.barraSalud.style.width = `${this.salud * 10}%`;
        if (this.barraFelicidad) this.barraFelicidad.style.width = `${this.felicidad * 10}%`;
        if (this.barraLimpieza) this.barraLimpieza.style.width = `${this.limpieza * 10}%`;
        if (this.barraEnergia) this.barraEnergia.style.width = `${this.energia * 10}%`;
    };

    // Función flecha matemática para limitar valores entre 0 y 10
    ajustarStat = (propiedad, valor) => {
        this[propiedad] = Math.max(0, Math.min(this.MAX_STAT, this[propiedad] + valor));
    };

    // Acciones asociadas a los botones
    alimentar = () => {
        if (this.imgNodo) this.imgNodo.src = './imagenes/alimentar.jpg';
        this.ajustarStat('energia', 3);
        this.ajustarStat('felicidad', 2);
        this.ajustarStat('limpieza', -1);
        this.actualizarPantalla();
    };

    jugar = () => {
        if (this.imgNodo) this.imgNodo.src = './imagenes/jugar.png';
        this.ajustarStat('felicidad', 2);
        this.ajustarStat('energia', -2);
        this.ajustarStat('limpieza', -2);
        this.actualizarPantalla();
    };

    dormir = () => {
        if (this.imgNodo) this.imgNodo.src = './imagenes/dormir.jpg';
        this.ajustarStat('energia', 5);
        this.ajustarStat('salud', 2);
        this.actualizarPantalla();
    };

    duchar = () => {
        if (this.imgNodo) this.imgNodo.src = './imagenes/duchar.jpg';
        this.ajustarStat('salud', 3);
        this.limpieza = 10;
        this.actualizarPantalla();
    };

    reprender = () => {
        if (this.imgNodo) this.imgNodo.src = './imagenes/reprender.jpg';
        this.ajustarStat('felicidad', -3);
        this.actualizarPantalla();
    };

    acariciar = () => {
        if (this.imgNodo) this.imgNodo.src = './imagenes/acariciar.jpg';
        this.ajustarStat('felicidad', 4);
        this.actualizarPantalla();
    };

    bajarStatsAutomatico = () => {
        this.ajustarStat('salud', -1);
        this.ajustarStat('felicidad', -1);
        this.ajustarStat('limpieza', -1);
        this.ajustarStat('energia', -1);
        this.actualizarPantalla();
    };
}
