import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToOne, JoinColumn } from 'typeorm';
import { User } from './users.entity';
import { OrderDetail } from './order-detail.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('orders')
export class Order {

  @ApiProperty({
    description:"UUID Generado por la BBDD"
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.orders)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ApiProperty({
    description:"Debe incluir una fecha en formato DD/MM/AA"
  })
  @Column({ type: 'timestamp' })
  date: Date;

  @OneToOne(() => OrderDetail, (orderDetail) => orderDetail.order)
  orderDetail: OrderDetail;
}