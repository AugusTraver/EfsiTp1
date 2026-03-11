console.log("Tp1.js cargado");

function formatearNombre(nombre) {

    if (!nombre) {
        document.getElementById("resultado").textContent = "No pusiste nada";
        return;
    }

    let nombreFormateado = nombre[0].toUpperCase() + nombre.slice(1).toLowerCase();

    return document.getElementById("resultado").textContent = nombreFormateado;
}

function ContarLetras(texto) {
    if (!texto) {
        document.getElementById("resultado").textContent = "No pusiste nada";
        return;
    }
    texto = texto.replaceAll(" ", "");

    return document.getElementById("resultado2").textContent = "El texto tiene " + texto.length + " letras";


}


function mostrarMaximo(a, b, c) {
    console.log("JS cargado");
    a = Number(a);
    b = Number(b);
    c = Number(c);

    let mayor = a;

    if (b > mayor) {
        mayor = b;
    }

    if (c > mayor) {
        mayor = c;
    }

    return document.getElementById("resultado3").textContent = "El mayor es: " + mayor;
}

function sumarArray(texto) {

    if (!texto) {
        document.getElementById("resultado5").textContent = "No pusiste números";
        return;
    }

    let numeros = texto.split(",");
    let suma = 0;

    for (let i = 0; i < numeros.length; i++) {
        suma += Number(numeros[i]);
    }

    return  document.getElementById("resultado5").textContent =
        "La suma es: " + suma;
}

function mayorNumero(texto) {
console.log(texto);
    if (!texto) {
        document.getElementById("resultado6").textContent = "No pusiste números";
        return;
    }

    let numeros = texto.split(",");

    for (let i = 0; i < numeros.length; i++) {
        numeros[i] = Number(numeros[i].trim());
    }

    let mayor = Math.max(...numeros);

    return document.getElementById("resultado6").textContent =
        "El número mayor es: " + mayor;
}
function filtrarPares(array)
{
    const numeros = array.split(",").map(Number);
    const pares = numeros.filter(n => n % 2 === 0);
   return document.getElementById("resultado7").textContent = "Números pares: " + pares.join(", ");
}

function validarPassword(password) 
{
    if (password.replaceAll(" ", "").length < 8) {
        document.getElementById("resultado").textContent = "La contraseña debe tener al menos 8 caracteres";
    } 
    else if(!/\d/.test(password)) // esto es una funcion que verifica si hay al menos un número en la contraseña
        {
            document.getElementById("resultado").textContent = "La contraseña debe contener al menos un número";

    }
    
    else {
        document.getElementById("resultado").textContent = "La contraseña es válida";
    }
}