export const formatFCFA = (amount: number): string =>
  new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA';

export const formatDate = (date: string | Date): string =>
  new Intl.DateTimeFormat('fr-FR').format(new Date(date));

export const formatPercent = (value: number): string =>
  `${Math.round(value)}%`;

export const getLeasingStatus = (paid: number, total: number, dueDate: string) => {
  const progress = (paid / total) * 100;
  const isLate = new Date(dueDate) < new Date();
  return { progress, isLate, status: isLate ? 'En retard' : 'À jour' };
};
