//--- Funcion que obtiene el carrito del LocalStorage, lo parsea a un array y lo retorna ---//
function obtenerCarrito() 
{
    let carrito = localStorage.getItem("carrito");

    if (carrito == null){
        console.log("Carrito Vacío");
        return [];                          //Si el carrito está vacío devuelve un array vacío //
    }
    return JSON.parse(carrito);             //Sino, convierte el carrito a un array nuevamente//
}

//--- Funcion que guarda el carrito recibido al LocalStorage, previamente transformado a string ---//
function guardarCarrito(carrito) 
{
    console.log(carrito);
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function sumarAlCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;

    let productoHTML = elementoClickeado.parentElement;

    let nombreProducto = productoHTML.querySelector(".nombre-producto").textContent;

    let precioString = productoHTML.querySelector(".precio-producto").textContent;

    let precioProducto = parseInt(precioString.substring(1));

    let carrito = obtenerCarrito();

    let productoExistente = carrito.find(producto => producto.producto == nombreProducto);

    if(productoExistente){
        productoExistente.cantidad++;
    }

    else{
        carrito.push({
            producto: nombreProducto,
            cantidad: 1,
            precio: precioProducto
        });
    } 

    alert(`Un/una: ${nombreProducto} fue agregado al carrito`);

    guardarCarrito(carrito);
}

function restarDelCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;
    
    let productoHTML = elementoClickeado.parentElement;

    let nombreProducto = productoHTML.querySelector(".nombre-producto").textContent;

    let carrito = obtenerCarrito();

    let productoExistente = carrito.find(producto => producto.producto == nombreProducto);

    if(carrito.length == 0){
        alert("No hay ningún producto guardado en el carrito");
    }
    else if(productoExistente){
        productoExistente.cantidad--;
        alert(`Un/una: ${nombreProducto} fue eliminado del carrito`);
        carrito = carrito.filter(function(producto){
            return producto.cantidad > 0;
        })
    }
    else{
        alert(`No hay más ${nombreProducto} en el carrito.`);
    }

    guardarCarrito(carrito);
}

//--- [EVENTOS] Asociacion del evento "click" a los botones "+" y "-" con la funcion manejadora del evento ---//
window.addEventListener("DOMContentLoaded", () => 
{
    const botonesSumar = document.querySelectorAll(".btn-sumar-a-carrito");
    const botonesRestar = document.querySelectorAll(".btn-restar-a-carrito");

    botonesSumar.forEach(btn => btn.addEventListener("click", sumarAlCarrito));
    botonesRestar.forEach(btn => btn.addEventListener("click", restarDelCarrito));
});
