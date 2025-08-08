import Cl_cliente from "./Cl_cliente";

export default class Cl_taxiExpress{
    private _CntFemeninasMayores:number = 0;
    private _menorEdad:number = 9999;
    private _acEdades:number  = 0;
    private _cnCliente:number = 0;
    constructor(){}
    procesarCliente(Client:Cl_cliente){

        this._acEdades += Client.edad
        this._cnCliente ++

        if (Client.sexo == 2){
            if (Client.edad >= 18) {
                this._CntFemeninasMayores ++
                
            }  
        }
        if (Client.edad < this._menorEdad) {
            this._menorEdad = Client.edad   
        }

       
    }
    clienteFemeninaMayores(){
        return this._CntFemeninasMayores
    }
    menorEdadAtendida(){
        return this._menorEdad
    }
    promedioEdades(){
        return this._acEdades / this._cnCliente
    }


}