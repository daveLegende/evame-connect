// src/infrastructure/di/container.ts
// ── Repositories ──
import { AuthRepositoryImpl } from '@/data/repositories/AuthRepositoryImpl';
import { MotoRepositoryImpl } from '@/data/repositories/MotoRepositoryImpl';
import { ClientRepositoryImpl } from '@/data/repositories/ClientRepositoryImpl';
import { InterventionRepositoryImpl } from '@/data/repositories/InterventionRepositoryImpl';
import { LeasingRepositoryImpl } from '@/data/repositories/LeasingRepositoryImpl';
import { VenteRepositoryImpl } from '@/data/repositories/VenteRepositoryImpl';
import { DashboardRepositoryImpl } from '@/data/repositories/DashRepositoryImpl';
// ── Use cases ──
import { LoginUseCase } from '@/domain/usecases/auth/LoginUseCase';
import { LogoutUseCase } from '@/domain/usecases/auth/LogoutUseCase';
import { GetCurrentUserUseCase } from '@/domain/usecases/auth/GetCurrentUserUseCase';
import { FilterVentesByRoleUseCase } from '@/domain/usecases/vente/FilterVentesByRoleUseCase';
import { GetDashboardStatsUseCase } from '@/domain/usecases/dashboard/GetDashboardStatusUseCase';
import { GetDashboardKPIsUseCase } from '@/domain/usecases/dashboard/GertDashboardKPIsUseCase';
import { GetCommercialClientsUseCase } from '@/domain/usecases/client/GetCommercialClientUsecase';
import { SearchClientsUseCase } from '@/domain/usecases/client/SearchClintUsecase';
import { CreateContratUseCase } from '@/domain/usecases/leasing/CreateContratUseCase';
import { GetLeasingStatsUseCase } from '@/domain/usecases/leasing/GetLeasingStatsUseCase';
import { GetCommercialContratsUseCase } from '@/domain/usecases/leasing/GetCommercialContratsUseCase';
import { GetMotosUseCase } from '@/domain/usecases/moto/GetMotosUseCase';
import { SearchMotosUseCase } from '@/domain/usecases/moto/SearchMotoUseCase';
import { GetInterventionsUseCase } from '@/domain/usecases/sav/GetInterventionsUseCase';
import { GetTechnicienInterventionsUseCase } from '@/domain/usecases/sav/GetTechnicienIntervention';
import { SearchInterventionsUseCase } from '@/domain/usecases/sav/SearchInterventionsUseCase';
import { GetVentesUseCase } from '@/domain/usecases/vente/GetAllVenteUseCase';
import { GetCommercialVentesUseCase } from '@/domain/usecases/vente/GetCommercialVenteUseCase';
import { SearchVentesUseCase } from '@/domain/usecases/vente/SearchVenteUsecase';
import { GetLeasingContratsUseCase } from '@/domain/usecases/leasing/GetLeasingContratsUseCase';
import { GetAllClientUseCase } from '@/domain/usecases/client/GetAllClientUseCase';
import { TechnicienRepositoryImpl } from '@/data/repositories/TechnicienRepositoryImpl';
import { CommerciauxRepositoryImpl } from '@/data/repositories/CommerciauxRepositoryImpl';
import { GetCommerciauxsUseCase } from '@/domain/usecases/commerciaux/GetCommerciauxUseCase';
import { GetTechniciensUseCase } from '@/domain/usecases/technicien/GetTechniciensUseCase';
import { CreateClientUseCase } from '@/domain/usecases/client/CreateClientUsecase';
import { CreateInterventionUseCase } from '@/domain/usecases/sav/CreateInterventionUseCase';
class Container {
    constructor() {
        // ── Repositories (instanciés une seule fois) ──
        this.authRepository = new AuthRepositoryImpl();
        this.motoRepository = new MotoRepositoryImpl();
        this.clientRepository = new ClientRepositoryImpl();
        this.interventionRepository = new InterventionRepositoryImpl();
        this.leasingRepository = new LeasingRepositoryImpl();
        this.venteRepository = new VenteRepositoryImpl();
        this.dashboardRepository = new DashboardRepositoryImpl();
        this.commerciauxRepository = new CommerciauxRepositoryImpl();
        this.technicienRepository = new TechnicienRepositoryImpl();
        // ── Auth ──
        this.loginUseCase = new LoginUseCase(this.authRepository);
        this.logoutUseCase = new LogoutUseCase(this.authRepository);
        this.getCurrentUserUseCase = new GetCurrentUserUseCase(this.authRepository);
        // ── Moto ──
        this.getMotosUseCase = new GetMotosUseCase(this.motoRepository);
        this.searchMotosUseCase = new SearchMotosUseCase(this.motoRepository);
        // ── Client ──
        this.getClientsUseCase = new GetAllClientUseCase(this.clientRepository);
        this.getCommercialClientsUseCase = new GetCommercialClientsUseCase(this.clientRepository);
        this.searchClientsUseCase = new SearchClientsUseCase();
        this.createClientUseCase = new CreateClientUseCase(this.clientRepository);
        // ── Intervention ──
        this.getInterventionsUseCase = new GetInterventionsUseCase(this.interventionRepository);
        this.getTechnicienInterventionsUseCase = new GetTechnicienInterventionsUseCase(this.interventionRepository);
        this.searchInterventionsUseCase = new SearchInterventionsUseCase();
        this.createInterventionUseCase = new CreateInterventionUseCase(this.interventionRepository);
        // ── Leasing ──
        this.getContratsUseCase = new GetLeasingContratsUseCase(this.leasingRepository);
        this.getCommercialContratsUseCase = new GetCommercialContratsUseCase(this.leasingRepository);
        this.createContratUseCase = new CreateContratUseCase(this.leasingRepository);
        this.getLeasingStatsUseCase = new GetLeasingStatsUseCase();
        // ── Vente ──
        this.getVentesUseCase = new GetVentesUseCase(this.venteRepository);
        this.getCommercialVentesUseCase = new GetCommercialVentesUseCase(this.venteRepository);
        this.searchVentesUseCase = new SearchVentesUseCase();
        this.filterVentesByRoleUseCase = new FilterVentesByRoleUseCase();
        // ── Dashboard ──
        this.getDashboardStatsUseCase = new GetDashboardStatsUseCase(this.dashboardRepository);
        this.getDashboardKPIsUseCase = new GetDashboardKPIsUseCase(this.dashboardRepository);
        // ── Commerciaux ──
        this.getCommerciauxUseCase = new GetCommerciauxsUseCase(this.commerciauxRepository);
        // ── Techniciens ──
        this.getTechniciensUseCase = new GetTechniciensUseCase(this.technicienRepository);
    }
}
export const container = new Container();
