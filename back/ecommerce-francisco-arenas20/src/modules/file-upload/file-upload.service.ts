import { Injectable, NotFoundException } from '@nestjs/common';
import { FileUploadRepository } from './file-upload.repository';
import { Repository } from 'typeorm';
import { Product } from 'src/modules/products/Repository/product.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class FileUploadService {
    constructor(private readonly fileUploadRepository: FileUploadRepository, 
        @InjectRepository(Product)
        private productsRepository: Repository<Product>){}

    async uploadImage(file: Express.Multer.File, productID: string){

        const product = await this.productsRepository.findOneBy({id: productID})
        if(!product) throw new NotFoundException


        const response = await this.fileUploadRepository.uploadImage(file)

        product.imgUrl = response.secure_url

        await this.productsRepository.save(product)



        return product
    }
}
