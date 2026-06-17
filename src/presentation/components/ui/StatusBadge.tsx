interface Props {
  status: 'a_jour' | 'en_retard' | 'termine' | 'nouvelle' | 'en_traitement' | 'terminee';
}

const CONFIG = {
  a_jour:        { label: 'À jour',        bg: 'bg-green-100',  text: 'text-green-800' },
  en_retard:     { label: 'En retard',     bg: 'bg-red-100',    text: 'text-red-800'   },
  termine:       { label: 'Terminé',       bg: 'bg-gray-100',   text: 'text-gray-700'  },
  nouvelle:      { label: 'Nouvelle',      bg: 'bg-blue-100',   text: 'text-blue-800'  },
  en_traitement: { label: 'En traitement', bg: 'bg-amber-100',  text: 'text-amber-800' },
  terminee:      { label: 'Terminée',      bg: 'bg-green-100',  text: 'text-green-800' },
};

export const StatusBadge = ({ status }: Props) => {
  const { label, bg, text } = CONFIG[status];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${bg} ${text}`}>
      {label}
    </span>
  );
};
