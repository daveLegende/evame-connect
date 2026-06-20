export class GetTechnicienInterventionsUseCase {
    constructor(interventionRepository) {
        this.interventionRepository = interventionRepository;
    }
    execute(technicienId) {
        return this.interventionRepository.getTechnicienInterventions(technicienId);
    }
}
