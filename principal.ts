import Cl_cliente from "./Cl_cliente";
import Cl_taxiExpress from "./Cl_taxiExpress";

const cliente1: Cl_cliente = new Cl_cliente("Juan",2,20,1);
const cliente2: Cl_cliente = new Cl_cliente("Ana",2,19,2);
const cliente3: Cl_cliente = new Cl_cliente("Lin",2,18,2);
const cliente4: Cl_cliente = new Cl_cliente("Mary",1,15,2);

const taxiExpress: Cl_taxiExpress = new Cl_taxiExpress();
taxiExpress.procesarCliente(cliente1);
taxiExpress.procesarCliente(cliente2);
taxiExpress.procesarCliente(cliente3);
taxiExpress.procesarCliente(cliente4);

let salida: HTMLElement | null = document.getElementById("salida");
    if (salida !== null){
        salida.innerHTML =`Cantidad de Clientes Femeninas Mayores de edad: ${taxiExpress.clienteFemeninaMayores()} <br> La Menor edad obtenida fue de: ${taxiExpress.menorEdadAtendida()} años <br> El promedio de edadde los clienteses de ${taxiExpress.promedioEdades()} años`

    }
    else{
        console.log("Error")
    }


