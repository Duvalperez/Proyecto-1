import Cl_cliente from "./Cl_cliente.js";
import Cl_taxiExpress from "./Cl_taxiExpress.js";
// Cliente Orden de los datos "Nombre",Sexo,Edad,TipoServicio
const cliente1 = new Cl_cliente("Juan", 1, 20, 2);
const cliente2 = new Cl_cliente("Ana", 2, 19, 1);
const cliente3 = new Cl_cliente("Lin", 2, 18, 2);
const cliente4 = new Cl_cliente("Mary", 2, 15, 1);
const taxiExpress = new Cl_taxiExpress();
taxiExpress.procesarCliente(cliente1);
taxiExpress.procesarCliente(cliente2);
taxiExpress.procesarCliente(cliente3);
taxiExpress.procesarCliente(cliente4);
let salida = document.getElementById("salida");
if (salida !== null) {
    salida.innerHTML = `Cantidad de Clientes Femeninas Mayores de edad: ${taxiExpress.clienteFemeninaMayores()} <br> La Menor edad obtenida fue de: ${taxiExpress.menorEdadAtendida()} años <br> El promedio de edadde los clienteses de ${taxiExpress.promedioEdades()} años`;
}
else {
    console.log("Error");
}
