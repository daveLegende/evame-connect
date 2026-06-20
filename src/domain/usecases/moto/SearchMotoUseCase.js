export class SearchMotosUseCase {
    constructor(motoRepository) {
        this.motoRepository = motoRepository;
    }
    async execute(query) {
        if (!query.trim())
            return this.motoRepository.getAll();
        return this.motoRepository.search(query);
    }
}
