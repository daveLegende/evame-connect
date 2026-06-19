// src/domain/usecases/auth/LogoutUseCase.ts
import { IAuthRepository } from '../../repositories/IAuthRepository';

export class LogoutUseCase {
  constructor(private authRepository: IAuthRepository) {}

  execute(): void {
    this.authRepository.logout();
  }
}