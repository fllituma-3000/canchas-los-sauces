import { Injectable, NotFoundException } from '@nestjs/common';

// Modelo de datos para el recurso Cancha
export interface Cancha {
  id: number;
  nombre: string;
  deporte: string;
  precioPorHora: number;
}

@Injectable()
export class CanchasService {
  // Datos iniciales exigidos en la tarea autónoma
  private readonly canchas: Cancha[] = [
    {
      id: 1,
      nombre: 'Cancha sintética 1',
      deporte: 'futbol',
      precioPorHora: 25,
    },
    {
      id: 2,
      nombre: 'Cancha sintética 2',
      deporte: 'futbol',
      precioPorHora: 25,
    },
    {
      id: 3,
      nombre: 'Coliseo',
      deporte: 'voley',
      precioPorHora: 15,
    },
  ];

  // Lista todas las canchas o filtra por ?deporte= si se envía
  findAll(deporte?: string): Cancha[] {
    if (!deporte || deporte.trim() === '') {
      return this.canchas;
    }

    const filtro = deporte.trim().toLowerCase();
    return this.canchas.filter(
      (cancha) => cancha.deporte.toLowerCase() === filtro,
    );
  }

  // Busca una cancha por su id numérico; lanza 404 si no existe
  findOne(id: number): Cancha {
    const cancha = this.canchas.find((item) => item.id === id);
    if (!cancha) {
      throw new NotFoundException(`La cancha con id ${id} no existe`);
    }
    return cancha;
  }
}