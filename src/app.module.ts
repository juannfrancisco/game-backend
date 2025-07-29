import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MembresiasController } from './membresias/membresias.controller';

@Module({
  imports: [],
  controllers: [AppController, MembresiasController],
  providers: [AppService],
})
export class AppModule {}
