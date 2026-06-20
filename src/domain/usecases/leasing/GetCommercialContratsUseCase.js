export class GetCommercialContratsUseCase {
    constructor(leasingRepository) {
        this.leasingRepository = leasingRepository;
    }
    execute(commercialId) {
        return this.leasingRepository.getCommercialContrats(commercialId);
    }
}
