/**
 * Grade chart view.
 */

import { styleRef } from "@/utils/styleRef";
import { EmptyState } from "@/components/shared/ListState";
import { motion } from "framer-motion";
import { Award } from "lucide-react";

// ─── Grade Chart

/**
 * Renders the grade chart component.
 */
function GradeChart({ subjects }) {
  if (!subjects || subjects.length === 0) {
    return (
      <EmptyState icon={Award} title="No grades available" />
    );
  }

  const colors = ['#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899'];
  
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-gray-700">Grade Distribution</p>
        <span className="text-xs text-gray-400">{subjects.length} subjects</span>
      </div>
      <div className="space-y-3">
        {subjects.slice(0, 5).map((subject, index) => {
          const percentage = subject.total_marks > 0 
            ? Math.min((subject.marks || 0) / (subject.total_marks || 100) * 100, 100) 
            : 0;
          const color = percentage >= 80 ? '#10b981' : percentage >= 60 ? '#f59e0b' : '#ef4444';
          const grade = percentage >= 80 ? 'A' : percentage >= 70 ? 'B' : percentage >= 60 ? 'C' : 'D';
          
          return (
            <div key={index} className="group">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <div 
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    ref={styleRef({ background: colors[index % colors.length] })}
                  />
                  <span className="text-sm font-medium text-gray-700 truncate">
                    {subject.name || `Subject ${index + 1}`}
                  </span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-xs font-medium text-gray-500">
                    {subject.marks || 0}/{subject.total_marks || 100}
                  </span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    percentage >= 80 ? 'bg-emerald-100 text-emerald-700' :
                    percentage >= 60 ? 'bg-amber-100 text-amber-700' :
                    'bg-rose-100 text-rose-700'
                  }`}>
                    {grade}
                  </span>
                </div>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="h-full rounded-full"
                  ref={styleRef({ background: color })}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default GradeChart;
