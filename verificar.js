function verificar() {
    let num = document.getElementById("numero").value;

    if (num === "") {
        document.getElementById("resultado").innerText = "Por favor, escribe un numero.";
        return;
    }

    num = Number(num); // convertir a numero

    if (num % 2 === 0) {
        document.getElementById("resultado").innerText = num + " es PAR  ";
    } else {
        document.getElementById("resultado").innerText = num + " es Impar ";
    }
}