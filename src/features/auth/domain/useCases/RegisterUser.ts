import type { AuthRepository } from '../repositories/AuthRepository';
import type { RegisterFormData } from '../../schemas/register.schema';
import type { AuthResult } from '../../types/auth.types';

export class RegisterUserUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(data: RegisterFormData): Promise<AuthResult> {
    return this.authRepository.register(data);
  }
}
