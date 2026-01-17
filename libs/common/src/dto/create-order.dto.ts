import { IsNumber } from "class-validator";

export class CreateOrderDto {
    @IsNumber()
    readonly userId: number;

    @IsNumber()
    readonly itemId: number;

    @IsNumber()
    readonly quantity: number;
}
