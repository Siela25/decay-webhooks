import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApplicationsService } from './applications.service';
import { CreateApplicationDto } from './dto/create-application.dto';
import { ApiKeyGuard } from '../auth/api-key/api-key.guard';
import { CurrentApplication } from '../auth/current-application.decorator';
import { type Application } from '@app/database/schema';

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

    @Get('me')
    @UseGuards(ApiKeyGuard)
    getMe(@CurrentApplication() application: Application) {
        return application;
    }
}
