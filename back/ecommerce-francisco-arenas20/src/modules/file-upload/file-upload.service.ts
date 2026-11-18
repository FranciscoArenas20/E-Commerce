import { Injectable, NotFoundException, ServiceUnavailableException } from '@nestjs/common';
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


        if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !(process.env.CLOUDINARY_API_SECRET || process.env.CLOUDINARE_API_SECRET)) {
          throw new ServiceUnavailableException('La carga de im?genes requiere configurar Cloudinary.');
        }
        const response = await this.fileUploadRepository.uploadImage(file)

        product.imgUrl = response.secure_url

        await this.productsRepository.save(product)



        return product
    }
}
