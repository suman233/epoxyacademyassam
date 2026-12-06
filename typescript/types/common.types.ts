export type ServiceOption =
  | 'Epoxy Flooring'
  | 'Metallic Floor'
  | '3D Floor'
  | 'Training Course'
  | 'Other';

export type ReadinessOption =
  | 'Just looking'
  | 'Interested'
  | 'Very interested'
  | 'Ready now';

export type MaritalStatus = 'single' | 'married';
export type Gender = 'male' | 'female';
export type PaymentPlan = 'full' | 'part';

export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
}
