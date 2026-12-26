import {
  ApiProperty,
  ApiPropertyOptional,
  IntersectionType,
  PartialType,
} from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsISO8601,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { toBoolean } from '../../common/utils/to-boolean.util.js';
import { Department, EmploymentType } from '../../generated/prisma/enums.js';
import { RegisterDto } from '../auth/dto/register.dto.js';

const emptyToUndefined = ({ value }: { value: unknown }) =>
  value === '' ? undefined : value;

/** Fields of the employee profile, shared by create and update. */
export class EmployeeProfileDto {
  @ApiProperty({ example: 'Maya Rodriguez' })
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @MinLength(3)
  @MaxLength(60)
  fullName: string;

  @ApiPropertyOptional({ example: 'Builds and maintains the web app.' })
  @IsOptional()
  @IsString()
  @MaxLength(300)
  bio?: string;

  @ApiProperty({ example: 4500, description: 'Whole number, per month' })
  @IsInt()
  @Min(0)
  @Max(10_000_000)
  salary: number;

  @ApiProperty({ description: 'uid of the team, from GET /teams' })
  @IsString()
  @IsNotEmpty()
  teamUid: string;

  @ApiProperty({ example: ['React', 'Node'], maxItems: 10 })
  @IsArray()
  @ArrayMaxSize(10)
  @ArrayUnique()
  @IsString({ each: true })
  @MaxLength(30, {
    each: true,
  })
  skills: string[];

  @ApiProperty({ enum: EmploymentType })
  @IsEnum(EmploymentType)
  employmentType: EmploymentType;

  @ApiProperty({
    example: '2026-10-26',
    description: 'YYYY-MM-DD, not in the future',
  })
  @IsISO8601({ strict: true })
  joinDate: string;

  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  isRemote?: boolean;
}

/** Creating an employee also creates their login, with the same rules as register. */
export class CreateEmployeeDto extends IntersectionType(
  RegisterDto,
  EmployeeProfileDto,
) {}

export class UpdateEmployeeDto extends PartialType(EmployeeProfileDto) {}

export class EmployeesQueryDto {
  @ApiPropertyOptional({ description: 'Search by name, user name or email' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ enum: Department })
  @IsOptional()
  @Transform(emptyToUndefined)
  @IsEnum(Department)
  department?: Department;

  @ApiPropertyOptional({ enum: EmploymentType })
  @IsOptional()
  @Transform(emptyToUndefined)
  @IsEnum(EmploymentType)
  employmentType?: EmploymentType;

  @ApiPropertyOptional()
  @IsOptional()
  @Transform(toBoolean)
  @IsBoolean()
  isRemote?: boolean;

  @ApiPropertyOptional({ default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @ApiPropertyOptional({ default: 10 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  pageSize?: number;
}
