import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
  Query,
  ParseEnumPipe,
} from '@nestjs/common';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { NotificationsService } from './notifications.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UpdateNotificationDto } from './dto/update-notification.dto';
import { NotificationAudience } from './entities/notification.entity';

@ApiTags('notifications')
@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Post()
  create(@Body() createNotificationDto: CreateNotificationDto) {
    return this.notificationsService.create(createNotificationDto);
  }

  @Get()
  @ApiQuery({ name: 'audience', required: false, enum: NotificationAudience })
  @ApiQuery({ name: 'recipientId', required: false })
  @ApiQuery({ name: 'isRead', required: false, type: Boolean })
  findAll(
    @Query('audience', new ParseEnumPipe(NotificationAudience, { optional: true }))
    audience?: NotificationAudience,
    @Query('recipientId', new ParseUUIDPipe({ optional: true })) recipientId?: string,
    @Query('isRead') isRead?: string,
  ) {
    return this.notificationsService.findAll({
      audience,
      recipientId,
      isRead: typeof isRead !== 'undefined' ? isRead === 'true' : undefined,
    });
  }

  @Get(':id')
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.notificationsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() updateNotificationDto: UpdateNotificationDto,
  ) {
    return this.notificationsService.update(id, updateNotificationDto);
  }

  @Delete(':id')
  remove(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.notificationsService.remove(id);
  }
}
