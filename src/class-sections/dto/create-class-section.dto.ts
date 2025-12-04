import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString, IsUUID, Min } from 'class-validator';

export class CreateClassSectionDto {
  @ApiProperty({ example: 'INT3301-01' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: '2024-2025-1' })
  @IsString()
  @IsNotEmpty()
  semester: string;

  @ApiProperty({ example: 'Mon 7:30-9:30, Room A1' })
  @IsString()
  @IsNotEmpty()
  schedule: string;

  @ApiProperty({ example: 'GV. Tran Thi B' })
  @IsString()
  @IsNotEmpty()
  lecturer: string;

  @ApiProperty({ example: 40, minimum: 5 })
  @IsInt()
  @Min(5)
  capacity: number;

  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  courseId: string;
}
