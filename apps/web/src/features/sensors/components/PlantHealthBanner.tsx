import { Leaf, AlertTriangle, Droplets } from 'lucide-react';
import { getPlantHealthStatus, PlantHealthState } from '../lib/utils';
import { SensorData } from '@repo/shared';

interface PlantHealthBannerProps {
  data: SensorData | null;
}

export function PlantHealthBanner({ data }: PlantHealthBannerProps) {
  const healthStatus = getPlantHealthStatus(data?.humidity);

  // Configuration for the different states
  const stateConfig: Record<PlantHealthState, { title: string; message: string; bgColor: string; iconColor: string; icon: any }> = {
    'analyzing': {
      title: 'Analyzing Soil...',
      message: 'Waiting for sensor data to determine plant health.',
      bgColor: 'bg-gray-100 border-gray-300',
      iconColor: 'text-gray-500',
      icon: Leaf,
    },
    'optimal': {
      title: 'Plant is Thriving! 🌿',
      message: 'You are watering your plant perfectly. Soil moisture is in the optimal range.',
      bgColor: 'bg-green-100 border-green-400',
      iconColor: 'text-green-600',
      icon: Leaf,
    },
    'under-watered': {
      title: 'Plant is Thirsty! 🏜️',
      message: 'The soil is too dry. The automated pump should activate soon to prevent wilting.',
      bgColor: 'bg-yellow-100 border-yellow-400',
      iconColor: 'text-yellow-600',
      icon: AlertTriangle,
    },
    'over-watered': {
      title: 'Risk of Root Rot! 💧',
      message: 'The soil is overly saturated. Pause watering to allow the roots to breathe.',
      bgColor: 'bg-blue-100 border-blue-400',
      iconColor: 'text-blue-600',
      icon: Droplets,
    }
  };

  const config = stateConfig[healthStatus];
  const Icon = config.icon;

  return (
    <div className={`mb-6 p-6 rounded-xl border-2 shadow-sm transition-colors duration-500 flex items-center gap-4 ${config.bgColor}`}>
      <div className={`p-3 rounded-full bg-white/50 ${config.iconColor}`}>
        <Icon className="w-8 h-8" />
      </div>
      <div>
        <h2 className={`text-xl font-bold ${config.iconColor}`}>{config.title}</h2>
        <p className="text-gray-700 mt-1">{config.message}</p>
      </div>
    </div>
  );
}