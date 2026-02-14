const canvas = document.getElementById('bearCanvas');
const ctx = canvas.getContext('2d');
let tiempo = 0;

// Animación de los osos
function dibujarOsos() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Corazón flotante entre ellos
    ctx.save();
    let latido = 0.8 + 0.2 * Math.sin(tiempo * 8);
    ctx.translate(300, 150);
    ctx.scale(latido, latido);
    ctx.fillStyle = '#ff3366';
    ctx.shadowColor = '#ff99aa';
    ctx.shadowBlur = 20;
    ctx.beginPath();
    ctx.moveTo(0, 20);
    ctx.bezierCurveTo(-20, -10, -40, 10, 0, 40);
    ctx.bezierCurveTo(40, 10, 20, -10, 0, 20);
    ctx.fill();
    ctx.restore();

    // Oso izquierdo (más cerca del centro)
    ctx.save();
    ctx.shadowColor = '#b36b6b';
    ctx.shadowBlur = 10;
    dibujarOso(200, 200, 'izquierdo', tiempo);
    // Oso derecho
    dibujarOso(400, 200, 'derecho', tiempo);
    ctx.restore();

    // Pequeñas estrellas de amor
    ctx.fillStyle = '#ffb3c6';
    for (let i = 0; i < 5; i++) {
        let x = 150 + i * 70 + Math.sin(tiempo * 3 + i) * 10;
        let y = 70 + i * 20 + Math.cos(tiempo * 2 + i) * 10;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
    }
}

function dibujarOso(x, y, lado, tiempo) {
    // Movimiento tierno (cabeceo)
    let cabeceo = Math.sin(tiempo * 4) * 4;

    // Cuerpo
    ctx.fillStyle = '#8B4513';
    ctx.beginPath();
    ctx.ellipse(x, y + 20, 35, 45, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cabeza
    ctx.fillStyle = '#A0522D';
    ctx.beginPath();
    ctx.ellipse(x, y - 30 + cabeceo * 0.3, 30, 35, 0, 0, Math.PI * 2);
    ctx.fill();

    // Orejas
    ctx.fillStyle = '#8B4513';
    ctx.beginPath();
    ctx.arc(x - 20, y - 60 + cabeceo * 0.3, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + 20, y - 60 + cabeceo * 0.3, 12, 0, Math.PI * 2);
    ctx.fill();

    // Hocico
    ctx.fillStyle = '#D2691E';
    ctx.beginPath();
    ctx.ellipse(x, y - 35 + cabeceo * 0.3, 12, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Ojos
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(x - 12, y - 45 + cabeceo * 0.3, 4, 0, Math.PI * 2);
    ctx.arc(x + 12, y - 45 + cabeceo * 0.3, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.arc(x - 14, y - 48 + cabeceo * 0.3, 1.5, 0, Math.PI * 2);
    ctx.arc(x + 10, y - 48 + cabeceo * 0.3, 1.5, 0, Math.PI * 2);
    ctx.fill();

    // Nariz
    ctx.fillStyle = '#4d1f00';
    ctx.beginPath();
    ctx.arc(x, y - 35 + cabeceo * 0.3, 3, 0, Math.PI * 2);
    ctx.fill();

    // Brazos para abrazarse (movimiento según el tiempo)
    let abrazo = Math.sin(tiempo * 3) * 6;

    if (lado === 'izquierdo') {
        // Brazo derecho (hacia el otro oso)
        ctx.strokeStyle = '#8B4513';
        ctx.lineWidth = 18;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x + 25, y - 15);
        ctx.quadraticCurveTo(x + 70 + abrazo, y - 10, x + 90, y + 20);
        ctx.stroke();

        // Brazo izquierdo (suave)
        ctx.beginPath();
        ctx.moveTo(x - 25, y - 10);
        ctx.quadraticCurveTo(x - 50, y + 10, x - 45, y + 40);
        ctx.stroke();
    } else {
        // Brazo izquierdo (hacia el otro oso)
        ctx.strokeStyle = '#8B4513';
        ctx.lineWidth = 18;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x - 25, y - 15);
        ctx.quadraticCurveTo(x - 70 - abrazo, y - 10, x - 90, y + 20);
        ctx.stroke();

        // Brazo derecho
        ctx.beginPath();
        ctx.moveTo(x + 25, y - 10);
        ctx.quadraticCurveTo(x + 50, y + 10, x + 45, y + 40);
        ctx.stroke();
    }

    // Patitas
    ctx.fillStyle = '#8B4513';
    ctx.beginPath();
    ctx.ellipse(x - 20, y + 60, 15, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x + 20, y + 60, 15, 10, 0, 0, Math.PI * 2);
    ctx.fill();
}

// Bucle de animación
function animar() {
    tiempo += 0.02;
    dibujarOsos();
    requestAnimationFrame(animar);
}

animar();

// Botón "para mi amor"
const boton = document.getElementById('botonParaMiAmor');
const pamgDiv = document.getElementById('pamg');

boton.addEventListener('click', function() {
    if (pamgDiv.style.display === 'none' || pamgDiv.style.display === '') {
        pamgDiv.style.display = 'block';
        // Opcional: ocultar después de unos segundos si quieres
        // setTimeout(() => { pamgDiv.style.display = 'none'; }, 3000);
    } else {
        pamgDiv.style.display = 'none';
    }
});

// Aseguramos que el div inicie oculto
pamgDiv.style.display = 'none';