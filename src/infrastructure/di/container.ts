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
  // ── Repositories (instanciés une seule fois) ──
    private authRepository = new AuthRepositoryImpl();
    private motoRepository = new MotoRepositoryImpl();
    private clientRepository = new ClientRepositoryImpl();
    private interventionRepository = new InterventionRepositoryImpl();
    private leasingRepository = new LeasingRepositoryImpl();
    private venteRepository = new VenteRepositoryImpl();
    private dashboardRepository = new DashboardRepositoryImpl();
    private commerciauxRepository = new CommerciauxRepositoryImpl();
    private technicienRepository = new TechnicienRepositoryImpl();

    // ── Auth ──
    loginUseCase = new LoginUseCase(this.authRepository);
    logoutUseCase = new LogoutUseCase(this.authRepository);
    getCurrentUserUseCase = new GetCurrentUserUseCase(this.authRepository);

    // ── Moto ──
    getMotosUseCase = new GetMotosUseCase(this.motoRepository);
    searchMotosUseCase = new SearchMotosUseCase(this.motoRepository);

    // ── Client ──
    getClientsUseCase = new GetAllClientUseCase(this.clientRepository);
    getCommercialClientsUseCase = new GetCommercialClientsUseCase(this.clientRepository);
    searchClientsUseCase = new SearchClientsUseCase();
    createClientUseCase = new CreateClientUseCase(this.clientRepository);

    // ── Intervention ──
    getInterventionsUseCase = new GetInterventionsUseCase(this.interventionRepository);
    getTechnicienInterventionsUseCase = new GetTechnicienInterventionsUseCase(this.interventionRepository);
    searchInterventionsUseCase = new SearchInterventionsUseCase();
    createInterventionUseCase = new CreateInterventionUseCase(this.interventionRepository);

    // ── Leasing ──
    getContratsUseCase = new GetLeasingContratsUseCase(this.leasingRepository);
    getCommercialContratsUseCase = new GetCommercialContratsUseCase(this.leasingRepository);
    createContratUseCase = new CreateContratUseCase(this.leasingRepository);
    getLeasingStatsUseCase = new GetLeasingStatsUseCase();

    // ── Vente ──
    getVentesUseCase = new GetVentesUseCase(this.venteRepository);
    getCommercialVentesUseCase = new GetCommercialVentesUseCase(this.venteRepository);
    searchVentesUseCase = new SearchVentesUseCase();
    filterVentesByRoleUseCase = new FilterVentesByRoleUseCase();

    // ── Dashboard ──
    getDashboardStatsUseCase = new GetDashboardStatsUseCase(this.dashboardRepository);
    getDashboardKPIsUseCase = new GetDashboardKPIsUseCase(this.dashboardRepository);

    // ── Commerciaux ──
    getCommerciauxUseCase = new GetCommerciauxsUseCase(this.commerciauxRepository);
    // ── Techniciens ──
    getTechniciensUseCase = new GetTechniciensUseCase(this.technicienRepository);
}

export const container = new Container();