import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Query,
  Res,
} from '@nestjs/common';
import type { Response } from 'express';
import {
  type ActualizarReservaDto,
  type CrearReservaDto,
  type Reserva,
  ReservasService,
} from './reservas.service';

// Helper para validar que un id de ruta sea un entero válido (400 si no lo es)
function parseEnteroId(id: string, nombreCampo: string): number {
  const num = Number(id);
  if (!Number.isInteger(num)) {
    throw new BadRequestException(`El ${nombreCampo} debe ser numérico`);
  }
  return num;
}

@Controller()
export class ReservasController {
  constructor(private readonly reservasService: ReservasService) {}

  /**
   * Método: GET
   * Ruta: /canchas/:id/reservas (acepta filtro opcional ?fecha=AAAA-MM-DD)
   * Códigos posibles: 200 (OK), 400 (Bad Request - id no numérico), 404 (Not Found - cancha inexistente)
   */
  @Get('canchas/:id/reservas')
  findByCancha(
    @Param('id') id: string,
    @Query('fecha') fecha?: string,
  ): Reserva[] {
    const canchaId = parseEnteroId(id, 'id de la cancha');
    return this.reservasService.findByCancha(canchaId, fecha);
  }

  /**
   * Método: POST
   * Ruta: /canchas/:id/reservas
   * Códigos posibles: 201 (Created con cabecera Location), 400 (Bad Request - id no numérico), 404 (Not Found - cancha inexistente), 409 (Conflict - horario ocupado)
   */
  @Post('canchas/:id/reservas')
  create(
    @Param('id') id: string,
    @Body() dto: CrearReservaDto,
    @Res({ passthrough: true }) res: Response,
  ): Reserva {
    const canchaId = parseEnteroId(id, 'id de la cancha');
    const creada = this.reservasService.create(canchaId, dto);
    res.setHeader('Location', `/reservas/${creada.id}`);
    res.status(201);
    return creada;
  }

  /**
   * Método: GET
   * Ruta: /reservas/:id
   * Códigos posibles: 200 (OK), 400 (Bad Request - id no numérico), 404 (Not Found - reserva inexistente)
   */
  @Get('reservas/:id')
  findOne(@Param('id') id: string): Reserva {
    const reservaId = parseEnteroId(id, 'id de la reserva');
    return this.reservasService.findOne(reservaId);
  }

  /**
   * Método: PATCH
   * Ruta: /reservas/:id
   * Códigos posibles: 200 (OK), 400 (Bad Request - id no numérico), 404 (Not Found - reserva inexistente), 409 (Conflict - horario ocupado)
   */
  @Patch('reservas/:id')
  update(
    @Param('id') id: string,
    @Body() dto: ActualizarReservaDto,
  ): Reserva {
    const reservaId = parseEnteroId(id, 'id de la reserva');
    return this.reservasService.update(reservaId, dto);
  }

  /**
   * Método: DELETE
   * Ruta: /reservas/:id
   * Códigos posibles: 204 (No Content - sin cuerpo), 400 (Bad Request - id no numérico), 404 (Not Found - reserva inexistente)
   */
  @Delete('reservas/:id')
  @HttpCode(204)
  remove(@Param('id') id: string): void {
    const reservaId = parseEnteroId(id, 'id de la reserva');
    this.reservasService.remove(reservaId);
  }
}