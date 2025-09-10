import { useState } from 'react';
import { Thermometer, Droplets, Sun, CloudRain, Eye, Beaker } from 'lucide-react';
import { DashboardHeader } from '@/components/DashboardHeader';
import { SensorCard } from '@/components/SensorCard';
import { PumpControlPanel } from '@/components/PumpControlPanel';
import { WeatherCard } from '@/components/WeatherCard';
import { ImageGallery } from '@/components/ImageGallery';
import { DatabaseLogs } from '@/components/DatabaseLogs';
import { translations } from '@/utils/translations';

export const Dashboard = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const t = translations[currentLanguage as keyof typeof translations];

  // Mock sensor data - in real app this would come from API/database
  const [sensorData] = useState({
    soilMoisture: { value: 32.5, trend: 'down', trendValue: '-2.3%' },
    temperature: { value: 24.2, trend: 'up', trendValue: '+1.1°C' },
    humidity: { value: 65.8, trend: 'stable', trendValue: '0%' },
    rainfall: { value: 12.4, trend: 'up', trendValue: '+5.2mm' },
    lightIntensity: { value: 850, trend: 'up', trendValue: '+50 lux' },
    phLevel: { value: 6.8, trend: 'stable', trendValue: '0.0' }
  });

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader 
        currentLanguage={currentLanguage}
        onLanguageChange={setCurrentLanguage}
        translations={t}
      />
      
      <main className="container mx-auto px-4 py-6">
        {/* Main Grid Layout */}
        <div className="grid lg:grid-cols-4 gap-6">
          
          {/* Main Panel - Sensor Cards (3/4 width on large screens) */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Sensor Grid */}
            <section>
              <div className="mb-4">
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  {t.mainPanel}
                </h2>
                <p className="text-muted-foreground">
                  {t.overview}
                </p>
              </div>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <SensorCard
                  title={t.soilMoisture}
                  value={sensorData.soilMoisture.value}
                  unit="%"
                  icon={<Droplets className="w-6 h-6" />}
                  trend={sensorData.soilMoisture.trend as any}
                  trendValue={sensorData.soilMoisture.trendValue}
                  color="primary"
                  optimal={{ min: 30, max: 70 }}
                />
                
                <SensorCard
                  title={t.temperature}
                  value={sensorData.temperature.value}
                  unit="°C"
                  icon={<Thermometer className="w-6 h-6" />}
                  trend={sensorData.temperature.trend as any}
                  trendValue={sensorData.temperature.trendValue}
                  color="warning"
                  optimal={{ min: 18, max: 28 }}
                />
                
                <SensorCard
                  title={t.humidity}
                  value={sensorData.humidity.value}
                  unit="%"
                  icon={<Droplets className="w-6 h-6" />}
                  trend={sensorData.humidity.trend as any}
                  trendValue={sensorData.humidity.trendValue}
                  color="accent"
                  optimal={{ min: 40, max: 80 }}
                />
                
                <SensorCard
                  title={t.rainfall}
                  value={sensorData.rainfall.value}
                  unit="mm"
                  icon={<CloudRain className="w-6 h-6" />}
                  trend={sensorData.rainfall.trend as any}
                  trendValue={sensorData.rainfall.trendValue}
                  color="success"
                />
                
                <SensorCard
                  title={t.lightIntensity}
                  value={sensorData.lightIntensity.value}
                  unit=" lux"
                  icon={<Sun className="w-6 h-6" />}
                  trend={sensorData.lightIntensity.trend as any}
                  trendValue={sensorData.lightIntensity.trendValue}
                  color="warning"
                  optimal={{ min: 200, max: 1000 }}
                />
                
                <SensorCard
                  title={t.phLevel}
                  value={sensorData.phLevel.value}
                  unit=""
                  icon={<Beaker className="w-6 h-6" />}
                  trend={sensorData.phLevel.trend as any}
                  trendValue={sensorData.phLevel.trendValue}
                  color="destructive"
                  optimal={{ min: 6.0, max: 7.5 }}
                />
              </div>
            </section>

            {/* Weather Card */}
            <section>
              <WeatherCard translations={t} />
            </section>

            {/* Image Gallery */}
            <section>
              <ImageGallery translations={t} />
            </section>
            
          </div>

          {/* Side Panel - Controls and Logs (1/4 width on large screens) */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Pump Control */}
            <section>
              <PumpControlPanel translations={t} />
            </section>
            
            {/* Database Logs */}
            <section>
              <DatabaseLogs translations={t} />
            </section>
            
          </div>
        </div>

        {/* Status Footer */}
        <footer className="mt-12 pt-6 border-t border-border/50">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-success rounded-full animate-pulse" />
                <span>{t.activeSensors}: 6/6</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-success rounded-full" />
                <span>{t.systemHealth}: {t.connected}</span>
              </div>
            </div>
            <div>
              {t.lastUpdated}: {new Date().toLocaleTimeString()}
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};