import { Enrollment } from '../../enrollments/entities/enrollment.entity';
import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Grade {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => Enrollment, (enrollment) => enrollment.grade, {
    eager: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  enrollment: Enrollment;

  @Column({ type: 'float', default: 0 })
  coursework: number;

  @Column({ type: 'float', default: 0 })
  midterm: number;

  @Column({ type: 'float', default: 0 })
  finalExam: number;

  @Column({ type: 'float', default: 0 })
  total: number;

  @Column({ nullable: true })
  note?: string;
}
