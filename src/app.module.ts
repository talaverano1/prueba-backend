import { Module } from '@nestjs/common';
import { FacturaModule } from './Factura/factura.module';
import { DetalleFacturaModule } from './detalle-factura/detalle-factura.module';
import { ProductoModule } from './Producto/producto.module';
import { UsuarioModule } from './Usuario/usuario.module';


@Module({
  imports: [FacturaModule, DetalleFacturaModule, ProductoModule, UsuarioModule],
})
export class AppModule {}
