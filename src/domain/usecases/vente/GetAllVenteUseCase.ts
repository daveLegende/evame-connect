import { IVenteRepository } from '../../repositories/IVenteRepository';
import { Vente } from '../../models/Vente';

export class GetVentesUseCase {
  constructor(private venteRepository: IVenteRepository) {}

  async execute(): Promise<Vente[]> {
    return this.venteRepository.getAll();
  }
}
