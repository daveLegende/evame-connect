export class GetCommerciauxsUseCase {
    constructor(CommerciauxRepository) {
        this.CommerciauxRepository = CommerciauxRepository;
    }
    async execute() {
        return this.CommerciauxRepository.getAll();
    }
}
