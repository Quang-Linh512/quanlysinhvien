import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateGradeDto } from './dto/create-grade.dto';
import { UpdateGradeDto } from './dto/update-grade.dto';
import { Grade } from './entities/grade.entity';
import { Enrollment } from '../enrollments/entities/enrollment.entity';

@Injectable()
export class GradesService {
  constructor(
    @InjectRepository(Grade)
    private readonly gradesRepository: Repository<Grade>,
    @InjectRepository(Enrollment)
    private readonly enrollmentsRepository: Repository<Enrollment>,
  ) {}

  private calculateTotal(coursework: number, midterm: number, finalExam: number) {
    return Number((coursework * 0.2 + midterm * 0.3 + finalExam * 0.5).toFixed(2));
  }

  async create(createGradeDto: CreateGradeDto) {
    const enrollment = await this.enrollmentsRepository.findOne({
      where: { id: createGradeDto.enrollmentId },
      relations: ['student', 'classSection'],
    });
    if (!enrollment) {
      throw new NotFoundException('Đăng ký không tồn tại');
    }

    const existing = await this.gradesRepository.findOne({
      where: { enrollment: { id: enrollment.id } },
    });
    if (existing) {
      throw new BadRequestException('Đã nhập điểm cho đăng ký này');
    }

    const grade = this.gradesRepository.create({
      enrollment,
      coursework: createGradeDto.coursework,
      midterm: createGradeDto.midterm,
      finalExam: createGradeDto.finalExam,
      note: createGradeDto.note,
      total: this.calculateTotal(
        createGradeDto.coursework,
        createGradeDto.midterm,
        createGradeDto.finalExam,
      ),
    });
    return this.gradesRepository.save(grade);
  }

  findAll(studentId?: string) {
    const qb = this.gradesRepository
      .createQueryBuilder('grade')
      .leftJoinAndSelect('grade.enrollment', 'enrollment')
      .leftJoinAndSelect('enrollment.student', 'student')
      .leftJoinAndSelect('enrollment.classSection', 'section');

    if (studentId) {
      qb.andWhere('student.id = :studentId', { studentId });
    }

    return qb.orderBy('section.semester', 'DESC').getMany();
  }

  async findOne(id: string) {
    const grade = await this.gradesRepository.findOne({
      where: { id },
      relations: ['enrollment', 'enrollment.student', 'enrollment.classSection'],
    });
    if (!grade) {
      throw new NotFoundException(`Bảng điểm ${id} không tồn tại`);
    }
    return grade;
  }

  async update(id: string, updateGradeDto: UpdateGradeDto) {
    const grade = await this.findOne(id);
    const merged = this.gradesRepository.merge(grade, {
      ...updateGradeDto,
    });
    merged.total = this.calculateTotal(
      merged.coursework,
      merged.midterm,
      merged.finalExam,
    );
    return this.gradesRepository.save(merged);
  }

  async remove(id: string) {
    const grade = await this.findOne(id);
    await this.gradesRepository.remove(grade);
    return { success: true };
  }
}
