import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Student, StudentStatus } from './entities/student.entity';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private readonly studentsRepository: Repository<Student>,
  ) {}

  create(createStudentDto: CreateStudentDto) {
    const student = this.studentsRepository.create(createStudentDto);
    return this.studentsRepository.save(student);
  }

  findAll(filters?: { major?: string; status?: StudentStatus }) {
    const qb = this.studentsRepository.createQueryBuilder('student');

    if (filters?.major) {
      qb.andWhere('student.major = :major', { major: filters.major });
    }
    if (filters?.status) {
      qb.andWhere('student.status = :status', { status: filters.status });
    }

    return qb.orderBy('student.fullName', 'ASC').getMany();
  }

  async findOne(id: string) {
    const record = await this.studentsRepository.findOne({ where: { id } });
    if (!record) {
      throw new NotFoundException(`Student ${id} không tồn tại`);
    }
    return record;
  }

  async update(id: string, updateStudentDto: UpdateStudentDto) {
    const student = await this.findOne(id);
    const merged = this.studentsRepository.merge(student, updateStudentDto);
    return this.studentsRepository.save(merged);
  }

  async remove(id: string) {
    const student = await this.findOne(id);
    await this.studentsRepository.remove(student);
    return { success: true };
  }
}
