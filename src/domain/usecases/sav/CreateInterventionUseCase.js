export class CreateInterventionUseCase {
    constructor(interventionRepo) {
        this.interventionRepo = interventionRepo;
    }
    execute(interventionData) {
        return this.interventionRepo.create(interventionData);
    }
}
