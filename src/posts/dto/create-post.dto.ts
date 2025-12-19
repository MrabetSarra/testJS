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

export class CreatePostDto {
  @IsString()
  @MinLength(5)
  title: string;

  @IsString()
  @MinLength(10)
  description: string;

  @Type(() => Date)
  @IsDate()
  @Validate(NowOrLaterConstraint)
  createdAt: Date;

  @IsOptional()
  @IsBoolean()
  status?: boolean;
}
