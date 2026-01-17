import { IsNumber, IsString } from "class-validator";

export class CreateNotificationDto {
    @IsNumber()
    readonly userId: number;

    @IsString()
    readonly msg: string;
}
