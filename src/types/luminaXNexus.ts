// Placeholder for Nexus-specific types
export interface Lead {
  id: string;
  value: number;
  probability: number;
  status: 'Caliente' | 'Tibio' | 'Frío';
  cognitivePattern: string;
}

export interface NexusServiceConfig {
  mode: 'quantum-hybrid' | 'classical';
}
