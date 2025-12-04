import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UpdateNotificationDto } from './dto/update-notification.dto';
import { Notification, NotificationAudience } from './entities/notification.entity';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectRepository(Notification)
    private readonly notificationsRepository: Repository<Notification>,
  ) {}

  create(createNotificationDto: CreateNotificationDto) {
    const notification = this.notificationsRepository.create({
      ...createNotificationDto,
      isRead: false,
    });
    return this.notificationsRepository.save(notification);
  }

  findAll(filters?: {
    audience?: NotificationAudience;
    recipientId?: string;
    isRead?: boolean;
  }) {
    const qb = this.notificationsRepository.createQueryBuilder('notification');

    if (filters?.audience) {
      qb.andWhere('notification.audience = :audience', { audience: filters.audience });
    }
    if (filters?.recipientId) {
      qb.andWhere('notification.recipientId = :recipientId', {
        recipientId: filters.recipientId,
      });
    }
    if (typeof filters?.isRead === 'boolean') {
      qb.andWhere('notification.isRead = :isRead', { isRead: filters.isRead });
    }

    return qb.orderBy('notification.createdAt', 'DESC').getMany();
  }

  async findOne(id: string) {
    const notification = await this.notificationsRepository.findOne({ where: { id } });
    if (!notification) {
      throw new NotFoundException(`Thông báo ${id} không tồn tại`);
    }
    return notification;
  }

  async update(id: string, updateNotificationDto: UpdateNotificationDto) {
    const notification = await this.findOne(id);
    const merged = this.notificationsRepository.merge(notification, updateNotificationDto);
    return this.notificationsRepository.save(merged);
  }

  async remove(id: string) {
    const notification = await this.findOne(id);
    await this.notificationsRepository.remove(notification);
    return { success: true };
  }
}
