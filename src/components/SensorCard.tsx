import { TrendingUp, TrendingDown } from 'lucide-react';

interface SensorCardProps {
  title: string;
  value: number;
  unit: string;
  icon: React.ReactNode;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: string;
  color?: 'primary' | 'success' | 'warning' | 'destructive' | 'accent';
  optimal?: { min: number; max: number };
}

export const SensorCard = ({
  title,
  value,
  unit,
  icon,
  trend = 'stable',
  trendValue,
  color = 'primary',
  optimal
}: SensorCardProps) => {
  const isOptimal = optimal ? value >= optimal.min && value <= optimal.max : true;
  
  const getStatusColor = () => {
    if (!isOptimal) return 'destructive';
    return color;
  };

  const statusColor = getStatusColor();

  return (
    <div className="sensor-card group hover:scale-[1.02] transition-transform duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-xl bg-${statusColor}/10 text-${statusColor}`}>
          {icon}
        </div>
        {trend !== 'stable' && (
          <div className={`flex items-center gap-1 text-sm ${
            trend === 'up' ? 'text-success' : 'text-destructive'
          }`}>
            {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            {trendValue}
          </div>
        )}
      </div>
      
      <h3 className="text-sm font-medium text-muted-foreground mb-2">
        {title}
      </h3>
      
      <div className="flex items-baseline gap-2 mb-3">
        <span className="sensor-value">
          {value.toFixed(1)}
        </span>
        <span className="text-lg font-medium text-muted-foreground">
          {unit}
        </span>
      </div>
      
      {optimal && (
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Min: {optimal.min}{unit}</span>
            <span>Max: {optimal.max}{unit}</span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-300 ${
                isOptimal 
                  ? 'bg-gradient-to-r from-success to-accent' 
                  : 'bg-gradient-to-r from-destructive to-warning'
              }`}
              style={{ 
                width: `${Math.min(100, Math.max(0, (value / optimal.max) * 100))}%` 
              }}
            />
          </div>
          <p className={`text-xs font-medium ${
            isOptimal ? 'text-success' : 'text-destructive'
          }`}>
            {isOptimal ? '✓ Optimal Range' : '⚠ Outside Range'}
          </p>
        </div>
      )}
    </div>
  );
};