/**
 * Stat card view.
 */

import Card from '@/components/ui/Card';

/**
 * Renders the stat card component.
 */
const StatCard = ({ 
  label, 
  value, 
  tone = "admin", 
  footerText, 
  footerColor, 
  footerIcon 
}) => {

  const footerColors = {
    success: "text-emerald-600",
    warning: "text-amber-600",
    danger: "text-red-600",
  };

  return (
    <Card className="p-4 sm:p-4 sm:p-6 sm:p-4 sm:p-6 border-t-4 border-t-blue-500 bg-white shadow-sm hover:shadow-md transition-shadow">
      <p className="text-sm md:text-base md:text-base font-medium text-gray-500">{label}</p>
      <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
      {footerText && (
        <div className="flex flex-col md:flex-row items-center gap-2 sm:gap-3 sm:gap-4 sm:gap-5 sm:gap-4 sm:gap-5 sm:p-4 sm:p-6 sm:gap-5 mt-3">
          {footerIcon && (
            <span className={footerColors[footerColor] || 'text-gray-500'}>
              {footerIcon}
            </span>
          )}
          <span className={`text-sm md:text-base md:text-base ${footerColors[footerColor] || 'text-gray-500'}`}>
            {footerText}
          </span>
        </div>
      )}
    </Card>
  );
};

export default StatCard;