import { IsString, IsNotEmpty, MinLength } from 'class-validator';

export class UpdateTeamDto {
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    name: string;
}
