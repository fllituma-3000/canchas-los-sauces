import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CanchasService } from '../canchas/canchas.service';

// Modelo de datos para el recurso Reserva
export interface Reserva {
  id: number;
  canchaId: number;
  cliente: string;
  fecha: string;
  horaInicio: number;
  duracionHoras: number;
}

export interface CrearReservaDto {
  cliente: string;
  fecha: string;
  horaInicio: number;
  duracionHoras: number;
}

export interface ActualizarReservaDto {
  cliente?: string;
  fecha?: string;
  horaInicio?: number;
  duracionHoras?: number;
}

@Injectable()
export class ReservasService {
  // Reserva inicial exigida en la tarea autónoma
  private reservas: Reserva[] = [
    {
      id: 1,
      canchaId: 1,
      cliente: 'Liga barrial Sauces',
      fecha: '2026-11-28',
      horaInicio: 18,
      duracionHoras: 2,
    },
  ];

  private siguienteId = 2;

  constructor(private readonly canchasService: CanchasService) {}

  // Comprueba si existe cruce de horarios en la misma cancha y fecha
  private haySolapamiento(
    canchaId: number,
    fecha: string,
    nuevoInicio: number,
    nuevaDuracion: number,
    excluirReservaId?: number,
  ): boolean {
    const nuevoFin = nuevoInicio + nuevaDuracion;

    return this.reservas.some((reserva) => {
      if (excluirReservaId !== undefined && reserva.id === excluirReservaId) {
        return false;
      }
      if (reserva.canchaId !== canchaId || reserva.fecha !== fecha) {
        return false;
      }
      const inicioExistente = reserva.horaInicio;
      const finExistente = reserva.horaInicio + reserva.duracionHoras;

      return nuevoInicio < finExistente && nuevoFin > inicioExistente;
    });
  }

  // Lista las reservas de una cancha, filtrando por ?fecha= si se envía
  findByCancha(canchaId: number, fecha?: string): Reserva[] {
    this.canchasService.findOne(canchaId);

    return this.reservas.filter((reserva) => {
      if (reserva.canchaId !== canchaId) {
        return false;
      }
      if (fecha && fecha.trim() !== '') {
        return reserva.fecha === fecha.trim();
      }
      return true;
    });
  }

  // Crea una nueva reserva en una cancha; devuelve 404 si la cancha no existe o 409 si hay solapamiento
  create(canchaId: number, dto: CrearReservaDto): Reserva {
    this.canchasService.findOne(canchaId);

    if (
      this.haySolapamiento(
        canchaId,
        dto.fecha,
        dto.horaInicio,
        dto.duracionHoras,
      )
    ) {
      throw new ConflictException(
        'El horario solicitado ya está ocupado en esta cancha',
      );
    }

    const nuevaReserva: Reserva = {
      id: this.siguienteId++,
      canchaId,
      cliente: dto.cliente,
      fecha: dto.fecha,
      horaInicio: dto.horaInicio,
      duracionHoras: dto.duracionHoras,
    };

    this.reservas.push(nuevaReserva);
    return nuevaReserva;
  }

  // Busca una reserva por id; lanza 404 si no existe
  findOne(id: number): Reserva {
    const reserva = this.reservas.find((item) => item.id === id);
    if (!reserva) {
      throw new NotFoundException(`La reserva con id ${id} no existe`);
    }
    return reserva;
  }

  // Actualiza parcialmente una reserva (por ejemplo, su horaInicio); lanza 404 si no existe o 409 si se cruza el horario
  update(id: number, dto: ActualizarReservaDto): Reserva {
    const reserva = this.findOne(id);

    const siguienteFecha = dto.fecha ?? reserva.fecha;
    const siguienteHoraInicio = dto.horaInicio ?? reserva.horaInicio;
    const siguienteDuracion = dto.duracionHoras ?? reserva.duracionHoras;

    if (
      this.haySolapamiento(
        reserva.canchaId,
        siguienteFecha,
        siguienteHoraInicio,
        siguienteDuracion,
        reserva.id,
      )
    ) {
      throw new ConflictException(
        'El nuevo horario se cruza con otra reserva existente',
      );
    }

    if (dto.cliente !== undefined) {
      reserva.cliente = dto.cliente;
    }
    if (dto.fecha !== undefined) {
      reserva.fecha = dto.fecha;
    }
    if (dto.horaInicio !== undefined) {
      reserva.horaInicio = dto.horaInicio;
    }
    if (dto.duracionHoras !== undefined) {
      reserva.duracionHoras = dto.duracionHoras;
    }

    return reserva;
  }

  // Cancela (elimina) una reserva por id; lanza 404 si no existe
  remove(id: number): void {
    const indice = this.reservas.findIndex((item) => item.id === id);
    if (indice === -1) {
      throw new NotFoundException(`La reserva con id ${id} no existe`);
    }
    this.reservas.splice(indice, 1);
  }
}