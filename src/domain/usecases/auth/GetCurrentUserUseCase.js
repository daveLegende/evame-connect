export class GetCurrentUserUseCase {
    constructor(authRepository) {
        this.authRepository = authRepository;
    }
    execute() {
        return this.authRepository.getCurrentUser();
    }
}
