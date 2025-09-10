import { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, Thermometer, Droplets, Wind } from 'lucide-react';

interface WeatherCardProps {
  translations: any;
}

export const WeatherCard = ({ translations }: WeatherCardProps) => {
  const [weather, setWeather] = useState({
    temperature: 24,
    description: 'Partly Cloudy',
    humidity: 65,
    windSpeed: 12,
    icon: 'partly-cloudy',
    location: 'Farm Location'
  });

  const [isLoading, setIsLoading] = useState(false);

  // Simulate API call for demo purposes
  useEffect(() => {
    const simulateWeatherUpdate = () => {
      const conditions = [
        { temp: 22, desc: 'Sunny', icon: 'sunny', humidity: 45, wind: 8 },
        { temp: 18, desc: 'Rainy', icon: 'rainy', humidity: 85, wind: 15 },
        { temp: 26, desc: 'Partly Cloudy', icon: 'partly-cloudy', humidity: 60, wind: 10 }
      ];
      
      const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
      
      setWeather(prev => ({
        ...prev,
        temperature: randomCondition.temp + Math.random() * 4 - 2, // Add some variation
        description: randomCondition.desc,
        icon: randomCondition.icon,
        humidity: randomCondition.humidity + Math.floor(Math.random() * 10 - 5),
        windSpeed: randomCondition.wind + Math.floor(Math.random() * 6 - 3)
      }));
    };

    // Update every 30 seconds for demo
    const interval = setInterval(simulateWeatherUpdate, 30000);
    simulateWeatherUpdate(); // Initial call
    
    return () => clearInterval(interval);
  }, []);

  const getWeatherIcon = () => {
    switch (weather.icon) {
      case 'sunny':
        return <Sun className="w-12 h-12 text-yellow-500" />;
      case 'rainy':
        return <CloudRain className="w-12 h-12 text-blue-500" />;
      case 'partly-cloudy':
      default:
        return <Cloud className="w-12 h-12 text-gray-500" />;
    }
  };

  return (
    <div className="weather-card relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100 opacity-50" />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-foreground">
            {translations.liveWeather || 'Live Weather'}
          </h2>
          <div className="text-xs text-muted-foreground">
            {weather.location}
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            {getWeatherIcon()}
            <div>
              <div className="text-3xl font-bold text-foreground">
                {Math.round(weather.temperature)}°C
              </div>
              <div className="text-sm text-muted-foreground capitalize">
                {weather.description}
              </div>
            </div>
          </div>
          
          {isLoading && (
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary" />
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 p-3 bg-white/50 rounded-lg">
            <Droplets className="w-4 h-4 text-blue-500" />
            <div>
              <div className="text-sm font-medium text-foreground">
                {weather.humidity}%
              </div>
              <div className="text-xs text-muted-foreground">
                {translations.humidity || 'Humidity'}
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2 p-3 bg-white/50 rounded-lg">
            <Wind className="w-4 h-4 text-gray-500" />
            <div>
              <div className="text-sm font-medium text-foreground">
                {Math.round(weather.windSpeed)} km/h
              </div>
              <div className="text-xs text-muted-foreground">
                {translations.wind || 'Wind'}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 p-3 bg-white/30 rounded-lg">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
            {translations.lastUpdated || 'Last updated'}: {new Date().toLocaleTimeString()}
          </div>
        </div>
      </div>
    </div>
  );
};