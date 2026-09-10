export interface IContactForm {
  name: string;
  email: string;
  phone?: string;
  service: string;
  message: string;
}

export interface ISendEmailResponse {
  success: boolean;
  error?: string;
  details?: Record<string, string[] | undefined>;
}
