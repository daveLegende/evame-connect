export class GetDashboardStatsUseCase {
    constructor(dashboardRepository) {
        this.dashboardRepository = dashboardRepository;
    }
    async execute() {
        return this.dashboardRepository.getStats();
    }
}
