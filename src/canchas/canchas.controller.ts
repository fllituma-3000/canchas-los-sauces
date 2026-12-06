import {
  BadRequestException,
  Controller,
  Get,
  Param,
  Query,
} from '@nestjs/common';
import { type Cancha, CanchasService } from './canchas.service';

@Controller('canchas')
export class CanchasController {
  constructor(private readonly canchasService: CanchasService) {}

  /**
   * Método: GET
   * Ruta: /canchas (acepta filtro opcional ?deporte=)
   * Códigos posibles: 200 (OK)
   */
  @Get()
  findAll(@Query('deporte') deporte?: string): Cancha[] {
    return this.canchasService.findAll(deporte);
  }

  /**
   * Método: GET
   * Ruta: /canchas/:id
   * Códigos posibles: 200 (OK), 400 (Bad Request - id no numérico), 404 (Not Found - cancha inexistente)
   */
  @Get(':id')
  findOne(@Param('id') id: string): Cancha {
    const idNum = Number(id);
    if (!Number.isInteger(idNum)) {
      throw new BadRequestException('El id de la cancha debe ser numérico');
    }
    return this.canchasService.findOne(idNum);
  }
}