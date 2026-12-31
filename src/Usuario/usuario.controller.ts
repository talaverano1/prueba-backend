import { Controller, Delete, Get, Patch, Post } from '@nestjs/common';

@Controller('usuario')
export class UsuarioController {
    @Post("/Usuario")
    createUsuario(){

    }

    @Patch()
    updateUsuario(){

    }

    @Get("/")
    getUsuario(){

    }

    @Get("/:id")
    getUsuarioById(){

    }

    @Delete()
    deleteUsuario(){

    }
}
