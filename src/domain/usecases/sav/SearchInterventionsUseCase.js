export class SearchInterventionsUseCase {
    execute(interventions, query) {
        const q = query.toLowerCase().trim();
        if (!q)
            return interventions;
        return interventions.filter((i) => i.motoImmatriculation?.toLowerCase().includes(q) ||
            i.type.toLowerCase().includes(q) ||
            i.technicien?.nom.toLowerCase().includes(q));
    }
}
