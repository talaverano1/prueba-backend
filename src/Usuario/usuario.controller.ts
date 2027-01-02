import { Body, Controller, Delete, Get, Patch, Post } from '@nestjs/common';
import  {UsuarioService} from "./usuario.service"
import { Usuario as UsuarioDTO} from './dto/create-usuario-dto';
import { Usuario } from './usuario.service';

@Controller('/usuario')
export class UsuarioController {
    constructor (private usuarioService: UsuarioService){}

    @Post()
    createUsuario(@Body() usuario:UsuarioDTO){
        return this.usuarioService.createUsuario(usuario)
    }

    @Patch()
    updateUsuario(){
        return this.usuarioService.updateUsuario()
    }

    @Get("/")
    getUsuarios(){
        return this.usuarioService.getUsuarios()
    }

    @Get("/:id")
    getUsuarioById(){
        return this.usuarioService.getUsuarioById()
    }

    @Delete()
    deleteUsuario(){
        return this.usuarioService.deleteUsuario()
    }
}
