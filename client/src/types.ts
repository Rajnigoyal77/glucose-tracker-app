export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Reading {
  id: number;
  date: string;
  slot: string;
  value: number;
}

export interface ReadingFormData {
  date: string;
  slot: string;
  value: string;
}

export interface ReportSummary {
  highest: number | null;
  lowest: number | null;
  average: number | null;
  count: number;
}

export interface PeriodReport extends ReportSummary {
  startDate: string;
  endDate: string;
}

export interface Reports {
  selectedDate: string;
  daily: ReportSummary & { readings: Reading[] };
  monthToDate: PeriodReport;
  monthly: PeriodReport;
}

export interface AuthResponse {
  token: string;
  user: User;
}
