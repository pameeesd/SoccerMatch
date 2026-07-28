import type { AuthRepository } from '../repositories/AuthRepository';
import type { LoginFormData } from '../../schemas/login.schema';
import type { AuthResult } from '../../types/auth.types';

export class LoginUserUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(data: LoginFormData): Promise<AuthResult> {
    return this.authRepository.login(data);
  }
}
