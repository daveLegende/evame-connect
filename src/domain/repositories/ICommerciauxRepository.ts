import { Commercial } from '../models/Commercial';

export interface ICommerciauxRepository {
  getAll(): Promise<Commercial[]>;
  // createdCommerciaux(Commerciaux: CreateCommerciaux): Promise<Commerciaux[]>;
}
