import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export function StatsCard({ title, value, icon, iconColor = 'text-blue-600', iconBgColor = 'bg-blue-100' }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-semibold text-gray-900">{value}</p>
        </div>
        <div className={`${iconBgColor} p-3 rounded-lg`}>
          <FontAwesomeIcon icon={icon} className={`h-6 w-6 ${iconColor}`} />
        </div>
      </div>
    </div>
  );
}
