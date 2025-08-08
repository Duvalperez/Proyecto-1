export default class Cl_cliente {
    constructor(nombre, sexo, edad, tipoServicio) {
        this._nombre = "";
        this._sexo = 0;
        this._edad = 0;
        this._tipoServicio = 0;
        this.nombre = nombre;
        this.sexo = sexo;
        this.edad = edad;
        this.tipoServicio = tipoServicio;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set sexo(sexo) {
        this._sexo = +sexo;
    }
    get sexo() {
        return this._sexo;
    }
    set edad(edad) {
        this._edad = +edad;
    }
    get edad() {
        return this._edad;
    }
    set tipoServicio(tipoServicio) {
        this._tipoServicio = +tipoServicio;
    }
    get tipoServicio() {
        return this._tipoServicio;
    }
}
