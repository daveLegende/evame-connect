export class GetDashboardKPIsUseCase {
    constructor(dashboardRepository) {
        this.dashboardRepository = dashboardRepository;
    }
    async execute() {
        return this.dashboardRepository.getKPIs();
    }
}
