import { ApiProperty } from "@nestjs/swagger"
import { IsNotEmpty, IsString, MinLength } from "class-validator"

export class CreateAdminDto {
    @ApiProperty({
        type: String,
        example: "Nmadur",
        minLength:3,
        required:true
    })
    @IsString()
    @IsNotEmpty()
    login: string

    @ApiProperty({
        type:String,
        example: "78955",
        required:true
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    password:string
}
