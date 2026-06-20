export class GetVentesUseCase {
    constructor(venteRepository) {
        this.venteRepository = venteRepository;
    }
    async execute() {
        return this.venteRepository.getAll();
    }
}
