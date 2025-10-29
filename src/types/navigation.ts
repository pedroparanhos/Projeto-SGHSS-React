export type ScreenId =
  | 'login' | 'register' | 'dashboard' | 'specialty' | 'professional' | 'datetime'
  | 'confirmation' | 'success' | 'my-appointments' | 'my-history' | 'telemedicine'
  | 'notifications' | 'messages'

export interface ProfessionalInfo {
  name: string
  img: string
}

export interface AppointmentState {
  selectedSpecialty: string
  selectedProfessional: ProfessionalInfo
  selectedDate: string
  selectedTime: string
}


