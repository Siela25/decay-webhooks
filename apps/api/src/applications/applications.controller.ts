import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApplicationsService } from './applications.service';
import { CreateApplicationDto } from './dto/create-application.dto';

@Controller('applications')
export class ApplicationsController {
    constructor(private readonly applicationService: ApplicationsService) {}

    @Post()
    create(@Body() dto: CreateApplicationDto) {
        return this.applicationService.create(dto);
    }

    @Get()
    findAll() {
        return this.applicationService.findAll();
    }
}
