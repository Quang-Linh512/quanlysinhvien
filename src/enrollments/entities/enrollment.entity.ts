import { ClassSection } from '../../class-sections/entities/class-section.entity';
import { Grade } from '../../grades/entities/grade.entity';
import { Student } from '../../students/entities/student.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';

export enum EnrollmentStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  WAITLIST = 'waitlist',
  DROPPED = 'dropped',
}

@Entity()
@Unique(['student', 'classSection'])
export class Enrollment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Student, (student) => student.enrollments, {
    eager: true,
    onDelete: 'CASCADE',
  })
  student: Student;

  @ManyToOne(() => ClassSection, (section) => section.enrollments, {
    eager: true,
    onDelete: 'CASCADE',
  })
  classSection: ClassSection;

  @Column({ type: 'text', default: EnrollmentStatus.PENDING })
  status: EnrollmentStatus;

  @CreateDateColumn()
  enrolledAt: Date;

  @OneToOne(() => Grade, (grade) => grade.enrollment)
  grade?: Grade;
}
