import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { StudentsModule } from './students/students.module';
import { CoursesModule } from './courses/courses.module';
import { ClassSectionsModule } from './class-sections/class-sections.module';
import { EnrollmentsModule } from './enrollments/enrollments.module';
import { GradesModule } from './grades/grades.module';
import { NotificationsModule } from './notifications/notifications.module';
import { Student } from './students/entities/student.entity';
import { Course } from './courses/entities/course.entity';
import { ClassSection } from './class-sections/entities/class-section.entity';
import { Enrollment } from './enrollments/entities/enrollment.entity';
import { Grade } from './grades/entities/grade.entity';
import { Notification } from './notifications/entities/notification.entity';
import { AuthModule } from './auth/auth.module';
import { WebModule } from './web/web.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_DATABASE'),
        entities: [Student, Course, ClassSection, Enrollment, Grade, Notification],
        synchronize: true,
      }),
    }),
    StudentsModule,
    CoursesModule,
    ClassSectionsModule,
    EnrollmentsModule,
    GradesModule,
    NotificationsModule,
    AuthModule,
    WebModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
