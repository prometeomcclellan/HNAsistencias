export interface User {
    ProveedorAgenteId?: any | null,
    IdFicohsa?: any | null,
    ProveedorName?: string,
    TipoAgente?: string,
    Correo?: string,
    ProveedorId?:number,
    Usuario?: string,
    NombreAgente?: string,
    Token?: string,
    Foto?: string,
    Lat?: number,
    Long?: number,
    Movil?: string,
    IdPais?:number,
    IdCiudad?:number,
    Pais?:string,
    Admin:number,
    Agentes:any[],
    Rtn:any
}
export interface ResponseUser {
    CodigoRespuesta:number;
    Mensaje:string;
    Data: User
}

export const fotoTipos = [
    {tipo: 'el conductor'},
    {tipo: 'la unidad'},
    {tipo: 'imagen'}
]