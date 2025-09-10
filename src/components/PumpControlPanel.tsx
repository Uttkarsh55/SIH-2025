import { useState } from 'react';
import { Power, PowerOff, Settings, Droplets, Database } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';

interface PumpControlPanelProps {
  translations: any;
}

export const PumpControlPanel = ({ translations }: PumpControlPanelProps) => {
  const [isPumpOn, setIsPumpOn] = useState(false);
  const [isAutoMode, setIsAutoMode] = useState(true);
  const [soilThreshold, setSoilThreshold] = useState([30]);
  const [dbStatus, setDbStatus] = useState('connected');

  const handlePumpToggle = () => {
    setIsPumpOn(!isPumpOn);
  };

  return (
    <div className="control-card space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-xl bg-primary/10 text-primary">
          <Droplets className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-foreground">
          {translations.pumpControl || 'Pump Control'}
        </h2>
      </div>

      {/* Pump Status */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-medium text-foreground">
            {translations.pumpStatus || 'Pump Status'}
          </span>
          <div className={`px-3 py-1 rounded-full text-sm font-medium ${
            isPumpOn 
              ? 'bg-success/20 text-success' 
              : 'bg-muted text-muted-foreground'
          }`}>
            {isPumpOn ? (translations.on || 'ON') : (translations.off || 'OFF')}
          </div>
        </div>

        {/* Manual Control Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            onClick={handlePumpToggle}
            className={`h-12 font-medium transition-all duration-300 ${
              isPumpOn ? 'pump-button-on' : 'hover:bg-success/10 hover:text-success'
            }`}
            disabled={isAutoMode}
          >
            <Power className="w-4 h-4 mr-2" />
            {translations.turnOn || 'Turn ON'}
          </Button>
          
          <Button
            onClick={handlePumpToggle}
            variant="outline"
            className={`h-12 font-medium transition-all duration-300 ${
              !isPumpOn ? 'pump-button-off' : 'hover:bg-muted'
            }`}
            disabled={isAutoMode}
          >
            <PowerOff className="w-4 h-4 mr-2" />
            {translations.turnOff || 'Turn OFF'}
          </Button>
        </div>
      </div>

      {/* Auto Mode Toggle */}
      <div className="space-y-4 p-4 bg-muted/30 rounded-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Settings className="w-4 h-4 text-muted-foreground" />
            <span className="font-medium text-foreground">
              {translations.autoMode || 'Auto Mode'}
            </span>
          </div>
          <Switch
            checked={isAutoMode}
            onCheckedChange={setIsAutoMode}
          />
        </div>
        
        {isAutoMode && (
          <p className="text-sm text-success">
            ✓ {translations.autoModeDesc || 'Pump will activate automatically based on soil moisture threshold'}
          </p>
        )}
      </div>

      {/* Soil Threshold Slider */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-medium text-foreground">
            {translations.soilThreshold || 'Soil Moisture Threshold'}
          </span>
          <span className="text-primary font-bold">
            {soilThreshold[0]}%
          </span>
        </div>
        
        <Slider
          value={soilThreshold}
          onValueChange={setSoilThreshold}
          max={100}
          min={10}
          step={5}
          className="w-full"
        />
        
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>10%</span>
          <span>50%</span>
          <span>100%</span>
        </div>
        
        <p className="text-sm text-muted-foreground">
          {translations.thresholdDesc || 'Pump activates when soil moisture drops below this level'}
        </p>
      </div>

      {/* Database Status */}
      <div className="space-y-3 p-4 bg-card border border-border/50 rounded-xl">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-muted-foreground" />
          <span className="font-medium text-foreground">
            {translations.dbStatus || 'Database Status'}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            {translations.connection || 'Connection'}
          </span>
          <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${
            dbStatus === 'connected' 
              ? 'bg-success/20 text-success' 
              : 'bg-destructive/20 text-destructive'
          }`}>
            <div className={`w-2 h-2 rounded-full ${
              dbStatus === 'connected' ? 'bg-success' : 'bg-destructive'
            }`} />
            {dbStatus === 'connected' 
              ? (translations.connected || 'Connected') 
              : (translations.disconnected || 'Disconnected')
            }
          </div>
        </div>
        
        <div className="text-xs text-muted-foreground">
          {translations.lastSync || 'Last sync'}: {new Date().toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
};