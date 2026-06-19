// src/domain/usecases/auth/GetCurrentUserUseCase.ts
import { IAuthRepository } from '../../repositories/IAuthRepository';
import { User } from '../../models/User';

export class GetCurrentUserUseCase {
  constructor(private authRepository: IAuthRepository) {}

  execute(): User | null {
    return this.authRepository.getCurrentUser();
  }
}