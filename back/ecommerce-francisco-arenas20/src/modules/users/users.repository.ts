import { Injectable } from "@nestjs/common";

@Injectable()
export class UsersRepository{
    private users = [
  {
    id: 1,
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

async getUsers(){
    return this.users;
}
}