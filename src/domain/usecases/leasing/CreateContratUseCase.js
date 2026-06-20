export class CreateContratUseCase {
    constructor(leasingRepository) {
        this.leasingRepository = leasingRepository;
    }
    execute(contrat) {
        return this.leasingRepository.create(contrat);
    }
}
