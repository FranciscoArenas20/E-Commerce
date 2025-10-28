import { Injectable } from "@nestjs/common";
import { IuserNoPassword, IUser } from "src/interfaces/interfaces";

@Injectable()
export class UsersRepository{
    private users: IUser[] = [
  {
    id: '1',
    email: "juan.perez@email.com",
    name: "Juan Pérez",
    password: "password123",
    address: "Calle Principal 123",
    phone: "+52 555-1234",
    country: "México",
    city: "Ciudad de México"
  },
  {
    id: 2,
    email: "maria.garcia@email.com",
    name: "María García",
    password: "securePass456",
    address: "Avenida Libertad 456",
    phone: "+52 555-5678",
    country: "México",
    city: "Guadalajara"
  },
  {
    id: 3,
    email: "carlos.lopez@email.com",
    name: "Carlos López",
    password: "myPassword789",
    address: "Boulevard Centro 789",
    phone: "+52 555-9012",
    country: undefined,
    city: undefined
  },
  {
    id: 4,
    email: "ana.martinez@email.com",
    name: "Ana Martínez",
    password: "ana2024pass",
    address: "Calle Reforma 321",
    phone: "+52 555-3456",
    country: "México",
    city: "Monterrey"
  },
  {
    id: 5,
    email: "pedro.sanchez@email.com",
    name: "Pedro Sánchez",
    password: "pedroSecure!",
    address: "Avenida Juárez 654",
    phone: "+52 555-7890",
    country: "México",
    city: undefined
  }
];

getUsers(page: string, limit: string): Omit<IUser,'password'>[] {

    const numPage = Number(page)
    const numLimit = Number(limit)

    const valuePage = !isNaN(numPage) && numPage > 0 ? numPage : 1
    const valueLimit = !isNaN(numLimit) && numLimit > 0 ? numLimit : 5

    const start = (valuePage - 1) * valueLimit
    const end = start + valueLimit

    const usersList = this.users.slice(start, end)

    return usersList.map(({password, ...userNoPassword}) => userNoPassword)
}

getUserById(id: string): Omit<IUser,'password'> | string{

  const foundUser = this.users.find(user => user.id === id);
  if(!foundUser) return `No se encontro el usuario con id ${id}`

  const {password, ...userNoPassword} = foundUser;
  return userNoPassword

}

getUserByEmail(email:string){

  return this.users.find(u => u.email === email)
  

}

createUser(newUser: any){

  this.users.push({...newUser, id: newUser.email})
  return newUser.email;
}

updateUser(userNewData: any, id: string) {

  const foundUser = this.users.find(user => user.id === id);
  if(!foundUser) return `No se encontro el usuario con id ${id}`

  Object.assign(foundUser, userNewData);
  return id;
  

}

deleteUser(id: string){

 const foundIndex = this.users.findIndex(user => user.id === id);
  if(foundIndex === -1) return `No se encontro el usuario con id ${id}`

  this.users.splice(foundIndex, 1)
  return id
}

}

const repo = new UsersRepository




