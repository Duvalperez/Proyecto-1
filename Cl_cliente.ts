export default class Cl_cliente{
    private _nombre:string = "";
    private _sexo:number = 0;
    private _edad:number = 0;
    private _tipoServicio:number = 0;
    
    constructor(nombre:string,sexo:number,edad:number,tipoServicio:number){
        this.nombre = nombre;
        this.sexo = sexo;
        this.edad = edad;
        this.tipoServicio= tipoServicio
    }
    set nombre(nombre:string){
        this._nombre = nombre;
    }
    get nombre():string{
        return this._nombre;
    }
    set sexo(sexo:number){
        this._sexo = +sexo;
    }
    get sexo():number{
        return this._sexo;
    }
    set edad(edad:number){
        this._edad = +edad;
    }
    get edad():number{
        return this._edad;
    }
    set tipoServicio(tipoServicio:number){
        this._tipoServicio = +tipoServicio;
    }
    get tipoServicio():number{
        return this._tipoServicio
    }
}