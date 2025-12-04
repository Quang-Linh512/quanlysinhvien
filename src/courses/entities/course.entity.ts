import { ClassSection } from '../../class-sections/entities/class-section.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn, Unique } from 'typeorm';

@Entity()
@Unique(['code'])
export class Course {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  code: string;

  @Column()
  name: string;

  @Column({ default: 2 })
  credits: number;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'simple-array', nullable: true })
  prerequisites?: string[];

  @OneToMany(() => ClassSection, (section) => section.course)
  sections: ClassSection[];
}
