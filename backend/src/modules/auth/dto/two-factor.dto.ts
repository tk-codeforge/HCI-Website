import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class VerifyTwoFactorDto {
  @IsString() @IsNotEmpty() @MaxLength(2000)
  challengeToken: string;

  /** 6-digit Google Authenticator code, or a recovery code */
  @IsString() @IsNotEmpty() @MaxLength(32)
  code: string;
}

export class EnableTwoFactorDto {
  @IsString() @IsNotEmpty() @MaxLength(32)
  code: string;
}

export class DisableTwoFactorDto {
  @IsString() @IsNotEmpty() @MaxLength(200)
  password: string;

  @IsString() @IsNotEmpty() @MaxLength(32)
  code: string;
}
