export class GetInterventionsUseCase {
    constructor(interventionRepository) {
        this.interventionRepository = interventionRepository;
    }
    execute() {
        return this.interventionRepository.getAll();
    }
}
