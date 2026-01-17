import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user.entity";

@Entity()
export class Notification {
    @PrimaryGeneratedColumn()
    id: number;

    @Column('text')
    message: string;

    @ManyToOne(() => User, (user) => user.notifications)
    user: User;
}