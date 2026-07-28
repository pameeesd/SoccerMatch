import type { AuthRepository } from '../repositories/AuthRepository';

export class LogoutUserUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(): Promise<void> {
    return this.authRepository.logout();
  }
}
