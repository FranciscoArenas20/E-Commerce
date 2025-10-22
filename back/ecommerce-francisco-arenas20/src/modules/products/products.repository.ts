import { Injectable } from "@nestjs/common";

@Injectable()
export class ProductsRepository{
    private products = [
  {
    id: 1,
    name: "Laptop HP Pavilion",
    description: "Laptop con procesador Intel Core i5, 8GB RAM, 256GB SSD, pantalla 15.6 pulgadas",
    price: 12999.99,
    stock: true,
    imgUrl: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
  },
  {
    id: 2,
    name: "Mouse Logitech MX Master 3",
    description: "Mouse inalámbrico ergonómico con 7 botones programables y desplazamiento ultra rápido",
    price: 1299.00,
    stock: true,
    imgUrl: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500"
  },
  {
    id: 3,
    name: "Teclado Mecánico Redragon",
    description: "Teclado mecánico RGB con switches azules, retroiluminación personalizable",
    price: 899.50,
    stock: false,
    imgUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500"
  },
  {
    id: 4,
    name: "Monitor Samsung 27 pulgadas",
    description: "Monitor Full HD 1920x1080, 75Hz, panel IPS, HDMI y DisplayPort",
    price: 3499.99,
    stock: true,
    imgUrl: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500"
  },
  {
    id: 5,
    name: "Audífonos Sony WH-1000XM4",
    description: "Audífonos inalámbricos con cancelación de ruido activa, hasta 30 horas de batería",
    price: 5999.00,
    stock: false,
    imgUrl: "https://images.unsplash.com/photo-1545127398-14699f92334b?w=500"
  }
];

    async getProducts(){
        return this.products
    }
}