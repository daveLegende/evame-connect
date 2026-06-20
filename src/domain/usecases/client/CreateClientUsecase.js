export class CreateClientUseCase {
    constructor(clientRepository) {
        this.clientRepository = clientRepository;
    }
    async execute(client) {
        return this.clientRepository.create(client);
    }
}
