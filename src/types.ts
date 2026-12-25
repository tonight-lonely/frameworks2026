export type SensorType = 'temperature' | 'humidity' | 'wind';
export type SensorStatus = 'active' | 'warning' | 'offline';

export interface Sensor {
  id: string;
  type: SensorType;
  value: number;
  status: SensorStatus;
}