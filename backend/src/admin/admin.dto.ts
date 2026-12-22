import { Difficulty, ResourceType } from '@prisma/client';
import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
  MinLength,
} from 'class-validator';

export class CreateQuestionDto {
  @IsString()
  examSlug!: string;

  @IsString()
  subjectSlug!: string;

  @IsOptional()
  @IsEnum(Difficulty)
  difficulty?: Difficulty;

  @IsString()
  @MinLength(5)
  prompt!: string;

  @IsArray()
  @ArrayMinSize(2)
  @IsString({ each: true })
  options!: string[];

  @IsInt()
  @Min(0)
  @Max(5)
  correctIndex!: number;

  @IsString()
  @MinLength(3)
  explanation!: string;

  @IsOptional()
  @IsInt()
  year?: number;
}

export class CreateResourceDto {
  @IsString()
  examSlug!: string;

  @IsOptional()
  @IsString()
  subjectSlug?: string;

  @IsString()
  @MinLength(3)
  title!: string;

  @IsString()
  @MinLength(5)
  summary!: string;

  @IsEnum(ResourceType)
  type!: ResourceType;

  @IsOptional()
  @IsInt()
  @Min(1)
  readMinutes?: number;

  @IsString()
  @MinLength(10)
  contentMarkdown!: string;

  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;
}
