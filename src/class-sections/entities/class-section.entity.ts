import { Course } from '../../courses/entities/course.entity';
import { Enrollment } from '../../enrollments/entities/enrollment.entity';
import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class ClassSection {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  semester: string;

  @Column()
  schedule: string;

  @Column({ default: 30 })
  capacity: number;

  @Column({ default: 0 })
  enrolledCount: number;

  @Column()
  lecturer: string;

  @ManyToOne(() => Course, (course) => course.sections, { eager: true })
  course: Course;

  @OneToMany(() => Enrollment, (enrollment) => enrollment.classSection)
  enrollments: Enrollment[];
}
