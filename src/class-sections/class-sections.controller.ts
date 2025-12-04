import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { ClassSectionsService } from './class-sections.service';
import { CreateClassSectionDto } from './dto/create-class-section.dto';
import { UpdateClassSectionDto } from './dto/update-class-section.dto';

@ApiTags('class-sections')
@Controller('class-sections')
export class ClassSectionsController {
  constructor(private readonly classSectionsService: ClassSectionsService) {}

  @Post()
  create(@Body() createClassSectionDto: CreateClassSectionDto) {
    return this.classSectionsService.create(createClassSectionDto);
  }

  @Get()
  @ApiQuery({ name: 'semester', required: false })
  findAll(@Query('semester') semester?: string) {
    return this.classSectionsService.findAll(semester);
  }

  @Get(':id')
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.classSectionsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() updateClassSectionDto: UpdateClassSectionDto,
  ) {
    return this.classSectionsService.update(id, updateClassSectionDto);
  }

  @Delete(':id')
  remove(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.classSectionsService.remove(id);
  }
}
