export interface ExpenseItem {
  id: string;
  category: string;
  amount: number;
}

export interface CalculatorSettings {
  initialFunds: number;
  monthlyExpenses: ExpenseItem[];
  expectedReturnRate: number; // as percentage, e.g., 7 for 7%
  inflationRate: number; // as percentage, e.g., 3 for 3%
  calculationYears: number;
}

export interface MonthlyData {
  month: number;
  year: number;
  totalFunds: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  netGrowth: number;
}

export interface ChartDataPoint {
  month: number;
  totalFunds: number;
  pureIncome: number;
  totalExpenses: number;
  label: string;
}
