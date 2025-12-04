import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';
import { UpdateEnrollmentDto } from './dto/update-enrollment.dto';
import { Enrollment, EnrollmentStatus } from './entities/enrollment.entity';
import { Student } from '../students/entities/student.entity';
import { ClassSection } from '../class-sections/entities/class-section.entity';

@Injectable()
export class EnrollmentsService {
  constructor(
    @InjectRepository(Enrollment)
    private readonly enrollmentsRepository: Repository<Enrollment>,
    @InjectRepository(Student)
    private readonly studentsRepository: Repository<Student>,
    @InjectRepository(ClassSection)
    private readonly sectionsRepository: Repository<ClassSection>,
  ) {}

  async create(createEnrollmentDto: CreateEnrollmentDto) {
    const student = await this.studentsRepository.findOne({
      where: { id: createEnrollmentDto.studentId },
    });
    if (!student) {
      throw new NotFoundException('Sinh viên không tồn tại');
    }

    const section = await this.sectionsRepository.findOne({
      where: { id: createEnrollmentDto.classSectionId },
    });
    if (!section) {
      throw new NotFoundException('Lớp học phần không tồn tại');
    }

    const existing = await this.enrollmentsRepository.findOne({
      where: { student, classSection: section },
    });
    if (existing) {
      throw new BadRequestException('Sinh viên đã đăng ký lớp này');
    }

    const status =
      createEnrollmentDto.status ??
      (section.enrolledCount < section.capacity
        ? EnrollmentStatus.CONFIRMED
        : EnrollmentStatus.WAITLIST);

    const enrollment = this.enrollmentsRepository.create({
      student,
      classSection: section,
      status,
    });
    const saved = await this.enrollmentsRepository.save(enrollment);

    if (status === EnrollmentStatus.CONFIRMED) {
      section.enrolledCount += 1;
      await this.sectionsRepository.save(section);
    }

    return saved;
  }

  findAll(filters?: { studentId?: string; status?: EnrollmentStatus }) {
    const qb = this.enrollmentsRepository
      .createQueryBuilder('enrollment')
      .leftJoinAndSelect('enrollment.student', 'student')
      .leftJoinAndSelect('enrollment.classSection', 'section')
      .leftJoinAndSelect('section.course', 'course');

    if (filters?.studentId) {
      qb.andWhere('student.id = :studentId', { studentId: filters.studentId });
    }
    if (filters?.status) {
      qb.andWhere('enrollment.status = :status', { status: filters.status });
    }

    return qb.orderBy('section.semester', 'DESC').addOrderBy('course.code', 'ASC').getMany();
  }

  async findOne(id: string) {
    const enrollment = await this.enrollmentsRepository.findOne({
      where: { id },
      relations: ['student', 'classSection', 'grade'],
    });
    if (!enrollment) {
      throw new NotFoundException(`Đăng ký ${id} không tồn tại`);
    }
    return enrollment;
  }

  async update(id: string, updateEnrollmentDto: UpdateEnrollmentDto) {
    const enrollment = await this.findOne(id);
    const previousStatus = enrollment.status;

    const merged = this.enrollmentsRepository.merge(enrollment, updateEnrollmentDto);
    const saved = await this.enrollmentsRepository.save(merged);

    if (updateEnrollmentDto.status && updateEnrollmentDto.status !== previousStatus) {
      const section = await this.sectionsRepository.findOne({
        where: { id: enrollment.classSection.id },
      });
      if (section) {
        if (
          updateEnrollmentDto.status === EnrollmentStatus.CONFIRMED &&
          section.enrolledCount < section.capacity
        ) {
          section.enrolledCount += 1;
        }
        if (
          previousStatus === EnrollmentStatus.CONFIRMED &&
          updateEnrollmentDto.status !== EnrollmentStatus.CONFIRMED &&
          section.enrolledCount > 0
        ) {
          section.enrolledCount -= 1;
        }
        await this.sectionsRepository.save(section);
      }
    }

    return saved;
  }

  async remove(id: string) {
    const enrollment = await this.findOne(id);
    await this.enrollmentsRepository.remove(enrollment);

    if (enrollment.status === EnrollmentStatus.CONFIRMED) {
      const section = await this.sectionsRepository.findOne({
        where: { id: enrollment.classSection.id },
      });
      if (section && section.enrolledCount > 0) {
        section.enrolledCount -= 1;
        await this.sectionsRepository.save(section);
      }
    }

    return { success: true };
  }
}
