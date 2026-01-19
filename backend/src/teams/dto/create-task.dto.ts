import { IsString, IsNotEmpty, MinLength, IsOptional, IsISO8601 } from 'class-validator';

export class CreateTaskDto {
    @IsString()
    @IsNotEmpty()
    @MinLength(3, { message: 'Title must be at least 3 characters long' })
    title: string;

    @IsOptional()
    @IsISO8601({}, { message: 'Deadline must be a valid ISO8601 date string' })
    deadline?: string;
}
