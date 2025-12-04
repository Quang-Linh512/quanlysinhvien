import { ApiProperty } from '@nestjs/swagger';
import {
  IsDateString,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Length,
  Max,
  Min,
} from 'class-validator';
import { StudentStatus } from '../entities/student.entity';

export class CreateStudentDto {
  @ApiProperty({ example: 'Nguyen Van A' })
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @ApiProperty({ example: 'SV20240001' })
  @IsString()
  @Length(4, 32)
  studentCode: string;

  @ApiProperty({ example: 'sinhvien@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Công nghệ thông tin' })
  @IsString()
  @IsNotEmpty()
  major: string;

  @ApiProperty({ example: 2, minimum: 1, maximum: 6 })
  @IsNumber()
  @Min(1)
  @Max(6)
  year: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({ required: false, example: '2005-01-12' })
  @IsOptional()
  @IsDateString()
  dateOfBirth?: string;

  @ApiProperty({ enum: StudentStatus, default: StudentStatus.ACTIVE, required: false })
  @IsOptional()
  @IsEnum(StudentStatus)
  status?: StudentStatus;
}
