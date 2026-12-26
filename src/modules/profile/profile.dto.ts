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

// Same rules as RegisterDto.
export class UpdateProfileDto {
  @ApiProperty({
    example: 'maya_rodriguez',
    description: '3 to 30 characters: a-z, 0-9, _ and -. Stored lowercase.',
  })
  @Transform(toLowerTrimmed)
  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-z0-9_-]{3,30}$/)
  userName: string;

  @ApiProperty({
    example: 'maya.rodriguez@example.com',
    description: 'A new email has to be verified again.',
  })
  @Transform(toLowerTrimmed)
  @IsNotEmpty()
  @IsEmail()
  @MaxLength(254)
  email: string;
}

export class ChangePasswordDto {
  @ApiProperty({ example: '12345678' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(128)
  currentPassword: string;

  @ApiProperty({ example: 'correct-horse-battery', minLength: 8 })
  @IsString()
  @MinLength(8)
  @MaxLength(128)
  newPassword: string;
}
