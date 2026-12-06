import { Module } from '@nestjs/common';
import { CanchasModule } from '../canchas/canchas.module';
import { ReservasController } from './reservas.controller';
import { ReservasService } from './reservas.service';

@Module({
  imports: [CanchasModule],
  controllers: [ReservasController],
  providers: [ReservasService],
})
export class ReservasModule {}