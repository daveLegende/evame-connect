export class GetTechniciensUseCase {
    constructor(technicienRepository) {
        this.technicienRepository = technicienRepository;
    }
    async execute() {
        return this.technicienRepository.getAll();
    }
}
