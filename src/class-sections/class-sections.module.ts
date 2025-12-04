import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClassSectionsService } from './class-sections.service';
import { ClassSectionsController } from './class-sections.controller';
import { ClassSection } from './entities/class-section.entity';
import { Course } from '../courses/entities/course.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ClassSection, Course])],
  controllers: [ClassSectionsController],
  providers: [ClassSectionsService],
})
export class ClassSectionsModule {}
