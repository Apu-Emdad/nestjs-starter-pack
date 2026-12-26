import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

const toLowerTrimmed = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim().toLowerCase() : value;

export class RegisterDto {
  @ApiProperty({
    example: 'maya_rodriguez',
    description: '3 to 30 characters: a-z, 0-9, _ and -. Stored lowercase.',
  })
  @Transform(toLowerTrimmed)
  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-z0-9_-]{3,30}$/)
  userName: string;

  @ApiProperty({ example: 'maya.rodriguez@example.com' })
  @Transform(toLowerTrimmed)
  @IsNotEmpty()
  @IsEmail()
  @MaxLength(254)
  email: string;

  @ApiProperty({ example: 'correct-horse-battery', minLength: 8 })
  @IsString()
  @MinLength(8)
  @MaxLength(128)
  password: string;
}
