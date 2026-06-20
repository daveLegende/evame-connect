export class GetLeasingContratsUseCase {
    constructor(leasingRepository) {
        this.leasingRepository = leasingRepository;
    }
    async execute() {
        return this.leasingRepository.getAll();
    }
}
