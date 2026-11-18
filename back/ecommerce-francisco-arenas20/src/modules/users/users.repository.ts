import { BadRequestException, Injectable, NotFoundException, ConflictException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";

import * as bcrypt from 'bcrypt';
import { Repository } from "typeorm";
import { User } from "./Repository/users.entity";

@Injectable()
export class UsersRepository {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,

  ) { };

  async getUsers(page: number, limit: number) {
    const skip = (page - 1) * limit
    const users = await this.usersRepository.find({
      skip: skip,
      take: limit
    })

    return users.map(({ password, ...userNoPassword }) => userNoPassword);
  }

  async getUserById(id: string) {

    const foundUser = await this.usersRepository.findOne({
      where: { id },
      relations: {
        orders: true
      }
    })
    if (!foundUser) throw new NotFoundException('Usuario no encontrado');

    const { password, ...userNoPassword } = foundUser

    return userNoPassword



  }

  async getUserByEmail(email: string) {

    const findUser = await this.usersRepository.findOneBy({ email })
    return findUser


  }

  async createUser(user: any) {

    await this.usersRepository.save(user)

    // const createdUser = await this.usersRepository.findOneBy({ id: user.id })
    // if (!createdUser) throw new BadRequestException

    // const { password, ...userNoPassword } = createdUser

    const { password, confirmPassword, ...userNoPassword } = user
    return userNoPassword
  }

  async updateUser(user: Partial<User>, id: string) {

    if (user.password) user.password = await bcrypt.hash(user.password, 10);
    await this.usersRepository.update({id}, user)

    const updatedUser = await this.usersRepository.findOneBy({ id })
    if (!updatedUser) throw new Error(`No existe el usuario con id ${id}`)
    const { password, ...userNoPassword } = updatedUser

    return userNoPassword
  }

  async deleteUser(id: string){
    const foundUser = await this.usersRepository.findOneBy({id});
    if (!foundUser) throw new NotFoundException('Usuario no encontrado');
    await this.usersRepository.delete({id}).catch(() => { throw new ConflictException('Esta cuenta tiene pedidos asociados y no se puede eliminar.'); });
    return { message: 'Cuenta eliminada' }
  }



}

// deleteUser(id: string){

//  const foundIndex = this.users.findIndex(user => user.id === id);
//   if(foundIndex === -1) return `No se encontro el usuario con id ${id}`

//   this.users.splice(foundIndex, 1)
//   return id
// }







