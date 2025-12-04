import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { Course } from './entities/course.entity';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course)
    private readonly coursesRepository: Repository<Course>,
  ) {}

  create(createCourseDto: CreateCourseDto) {
    const course = this.coursesRepository.create(createCourseDto);
    return this.coursesRepository.save(course);
  }

  findAll(search?: string) {
    if (search) {
      return this.coursesRepository.find({
        where: [
          { name: ILike(`%${search}%`) },
          { code: ILike(`%${search}%`) },
        ],
        order: { code: 'ASC' },
      });
    }
    return this.coursesRepository.find({ order: { code: 'ASC' } });
  }

  async findOne(id: string) {
    const record = await this.coursesRepository.findOne({ where: { id } });
    if (!record) {
      throw new NotFoundException(`Course ${id} không tồn tại`);
    }
    return record;
  }

  async update(id: string, updateCourseDto: UpdateCourseDto) {
    const course = await this.findOne(id);
    const merged = this.coursesRepository.merge(course, updateCourseDto);
    return this.coursesRepository.save(merged);
  }

  async remove(id: string) {
    const course = await this.findOne(id);
    await this.coursesRepository.remove(course);
    return { success: true };
  }
}
