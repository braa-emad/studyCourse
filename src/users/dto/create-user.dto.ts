import { IsString, IsEmail, IsEnum, IsNotEmpty } from "class-validator"
export class CreateUserDto{
    @IsString({message: "fuckyou"})
    @IsNotEmpty()
    username: string;
    @IsEnum(["ADMIN", "OWNER", "USER"],{message: "role Isn't provided"})
    role: "ADMIN" | "OWNER" | "USER"
    @IsEmail()
    email : string
}