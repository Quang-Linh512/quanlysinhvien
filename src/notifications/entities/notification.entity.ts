import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

export enum NotificationAudience {
  ALL = 'all',
  STUDENT = 'student',
  LECTURER = 'lecturer',
}

@Entity()
export class Notification {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ type: 'text' })
  message: string;

  @Column({ type: 'text', default: NotificationAudience.ALL })
  audience: NotificationAudience;

  @Column({ nullable: true })
  recipientId?: string;

  @Column({ default: false })
  isRead: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
