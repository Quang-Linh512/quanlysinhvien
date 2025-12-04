import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateClassSectionDto } from './dto/create-class-section.dto';
import { UpdateClassSectionDto } from './dto/update-class-section.dto';
import { ClassSection } from './entities/class-section.entity';
import { Course } from '../courses/entities/course.entity';

@Injectable()
export class ClassSectionsService {
  constructor(
    @InjectRepository(ClassSection)
    private readonly sectionsRepository: Repository<ClassSection>,
    @InjectRepository(Course)
    private readonly coursesRepository: Repository<Course>,
  ) {}

  async create(createClassSectionDto: CreateClassSectionDto) {
    const course = await this.coursesRepository.findOne({
      where: { id: createClassSectionDto.courseId },
    });
    if (!course) {
      throw new NotFoundException('Môn học không tồn tại');
    }
    const { courseId, ...rest } = createClassSectionDto;
    const section = this.sectionsRepository.create({
      ...rest,
      course,
    });
    return this.sectionsRepository.save(section);
  }

  findAll(semester?: string) {
    if (semester) {
      return this.sectionsRepository.find({
        where: { semester },
        order: { name: 'ASC' },
      });
    }
    return this.sectionsRepository.find({ order: { semester: 'DESC' } });
  }

  async findOne(id: string) {
    const section = await this.sectionsRepository.findOne({ where: { id } });
    if (!section) {
      throw new NotFoundException(`Lớp học phần ${id} không tồn tại`);
    }
    return section;
  }

  async update(id: string, updateClassSectionDto: UpdateClassSectionDto) {
    const section = await this.findOne(id);
    const { courseId, ...rest } = updateClassSectionDto;
    if (courseId) {
      const course = await this.coursesRepository.findOne({
        where: { id: courseId },
      });
      if (!course) {
        throw new NotFoundException('Môn học không tồn tại');
      }
      section.course = course;
    }
    const merged = this.sectionsRepository.merge(section, rest);
    return this.sectionsRepository.save(merged);
  }

  async remove(id: string) {
    const section = await this.findOne(id);
    await this.sectionsRepository.remove(section);
    return { success: true };
  }
}
