

// Cada vez que se passar 1 minuto ele subtrai

var contadorInicial = 25;
var segundosRestantes = 59;

function verificarTempo() {
    let timer = document.getElementById('timer');
    if(contadorInicial > 0) {
        contadorInicial--;
        segundosRestantes - 1;
        timer.innerHTML = `${contadorInicial}:${segundosRestantes}`;
        console.log(contadorInicial);
    }
};

function verificaSegundos() {
      if(segundosRestantes > 0) {
        segundosRestantes --;
        timer.innerHTML = `${contadorInicial}:${segundosRestantes}`;
    } else if (segundos === 0  && contadorInicial > 0) {
        timer.innerHTML = "O tempo acabou!";
    }

    let minTexto = String(contadorInicial).padStart(2, '0');
    let segTexto = String(segundosRestantes).padStart(2, '0');

    timer.innerHTML = `${minTexto}:${segTexto}`;
}


function pause() {
    
}

var verificar = setInterval(verificarTempo, 60000); // 1 segundo
var intervalo = setInterval(verificaSegundos, 1000);