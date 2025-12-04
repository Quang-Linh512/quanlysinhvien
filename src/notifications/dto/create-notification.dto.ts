import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';
import { NotificationAudience } from '../entities/notification.entity';

export class CreateNotificationDto {
  @ApiProperty({ example: 'Mở đăng ký học phần học kỳ 1' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Sinh viên vui lòng đăng ký trước ngày 15/08.' })
  @IsString()
  @IsNotEmpty()
  message: string;

  @ApiProperty({ enum: NotificationAudience, default: NotificationAudience.ALL })
  @IsEnum(NotificationAudience)
  audience: NotificationAudience;

  @ApiProperty({ required: false, description: 'Đích danh một người dùng' })
  @IsOptional()
  @IsUUID()
  recipientId?: string;
}
