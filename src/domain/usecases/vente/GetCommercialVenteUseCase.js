export class GetCommercialVentesUseCase {
    constructor(venteRepository) {
        this.venteRepository = venteRepository;
    }
    async execute(commercialId) {
        return this.venteRepository.getCommercialVentes(commercialId);
    }
}
