import { IsArray, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class AnswerItemDto {
  @IsString()
  questionId!: string;

  @IsOptional()
  @IsInt()
  selectedIndex?: number | null;
}

export class SubmitMockTestDto {
  @IsArray()
  answers!: AnswerItemDto[];

  @IsInt()
  @Min(0)
  timeSpentSeconds!: number;
}
