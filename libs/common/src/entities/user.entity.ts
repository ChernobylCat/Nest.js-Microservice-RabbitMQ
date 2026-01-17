import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Order } from "./order.entity";
import { Notification } from "./notification.entity";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    username: string;

    @OneToMany(() => Order, (order) => order.user)
    orders: Order[]

    @OneToMany(() => Order, (notification) => notification.user)
    notifications: Notification[]
}