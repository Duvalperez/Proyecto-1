export default class Cl_taxiExpress {
    constructor() {
        this._CntFemeninasMayores = 0;
        this._menorEdad = 9999;
        this._acEdades = 0;
        this._cnCliente = 0;
    }
    procesarCliente(Client) {
        this._acEdades += Client.edad;
        this._cnCliente++;
        if (Client.sexo == 2) {
            if (Client.edad >= 18) {
                this._CntFemeninasMayores++;
            }
        }
        if (Client.edad < this._menorEdad) {
            this._menorEdad = Client.edad;
        }
    }
    clienteFemeninaMayores() {
        return this._CntFemeninasMayores;
    }
    menorEdadAtendida() {
        return this._menorEdad;
    }
    promedioEdades() {
        return this._acEdades / this._cnCliente;
    }
}
