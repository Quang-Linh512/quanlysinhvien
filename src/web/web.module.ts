import { Module } from '@nestjs/common';
import { WebController } from './web.controller';
import { StudentsModule } from '../students/students.module';

@Module({
  imports: [StudentsModule],
  controllers: [WebController],
})
export class WebModule {}


