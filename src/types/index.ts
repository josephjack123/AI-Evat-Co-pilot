export interface Invoice {
  id: string;
  businessName: string;
  customerName: string;
  amount: number;
  vatAmount: number;
  total: number;
  date: string;
  time: string;
  customerPhone?: string;
  customerEmail?: string;
  items?: InvoiceItem[];
  notes?: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface VATCalculation {
  amount: number;
  vatAmount: number;
  total: number;
}

export interface DashboardStats {
  totalSales: number;
  totalVAT: number;
  totalInvoices: number;
  averageInvoiceValue: number;
}

export interface ChartData {
  labels: string[];
  data: number[];
  colors?: string[];
}

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'MTN_MOMO' | 'AT_MONEY' | 'TELECEL_CASH';
  isActive: boolean;
}

export interface Language {
  code: string;
  name: string;
  nativeName: string;
}

export interface AIResponse {
  message: string;
  type: 'advice' | 'prediction' | 'reminder';
  data?: any;
}

export interface UserSettings {
  language: string;
  businessName: string;
  businessPhone?: string;
  businessEmail?: string;
  vatNumber?: string;
  currency: string;
  theme: 'light' | 'dark';
}