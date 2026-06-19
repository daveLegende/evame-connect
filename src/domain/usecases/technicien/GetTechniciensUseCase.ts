import { Technicien } from "@/domain/models/Technicien";
import { ITechnicienRepository } from "@/domain/repositories/ITechnicienRepos9itory";

export class GetTechniciensUseCase {
  constructor(private technicienRepository: ITechnicienRepository) {}

  async execute(): Promise<Technicien[]> {
    return this.technicienRepository.getAll();
  }
}
