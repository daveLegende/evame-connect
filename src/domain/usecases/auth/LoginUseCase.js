export class LoginUseCase {
    constructor(authRepository) {
        this.authRepository = authRepository;
    }
    async execute(email, password) {
        if (!email || !password)
            throw new Error('Email et mot de passe requis');
        return this.authRepository.login(email, password);
    }
}
