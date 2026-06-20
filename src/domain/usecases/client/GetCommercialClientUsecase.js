export class GetCommercialClientsUseCase {
    constructor(clientRepository) {
        this.clientRepository = clientRepository;
    }
    execute(commercialId) {
        return this.clientRepository.getCommercialClient(commercialId);
    }
}
