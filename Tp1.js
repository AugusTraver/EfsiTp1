let usuarios = [
    {id:1, nombre:"Ana", edad:20},
    {id:2, nombre:"Juan", edad:15},
    {id:3, nombre:"Pedro", edad:30}
];

const usuario = {
    nombre: "Ana",
    edad: 20,
    activo: false
};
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

    return document.getElementById("resultado3").textContent = "El mayor es:" + mayor
}


function validarPassword(password) {
    if (password.replaceAll(" ", "").length < 8) {
        document.getElementById("resultado4").textContent = "La contraseña debe tener al menos 8 caracteres";
    }
    else if (!/\d/.test(password)) // esto es una funcion que verifica si hay al menos un número en la contraseña
    {
        document.getElementById("resultado4").textContent = "La contraseña debe contener al menos un número";

    }

    else {
        document.getElementById("resultado4").textContent = "La contraseña es válida";
    }
}


function sumarArray(texto) {

    if (!texto) {
        return document.getElementById("resultado5").textContent = "No pusiste números"
    }

    let numeros = texto.split(",")
    let suma = 0;

    for (let i = 0; i < numeros.length; i++) {
        suma += Number(numeros[i]);
    }

    return document.getElementById("resultado5").textContent =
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
function filtrarPares(texto) {

    if (!texto) {
        document.getElementById("resultado7").textContent = "No pusiste números";
        return;
    }

    let numeros = texto.split(",");
    let pares = [];

    for (let i = 0; i < numeros.length; i++) {
        let numero = Number(numeros[i].trim());

        if (numero % 2 === 0) {
            pares.push(numero);
        }
    }

    document.getElementById("resultado7").textContent =
        "Números pares: " + pares.join(", ");
}
function descripcionUsuario() {



    document.getElementById("resultado8").textContent =
        usuario.nombre + " tiene " + usuario.edad + " años";
}
function activarUsuario() {
    usuario.activo = true;
    document.getElementById("resultado9").textContent =
        "Usuario activo: " + usuario.activo;
}
function precioTotal() {

    const productos = [
        { nombre: "Mouse", precio: 10 },
        { nombre: "Teclado", precio: 25 },
        { nombre: "Monitor", precio: 200 }
    ];

    let total = 0;

    for (let i = 0; i < productos.length; i++) {
        total += productos[i].precio;
    }

    document.getElementById("resultado10").textContent =
        "Precio total: " + total;
}
function obtenerNombres() {

    const usuarios = [
        { nombre: "Ana", edad: 17 },
        { nombre: "Juan", edad: 25 },
        { nombre: "Pedro", edad: 30 }
    ];

    const nombres = usuarios.map(usuario => usuario.nombre);
    console.log(nombres);
    document.getElementById("resultado11").textContent = nombres;
}
function usuariosMayores() {

    const usuarios = [
        { nombre: "Ana", edad: 17 },
        { nombre: "Juan", edad: 25 },
        { nombre: "Pedro", edad: 30 }
    ];

    const mayores = usuarios.filter(function (usuario) {
        return usuario.edad >= 18;
    });

    const nombres = mayores.map(function (usuario) {
        return usuario.nombre;
    });

    document.getElementById("resultado12").textContent =
        "Usuarios mayores: " + nombres.join(", ");
}
function sumaEdades() {

    const usuarios = [
        { nombre: "Ana", edad: 17 },
        { nombre: "Juan", edad: 25 },
        { nombre: "Pedro", edad: 30 }
    ];

    const total = usuarios.reduce(function (acumulador, usuario) {
        return acumulador + usuario.edad;
    }, 0);

    document.getElementById("resultado13").textContent =
        "Suma total de edades: " + total;

}
function usarDestructuring() {

    const producto = {
        nombre: "Notebook",
        precio: 1000
    };

    const { nombre, precio } = producto;

    document.getElementById("resultado14").textContent =
        nombre + " cuesta $" + precio;
}
function usarSpread() {

    const producto = {
        nombre: "Notebook",
        precio: 1000
    };
    const nuevoProducto = {
        ...producto,
        stock: 5
    };

    document.getElementById("resultado15").textContent =
        nuevoProducto.nombre + " cuesta $" + nuevoProducto.precio + " y tiene stock: " + nuevoProducto.stock;
}
function buscarProducto(productos, nombre) {

    return productos.find(function(producto) {
        return producto.nombre == nombre;
    });
}
function buscarProducto(texto, nombreBuscado) {

    let datos = texto.split(",");
    let productos = [];

    for (let i = 0; i < datos.length; i += 2) {

        productos.push({
            nombre: datos[i + 1],
            precio: Number(datos[i])
        });
    }

    let resultado = productos.find(function(producto) {
        return producto.nombre.toLowerCase() === nombreBuscado.toLowerCase();
    });

    if (resultado) {
        document.getElementById("resultado16").textContent =
            resultado.nombre + " cuesta $" + resultado.precio;
    } else {
        document.getElementById("resultado16").textContent =
            "Producto no encontrado";
    }
}
function productosCaros(texto) {

    let datos = texto.split(",");
    let productos = [];

    for (let i = 0; i < datos.length; i += 2) {

        productos.push({
            nombre: datos[i + 1],
            precio: Number(datos[i])
        });
    }

    let caros = productos.filter(function(producto) {   
        return producto.precio > 50;
    });

    if (caros.length > 0) {

        let resultado = caros.map(function(p) {
            return p.nombre + " ($" + p.precio + ")";
        });

        document.getElementById("resultado17").textContent =
            "Productos caros: " + resultado.join(", ");
    } else {
        document.getElementById("resultado17").textContent =
            "No hay productos caros";
    }
}
function promedio(texto) {

    if (!texto) {
        return document.getElementById("resultado18").textContent =
            "No pusiste números";
    }

    let numeros = texto.split(",").map(Number);

    let suma = numeros.reduce(function(acum, num) {
        return acum + num;
    }, 0);

    let prom = suma / numeros.length;

    document.getElementById("resultado18").textContent =
        "El promedio es: " + prom;
}   
function obtenerUsuarios() {

    let texto = usuarios.map(u =>
        u.id + " - " + u.nombre + " (" + u.edad + ")"
    );

    document.getElementById("resultado19").textContent =
        texto.join(" | ");
} 
function obtenerUsuarioPorId(id) {

    let usuario = usuarios.find(u => u.id == id);

    if (usuario) {
        document.getElementById("resultado19").textContent =
            usuario.nombre + " (" + usuario.edad + ")";
    } else {
        document.getElementById("resultado19").textContent =
            "No encontrado";
    }
}
function obtenerMayores() {

    let mayores = usuarios.filter(u => u.edad >= 18);

    let texto = mayores.map(u =>
        u.nombre + " (" + u.edad + ")"
    );

    document.getElementById("resultado19").textContent =
        texto.join(", ");
}
function crearUsuario(nombre, edad) {

    let nuevo = {
        id: usuarios.length + 1,
        nombre: nombre,
        edad: Number(edad)
    };

    usuarios.push(nuevo);

    document.getElementById("resultado19").textContent =
        "Usuario creado: " + nombre;
}