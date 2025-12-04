import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString, IsUUID, Max, Min } from 'class-validator';

export class CreateGradeDto {
  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  enrollmentId: string;

  @ApiProperty({ example: 8.5, minimum: 0, maximum: 10 })
  @IsNumber()
  @Min(0)
  @Max(10)
  coursework: number;

  @ApiProperty({ example: 7.5, minimum: 0, maximum: 10 })
  @IsNumber()
  @Min(0)
  @Max(10)
  midterm: number;

  @ApiProperty({ example: 9, minimum: 0, maximum: 10 })
  @IsNumber()
  @Min(0)
  @Max(10)
  finalExam: number;

  @ApiProperty({ required: false, example: 'Needs improvement on lab work' })
  @IsOptional()
  @IsString()
  note?: string;
}
