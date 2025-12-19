import { PartialType } from '@nestjs/mapped-types';
import { CreatePostDto } from './create-post.dto';
import { IsBoolean, IsDate, IsOptional, IsString, MinLength, Validate } from 'class-validator';
import { Type } from 'class-transformer';

class NowOrLaterConstraint {
  validate(value: Date) {
    const now = new Date();
    return value.getTime() >= now.getTime();
  }
  defaultMessage() {
    return 'createdAt doit être >= maintenant';
  }
}

export class UpdatePostDto extends PartialType(CreatePostDto) {
  @IsOptional()
  @IsString()
  @MinLength(5)
  title?: string;

  @IsOptional()
  @IsString()
  @MinLength(10)
  description?: string;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  @Validate(NowOrLaterConstraint)
  createdAt?: Date;

  @IsOptional()
  @IsBoolean()
  status?: boolean;
}
