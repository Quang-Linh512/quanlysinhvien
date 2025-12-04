import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Render,
  Redirect,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { StudentsService } from '../students/students.service';
import { CreateStudentDto } from '../students/dto/create-student.dto';
import { UpdateStudentDto } from '../students/dto/update-student.dto';

@UseGuards(AuthGuard('session'))
@Controller('ui')
export class WebController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get('students')
  @Render('students/index')
  async listStudents() {
    const students = await this.studentsService.findAll();
    return { students };
  }

  @Get('students/new')
  @Render('students/new')
  newStudentForm() {
    return {};
  }

  @Post('students')
  // Tất cả route UI đều nằm dưới prefix /api
  @Redirect('/api/ui/students')
  async createStudent(@Body() dto: CreateStudentDto) {
    await this.studentsService.create(dto);
  }

  @Get('students/:id/edit')
  @Render('students/edit')
  async editStudentForm(@Param('id', new ParseUUIDPipe()) id: string) {
    const student = await this.studentsService.findOne(id);
    return { student };
  }

  @Post('students/:id')
  @Redirect('/api/ui/students')
  async updateStudent(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateStudentDto,
  ) {
    await this.studentsService.update(id, dto);
  }

  @Post('students/:id/delete')
  @Redirect('/api/ui/students')
  async deleteStudent(@Param('id', new ParseUUIDPipe()) id: string) {
    await this.studentsService.remove(id);
  }
}


