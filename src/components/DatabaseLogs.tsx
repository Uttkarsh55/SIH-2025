import { useState, useEffect } from 'react';
import { Database, Filter, Download, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface DatabaseLogsProps {
  translations: any;
}

interface LogEntry {
  id: string;
  timestamp: string;
  type: 'sensor' | 'pump' | 'system' | 'error';
  message: string;
  value?: string;
}

export const DatabaseLogs = ({ translations }: DatabaseLogsProps) => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [filterType, setFilterType] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(false);

  // Generate sample logs
  useEffect(() => {
    const generateSampleLogs = () => {
      const sampleLogs: LogEntry[] = [
        {
          id: '1',
          timestamp: new Date(Date.now() - 1000).toISOString(),
          type: 'sensor',
          message: 'Soil moisture reading updated',
          value: '32.5%'
        },
        {
          id: '2',
          timestamp: new Date(Date.now() - 15000).toISOString(),
          type: 'pump',
          message: 'Pump activated automatically',
          value: 'AUTO'
        },
        {
          id: '3',
          timestamp: new Date(Date.now() - 30000).toISOString(),
          type: 'sensor',
          message: 'Temperature sensor reading',
          value: '24.2°C'
        },
        {
          id: '4',
          timestamp: new Date(Date.now() - 45000).toISOString(),
          type: 'system',
          message: 'Database connection established',
          value: 'Connected'
        },
        {
          id: '5',
          timestamp: new Date(Date.now() - 60000).toISOString(),
          type: 'sensor',
          message: 'Humidity level recorded',
          value: '65.8%'
        },
        {
          id: '6',
          timestamp: new Date(Date.now() - 90000).toISOString(),
          type: 'error',
          message: 'pH sensor communication timeout',
          value: 'Timeout'
        },
        {
          id: '7',
          timestamp: new Date(Date.now() - 120000).toISOString(),
          type: 'pump',
          message: 'Pump deactivated by user',
          value: 'MANUAL'
        },
        {
          id: '8',
          timestamp: new Date(Date.now() - 150000).toISOString(),
          type: 'sensor',
          message: 'Light intensity measurement',
          value: '850 lux'
        }
      ];
      setLogs(sampleLogs);
    };

    generateSampleLogs();
    
    // Simulate real-time updates
    const interval = setInterval(() => {
      const newLog: LogEntry = {
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        type: ['sensor', 'pump', 'system'][Math.floor(Math.random() * 3)] as LogEntry['type'],
        message: [
          'Soil moisture reading updated',
          'Temperature sensor reading',
          'Pump status changed',
          'System health check',
          'Database sync completed'
        ][Math.floor(Math.random() * 5)],
        value: `${(Math.random() * 100).toFixed(1)}%`
      };
      
      setLogs(prev => [newLog, ...prev.slice(0, 19)]); // Keep only last 20 logs
    }, 10000); // New log every 10 seconds

    return () => clearInterval(interval);
  }, []);

  const filteredLogs = logs.filter(log => 
    filterType === 'all' || log.type === filterType
  );

  const getLogIcon = (type: LogEntry['type']) => {
    const icons = {
      sensor: '📊',
      pump: '💧',
      system: '⚙️',
      error: '⚠️'
    };
    return icons[type];
  };

  const getLogColor = (type: LogEntry['type']) => {
    const colors = {
      sensor: 'text-primary',
      pump: 'text-accent',
      system: 'text-muted-foreground',
      error: 'text-destructive'
    };
    return colors[type];
  };

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // Add a refresh log
      const refreshLog: LogEntry = {
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        type: 'system',
        message: 'Logs refreshed manually',
        value: 'Manual'
      };
      setLogs(prev => [refreshLog, ...prev]);
    }, 1000);
  };

  const exportLogs = () => {
    const csvContent = [
      'Timestamp,Type,Message,Value',
      ...filteredLogs.map(log => 
        `${log.timestamp},${log.type},"${log.message}",${log.value || ''}`
      )
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `agriculture-logs-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard-card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Database className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-bold text-foreground">
            {translations.dbLogs || 'Database Logs'}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Filter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{translations.all || 'All'}</SelectItem>
              <SelectItem value="sensor">{translations.sensor || 'Sensor'}</SelectItem>
              <SelectItem value="pump">{translations.pump || 'Pump'}</SelectItem>
              <SelectItem value="system">{translations.system || 'System'}</SelectItem>
              <SelectItem value="error">{translations.error || 'Error'}</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="ghost" size="sm" onClick={handleRefresh} disabled={isLoading}>
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </Button>
          <Button variant="ghost" size="sm" onClick={exportLogs}>
            <Download className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-2 max-h-80 overflow-y-auto">
        {filteredLogs.map((log) => (
          <div 
            key={log.id}
            className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
          >
            <div className="text-lg">{getLogIcon(log.type)}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-sm font-medium capitalize ${getLogColor(log.type)}`}>
                  {log.type}
                </span>
                <span className="text-xs text-muted-foreground">
                  {new Date(log.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <p className="text-sm text-foreground truncate">
                {log.message}
              </p>
              {log.value && (
                <span className="text-xs text-primary font-medium">
                  {log.value}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredLogs.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <Database className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p>{translations.noLogs || 'No logs found for the selected filter'}</p>
        </div>
      )}
      
      <div className="mt-4 pt-4 border-t border-border/50">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>
            {translations.showing || 'Showing'} {filteredLogs.length} {translations.entries || 'entries'}
          </span>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
            {translations.liveUpdates || 'Live updates'}
          </div>
        </div>
      </div>
    </div>
  );
};