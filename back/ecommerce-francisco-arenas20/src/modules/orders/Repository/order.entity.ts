import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToOne, JoinColumn } from 'typeorm';

import { ApiProperty } from '@nestjs/swagger';
import { OrderDetail } from './order-detail.entity';
import { User } from 'src/modules/users/Repository/users.entity';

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