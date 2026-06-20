export class LogoutUseCase {
    constructor(authRepository) {
        this.authRepository = authRepository;
    }
    execute() {
        this.authRepository.logout();
    }
}
