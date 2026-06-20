export class GetMotosUseCase {
    constructor(motoRepository) {
        this.motoRepository = motoRepository;
    }
    async execute() {
        return this.motoRepository.getAll();
    }
}
