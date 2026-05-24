const numeros = [1, 3, 4, 5, 6, 7, 10, 20];

function esPrimo(num) {

    if (num <= 1) {
        return false;
    }

    for (let i = 2; i < num; i++) {

        if (num % i === 0) {
            return false;
        }
    }

    return true;
}

function buscarPrimo() {

    let i = 0;
    let encontrado = false;

    do {

        if (esPrimo(numeros[i])) {

            document.getElementById("resultado").textContent =
                "Primer número primo encontrado: " + numeros[i];

            encontrado = true;
        }

        i++;

    } while (!encontrado && i < numeros.length);

}

