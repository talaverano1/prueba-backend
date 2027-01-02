import { Injectable } from '@nestjs/common';
import { Usuario as CreateUsuarioDTO } from './dto/create-usuario-dto';
import { Usuario as UpdateUsuarioDTO } from './dto/update-usuario-dto';

export interface Usuario{
    id:number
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

    createUsuario(usuarioDTO:CreateUsuarioDTO){
        this.usuario.push({
            ...usuarioDTO,
            id: this.usuario.length +1
        })
        return {
            mensaje: "Usuario Creado",
            usuario: usuarioDTO
        }
    }

    updateUsuario(id:number, usuarioDTO:UpdateUsuarioDTO){
        this.usuario = this.usuario.map(usuario => usuario.id === id
            ? { ... usuario,
                ... usuarioDTO
            } : usuario
        )

        const usuario = this.usuario.find(
            usuario => usuario.id == id
        )

        return {
            mensaje: "Usuario Actualizado",
            usuario: usuario
        }
    }

    getUsuarios(){
        return {mensaje: this.usuario}
    }

    getUsuarioById(id:number){
        const usuario = this.usuario.find(usuario => id === usuario.id)
        return usuario
    }

    deleteUsuario(id:number){
        return "Usuario Borrado"
    }
}
