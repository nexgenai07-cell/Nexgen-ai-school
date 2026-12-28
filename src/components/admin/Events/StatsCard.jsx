import Card from "@/components/ui/Card";

// --- Stats Card Component ----------------------------------------------
const StatsCard = ({ label, value, icon: Icon, iconBg, iconColor, subtitle }) => (
  <Card className="p-4 hover:shadow-md transition-shadow duration-200 border-l-4 border-l-blue-500">
    <div className="flex items-center justify-between">
      <div className="flex-1">
        <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{label}</p>
        <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
      </div>
      <div className={`w-10 h-10 rounded-lg ${iconBg} flex items-center justify-center shrink-0`}>
        <Icon className={`w-5 h-5 ${iconColor}`} />
      </div>
    </div>
  </Card>
);

export default StatsCard;
