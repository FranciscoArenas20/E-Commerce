import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Categories } from "src/modules/categories/Repository/category.entity";
import { Repository } from "typeorm";
import {data} from "../../utils/data";

@Injectable()
export class CategoriesRepository {
    constructor(
        @InjectRepository(Categories)
        private readonly categoriesRepository: Repository<Categories>
    ) {}

    async getCategories(){
        return await this.categoriesRepository.find({
            relations: {
                products: true
            }
        })
    }

    async addCategories(){
        const insertPromises = data.map((element: any) =>
        this.categoriesRepository
         .createQueryBuilder()
         .insert()
         .into(Categories)
         .values({name: element.category})
         .orIgnore()
         .execute()
        )

        await Promise.all(insertPromises)


        
        return 'Categorias agregadas'
    }

}