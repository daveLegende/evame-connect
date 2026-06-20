export const formatFCFA = (amount) => new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA';
export const formatDate = (date) => new Intl.DateTimeFormat('fr-FR').format(new Date(date));
export const formatPercent = (value) => `${Math.round(value)}%`;
export const getLeasingStatus = (paid, total, dueDate) => {
    const progress = (paid / total) * 100;
    const isLate = new Date(dueDate) < new Date();
    return { progress, isLate, status: isLate ? 'En retard' : 'À jour' };
};
