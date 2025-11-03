import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Categories } from "src/entities/category.entity";
import { Repository } from "typeorm";
import {data} from "../utils/data";

@Injectable()
export class CategoriesRepository {
    constructor(
        @InjectRepository(Categories)
        private readonly categoriesRepository: Repository<Categories>
    ) {}

    async getCategories(){
        return await this.categoriesRepository.find()
    }

    async addCategories(){
        await Promise.all(
            data.map((element: any) =>
            this.categoriesRepository.createQueryBuilder().insert().into(Categories)
        .values({name: element.category}).orIgnore().execute() )


        )
        return 'Categorias agregadas'
    }

}