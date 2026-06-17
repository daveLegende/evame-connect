interface Props {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: string;
  color?: 'blue' | 'green' | 'red' | 'amber';
}

const COLORS = {
  blue:  'bg-blue-50 border-blue-200 text-blue-700',
  green: 'bg-green-50 border-green-200 text-green-700',
  red:   'bg-red-50 border-red-200 text-red-700',
  amber: 'bg-amber-50 border-amber-200 text-amber-700',
};

export const KpiCard = ({ title, value, subtitle, icon, color = 'blue' }: Props) => (
  <div className={`rounded-xl border p-5 flex flex-col gap-1 ${COLORS[color]}`}>
    <div className="flex items-center justify-between">
      <span className="text-sm font-medium opacity-80">{title}</span>
      {icon && <span className="text-2xl">{icon}</span>}
    </div>
    <div className="text-2xl font-bold">{value}</div>
    {subtitle && <div className="text-xs opacity-70">{subtitle}</div>}
  </div>
);
