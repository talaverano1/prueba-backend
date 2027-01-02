import { Injectable } from '@nestjs/common';
import { Usuario as UsuarioDTO } from './dto/create-usuario-dto';

export interface Usuario{
    disponible:boolean
    fechaNacimiento:Date
    dni:string
    nombreCompleto:string
    sexo:string
    estadoCivil:string
}
@Injectable()
export class UsuarioService {

    private usuario:Usuario[] =[]

    createUsuario(usuarioDTO:UsuarioDTO){
        this.usuario.push(usuarioDTO)
        return {
            mensaje: "Usuario Creado",
            usuario: usuarioDTO
        }
    }

    updateUsuario(){
        return "Usuario Actualizado"
    }

    getUsuarios(){
        return {mensaje: this.usuario}
    }

    getUsuarioById(){
        return "Usuario1"
    }

    deleteUsuario(){
        return "Usuario Borrado"
    }
}
