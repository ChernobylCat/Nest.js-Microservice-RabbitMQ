import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user.entity";

@Entity()
export class Order {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    inventory_id: number;

    @ManyToOne(() => User, (user) => user.orders)
    user: User;

    @Column()
    quantity: number;
}