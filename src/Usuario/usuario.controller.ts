import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import  {UsuarioService} from "./usuario.service"
import { Usuario as CreateUsuarioDTO} from './dto/create-usuario-dto';
import { Usuario as UpdateUsuarioDTO } from './dto/update-usuario-dto';
import { Usuario } from './usuario.service';

@Controller('/usuario')
export class UsuarioController {
    constructor (private usuarioService: UsuarioService){}

    @Post()
    createUsuario(@Body() usuario:CreateUsuarioDTO){
        return this.usuarioService.createUsuario(usuario)
    }

    @Patch("/:id")
    updateUsuario(@Param("id", ParseIntPipe) id:number, @Body() usuario:UpdateUsuarioDTO){
        return this.usuarioService.updateUsuario(id, usuario)
    }

    @Get("/")
    getUsuarios(){
        return this.usuarioService.getUsuarios()
    }

    @Get("/:id")
    getUsuarioById(@Param("id", ParseIntPipe) id:number){
        return this.usuarioService.getUsuarioById(id)
    }

    @Delete("/:id")
    deleteUsuario(@Param("id", ParseIntPipe) id:number){
        return this.usuarioService.deleteUsuario(id)
    }
}
