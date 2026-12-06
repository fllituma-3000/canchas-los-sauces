# API Canchas Los Sauces (Nest.js)

API REST desarrollada en **Nest.js** para gestionar las canchas deportivas y sus reservas en el complejo **Canchas Los Sauces**.

## Requisitos previos
- Node.js y npm instalados
- Nest CLI (opcional)

## Pasos para ejecutar el proyecto

1. Clonar el repositorio y entrar a la carpeta del proyecto:
   ```bash  
   git clone <https://github.com/fllituma-3000/canchas-los-sauces.git>
   cd canchas-los-sauces
   ```

2. Instalar las dependencias:
   ```bash
   npm install
   ```

3. Iniciar el servidor en modo desarrollo:
   ```bash
   npm run start:dev
   ```

La API quedará disponible en `http://localhost:3000`.

## Tabla de diseño de endpoints

| # | Operación | Método y ruta | Éxito: código y cuerpo |
| :--- | :--- | :--- | :--- |
| 1 | Listar las canchas de fútbol | `GET /canchas?deporte=futbol` | `200` · Arreglo JSON con las canchas de fútbol |
| 2 | Ver la cancha 2 | `GET /canchas/2` | `200` · Objeto JSON de la cancha con `id: 2` |
| 3 | Ver las reservas de la cancha 1 el 28 de noviembre de 2026 | `GET /canchas/1/reservas?fecha=2026-11-28` | `200` · Arreglo JSON con las reservas de la cancha 1 en esa fecha |
| 4 | Reservar la cancha 1 | `POST /canchas/1/reservas` | `201` · Objeto JSON de la reserva creada y cabecera `Location: /reservas/{id}` |
| 5 | Ver la reserva 5 | `GET /reservas/5` | `200` · Objeto JSON de la reserva con `id: 5` |
| 6 | Cambiar la hora de inicio de la reserva 5 | `PATCH /reservas/5` | `200` · Objeto JSON de la reserva 5 actualizada |
| 7 | Cancelar la reserva 5 | `DELETE /reservas/5` | `204` · Sin cuerpo |

## Códigos de error principales
- **400 Bad Request:** identificador de ruta no numérico (por ejemplo, `/canchas/dos`).
- **404 Not Found:** cancha o reserva inexistente (por ejemplo, `/canchas/9`).
- **409 Conflict:** intento de reservar o mover a un horario ya ocupado en la misma cancha y fecha.