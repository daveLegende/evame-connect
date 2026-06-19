import { IVenteRepository } from '../../repositories/IVenteRepository';
import { Vente } from '../../models/Vente';

export class GetCommercialVentesUseCase {
  constructor(private venteRepository: IVenteRepository) {}

  async execute(commercialId: string): Promise<Vente[]> {
    return this.venteRepository.getCommercialVentes(commercialId);
  }
}
