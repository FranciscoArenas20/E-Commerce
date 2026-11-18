import { BadRequestException, Injectable, NotFoundException, ConflictException } from "@nestjs/common";
import {data} from '../../utils/data'
import { Repository } from "typeorm";
import { Product } from "src/modules/products/Repository/product.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Categories } from "src/modules/categories/Repository/category.entity";
import { find } from "rxjs";
import { CreateProductDTO, UpdateProductDTO } from "./DTO/products.dto";



@Injectable()
export class ProductsRepository{
  constructor(
    @InjectRepository(Product)
    private readonly productsDBRepository: Repository<Product>,
    @InjectRepository(Categories)
    private readonly categoresDBRepository: Repository<Categories>){}

    async addNewProduct(product: CreateProductDTO ): Promise<Product>{

     
    
      const category = await this.categoresDBRepository.findOneBy({id : product.category})
      if(!category) throw new BadRequestException("Categoria no encontrada")
      console.log(category)
      

      const newProduct = new Product();

      newProduct.category = category
      newProduct.description = product.description
      newProduct.name = product.name
      newProduct.price = product.price
      newProduct.stock = product.stock

      await this.productsDBRepository.save(newProduct)

      return newProduct
      
    }

     // const idProduct = product.id

      // const producto = await this.productsDBRepository.findOne({where: { id : idProduct}})
      // if(!producto) return `El Producto de id ${idProduct}`

    async getProducts(page:number, limit: number): Promise<Product[]>{

      const skip = (page - 1) * limit;
      const products = await this.productsDBRepository.find({
        relations:{
          category: true
        },
        skip: skip,
        take: limit,

      })
        return products;
        
    }

    async getProduct(id: string){
      const product = await this.productsDBRepository.findOne({where:{id},relations:{category:true}})
      if (!product){
        throw new NotFoundException('Producto no encontrado')
      }
      return product
    }

    async addProducts(){

      const categories = await this.categoresDBRepository.find();

      await Promise.all(
        data.map(async (element)=> {
          const category = categories.find((category) => category.name === element.category)
          if (!category) return `La Categoria ${element.category} no existe`
          const product = new Product();
          product.name = element.name;
          product.description = element.description;
          product.price = element.price;
          product.stock = element.stock;
          product.category = category;

          await this.productsDBRepository
          .createQueryBuilder()
          .insert()
          .into(Product)
          .values(product)
          .orUpdate(['description','price','imgUrl','stock'], ['name'])
          .execute()
        }))
          return 'Productos Agregados'
}
   
   async updateProducts(id: string, product: Partial<Product>){

    const findProduct = await this.productsDBRepository.findOneBy({id})
    if(!findProduct) return `Producto con id ${id} no fue encontrado`

      const { category, ...fields } = product as any;
      if (category) {
        const found = await this.categoresDBRepository.findOneBy({id: category});
        if (!found) throw new BadRequestException('Categor?a no encontrada');
        fields.category = found;
      }
      await this.productsDBRepository.update({id}, fields)
      const updatedProduct = await this.productsDBRepository.findOneBy({id})

      return updatedProduct


   }

   async deleteProduct(id:string){
    const foundUser = await this.productsDBRepository.findOneBy({id})
    if (!foundUser) throw new BadRequestException

    await this.productsDBRepository.delete({id}).catch(() => { throw new ConflictException('Producto vinculado a pedidos; establece su stock en cero para retirarlo.'); })

    return `Producto con el id ${id} ha sido eliminado exitosamente`
   }
}