export interface AppointmentPayload {
  firstName: string; lastName: string; email: string; phone: string;
  company?: string; purpose?: string; date: string; timeSlot: string; notes?: string;
}
export interface QueryPayload {
  firstName: string; lastName: string; email: string;
  company?: string; service?: string; budget?: string;
  message: string; source?: "modal" | "inline" | "contact-page";
}
export interface ApiResponse<T = unknown> { success: boolean; message?: string; error?: string; data?: T; }
