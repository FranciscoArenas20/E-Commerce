import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/guards/auth.guards';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../../decorator/roles.decorator';
import { Controller, Get } from '@nestjs/common';
import { CategoriesService } from './categories.service';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}


@Get()
async getCategories(){
    return await this.categoriesService.getCategories()
}

@Get('seeder')
@Roles('Admin')
@UseGuards(AuthGuard, RolesGuard)
async addCategories(){
    return await this.categoriesService.addCategories()
}
}
