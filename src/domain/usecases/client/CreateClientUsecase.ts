import { ClientRepositoryImpl } from "@/data/repositories/ClientRepositoryImpl";
import { Client } from "../../models/Client";

export class CreateClientUseCase {
    constructor(
        private readonly clientRepository: ClientRepositoryImpl
    ) {}

    async execute(client: Client): Promise<Client> {
        return this.clientRepository.create(client);
    }
}