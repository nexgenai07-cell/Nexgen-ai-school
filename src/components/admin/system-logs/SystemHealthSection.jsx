/**
 * System health section view.
 */

import { styleRef } from "@/utils/styleRef";
import { useMemo } from "react";
import { Database, CheckCircle, XCircle, RefreshCw, AlertTriangle, Wifi, WifiOff, Gauge, Cpu as CpuIcon, HardDrive as HardDriveIcon, Power } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import Card from "@/components/ui/Card";

/**
 * Renders the system health section component.
 */
const SystemHealthSection = ({ stats, loading, onRefresh }) => {
  const overallHealth = useMemo(() => {
    const healthyItems = [
      stats.apiStatus === "operational",
      stats.databaseStatus === "connected",
      Number(stats.serverLoad?.replace('%', '')) < 70,
      Number(stats.memoryUsage?.replace('%', '')) < 70,
      Number(stats.diskSpace?.replace('%', '')) < 80,
      Number(stats.uptime?.replace('%', '')) > 95,
    ];
    const healthyCount = healthyItems.filter(Boolean).length;
    const totalItems = healthyItems.length;
    const percentage = Math.round((healthyCount / totalItems) * 100);
    
    if (percentage >= 80) return { status: 'healthy', label: 'All Systems Operational', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' };
    if (percentage >= 50) return { status: 'degraded', label: 'Partial Degradation', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' };
    return { status: 'critical', label: 'Critical Issues Detected', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' };
  }, [stats]);

  const healthMetrics = [
    {
      id: 'api',
      label: 'API Status',
      value: stats.apiStatus || 'operational',
      icon: stats.apiStatus === 'operational' ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />,
      status: stats.apiStatus === 'operational' ? 'healthy' : 'warning',
      color: stats.apiStatus === 'operational' ? 'text-emerald-600' : 'text-red-600',
      bg: stats.apiStatus === 'operational' ? 'bg-emerald-50' : 'bg-red-50',
      details: stats.apiLatency ? `${stats.apiLatency}ms response` : 'Response: < 100ms',
    },
    {
      id: 'database',
      label: 'Database',
      value: stats.databaseStatus || 'connected',
      icon: <Database className="w-4 h-4" />,
      status: stats.databaseStatus === 'connected' ? 'healthy' : 'warning',
      color: stats.databaseStatus === 'connected' ? 'text-emerald-600' : 'text-red-600',
      bg: stats.databaseStatus === 'connected' ? 'bg-emerald-50' : 'bg-red-50',
      details: stats.databaseQueries ? `${stats.databaseQueries} queries/sec` : 'Active connections: 12',
    },
    {
      id: 'server',
      label: 'Server Load',
      value: stats.serverLoad || '0%',
      icon: <Gauge className="w-4 h-4" />,
      status: Number(stats.serverLoad?.replace('%', '')) < 70 ? 'healthy' : 'warning',
      color: Number(stats.serverLoad?.replace('%', '')) < 70 ? 'text-emerald-600' : 'text-amber-600',
      bg: Number(stats.serverLoad?.replace('%', '')) < 70 ? 'bg-emerald-50' : 'bg-amber-50',
      details: stats.cpuCores ? `${stats.cpuCores} cores` : 'CPU: 8 cores',
      progress: Math.min(Number(stats.serverLoad?.replace('%', '')) || 0, 100),
    },
    {
      id: 'memory',
      label: 'Memory Usage',
      value: stats.memoryUsage || '0%',
      icon: <CpuIcon className="w-4 h-4" />,
      status: Number(stats.memoryUsage?.replace('%', '')) < 70 ? 'healthy' : 'warning',
      color: Number(stats.memoryUsage?.replace('%', '')) < 70 ? 'text-emerald-600' : 'text-amber-600',
      bg: Number(stats.memoryUsage?.replace('%', '')) < 70 ? 'bg-emerald-50' : 'bg-amber-50',
      details: stats.totalMemory ? `${stats.totalMemory} GB total` : 'Total: 16 GB',
      progress: Math.min(Number(stats.memoryUsage?.replace('%', '')) || 0, 100),
    },
    {
      id: 'disk',
      label: 'Disk Space',
      value: stats.diskSpace || '0%',
      icon: <HardDriveIcon className="w-4 h-4" />,
      status: Number(stats.diskSpace?.replace('%', '')) < 80 ? 'healthy' : 'warning',
      color: Number(stats.diskSpace?.replace('%', '')) < 80 ? 'text-emerald-600' : 'text-amber-600',
      bg: Number(stats.diskSpace?.replace('%', '')) < 80 ? 'bg-emerald-50' : 'bg-amber-50',
      details: stats.diskTotal ? `${stats.diskTotal} GB total` : 'Total: 256 GB',
      progress: Math.min(Number(stats.diskSpace?.replace('%', '')) || 0, 100),
    },
    {
      id: 'uptime',
      label: 'Uptime',
      value: stats.uptime || '0%',
      icon: <Power className="w-4 h-4" />,
      status: Number(stats.uptime?.replace('%', '')) > 95 ? 'healthy' : 'warning',
      color: Number(stats.uptime?.replace('%', '')) > 95 ? 'text-emerald-600' : 'text-amber-600',
      bg: Number(stats.uptime?.replace('%', '')) > 95 ? 'bg-emerald-50' : 'bg-amber-50',
      details: stats.uptimeDays ? `${stats.uptimeDays} days` : 'Uptime: 99.9%',
      progress: Math.min(Number(stats.uptime?.replace('%', '')) || 0, 100),
    },
  ];

  const healthyCount = healthMetrics.filter(m => m.status === 'healthy').length;
  const totalCount = healthMetrics.length;

  return (
    <div className="space-y-3 md:space-y-4">
      {/* Overall Status Banner*/}
      <div className={`rounded-xl p-3 sm:p-4 md:p-5 border ${overallHealth.border} ${overallHealth.bg} flex flex-col sm:flex-row items-center justify-between gap-3`}>
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-full ${overallHealth.bg} border ${overallHealth.border}`}>
            {overallHealth.status === 'healthy' ? (
              <CheckCircle className={`w-5 h-5 ${overallHealth.color}`} />
            ) : overallHealth.status === 'degraded' ? (
              <AlertTriangle className={`w-5 h-5 ${overallHealth.color}`} />
            ) : (
              <XCircle className={`w-5 h-5 ${overallHealth.color}`} />
            )}
          </div>
          <div>
            <p className={`font-semibold text-sm sm:text-base ${overallHealth.color}`}>{overallHealth.label}</p>
            <p className="text-xs sm:text-sm text-gray-500">{healthyCount} of {totalCount} systems operational</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge className={`${overallHealth.bg} ${overallHealth.color} border ${overallHealth.border} text-[10px] sm:text-xs px-2 sm:px-3 py-1`}>
            {Math.round((healthyCount / totalCount) * 100)}% Health
          </Badge>
          <button onClick={onRefresh} disabled={loading} className="p-1.5 sm:p-2 rounded-lg hover:bg-white/50 transition-all disabled:opacity-50">
            <RefreshCw className={`w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* Health Metrics Grid*/}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
        {healthMetrics.map((metric) => (
          <Card key={metric.id} className="p-3 md:p-4 hover:shadow-md transition-all duration-200">
            <div className="flex items-start justify-between">
              <div className={`p-1.5 sm:p-2 rounded-lg ${metric.bg} ${metric.color}`}>
                {metric.icon}
              </div>
              <p className={`text-[10px] sm:text-xs font-semibold ${metric.status === 'healthy' ? 'text-emerald-600' : 'text-amber-600'}`}>
                {metric.status === 'healthy' ? 'Healthy' : 'Warning'}
              </p>
            </div>
            
            <div className="mt-2">
              <p className="text-[10px] sm:text-xs text-gray-500 font-medium uppercase tracking-wider">{metric.label}</p>
              <p className={`text-base sm:text-lg font-bold mt-0.5 ${metric.color}`}>{metric.value}</p>
              <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5 truncate">{metric.details}</p>
            </div>

            {metric.progress !== undefined && (
              <div className="mt-2">
                <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      metric.progress < 70 ? 'bg-emerald-500' : 
                      metric.progress < 85 ? 'bg-amber-500' : 'bg-red-500'
                    }`}
                    ref={styleRef({ width: `${Math.min(metric.progress, 100)}%` })}
                  />
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SystemHealthSection;
