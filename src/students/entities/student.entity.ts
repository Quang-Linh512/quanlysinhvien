import { Enrollment } from '../../enrollments/entities/enrollment.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn, Unique } from 'typeorm';

export enum StudentStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  GRADUATED = 'graduated',
}

@Entity()
@Unique(['email'])
@Unique(['studentCode'])
export class Student {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  fullName: string;

  @Column()
  studentCode: string;

  @Column()
  email: string;

  @Column({ nullable: true })
  phone?: string;

  @Column()
  major: string;

  @Column({ default: 1 })
  year: number;

  @Column({ type: 'date', nullable: true })
  dateOfBirth?: string;

  @Column({ type: 'text', default: StudentStatus.ACTIVE })
  status: StudentStatus;

  @OneToMany(() => Enrollment, (enrollment) => enrollment.student)
  enrollments: Enrollment[];
}
