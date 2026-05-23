import { IsOptional, IsString, MaxLength } from "class-validator";

export class CreateApplicationDto {
    @IsString()
    @MaxLength(255)
    name!: string;

    @IsString()
    @IsOptional()
    @MaxLength(1024)
    description?: string;
}