function obtenerCarrito() 
{
    let carrito = localStorage.getItem("carrito");

    if (carrito == null){
        console.log("Carrito Vacío");
        return [];                          //Si el carrito está vacío devuelve un array vacío //
    }
    return JSON.parse(carrito); 
}

function cargarProductosCarrito() 
{
    let tabla = document.getElementById("tabla-carrito");
    
    let carrito = obtenerCarrito();

    
}

function limpiarCarrito() 
{

}

// Asociar evento al botón cuando la página carga
window.addEventListener("DOMContentLoaded", () =>
{
    cargarProductosCarrito();
    document.querySelector(".btn-limpiar-carrito").addEventListener("click", limpiarCarrito);
});