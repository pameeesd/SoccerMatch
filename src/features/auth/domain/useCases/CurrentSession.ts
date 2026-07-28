import type { AuthRepository } from '../repositories/AuthRepository';
import type { AuthResult } from '../../types/auth.types';

export class CurrentSessionUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(): Promise<AuthResult | null> {
    return this.authRepository.getCurrentSession();
  }
}
