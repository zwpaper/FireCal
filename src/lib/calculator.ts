import { CalculatorSettings, MonthlyData, ChartDataPoint } from '@/types';

export function calculateWealthProgression(settings: CalculatorSettings): ChartDataPoint[] {
  const { initialFunds, monthlyExpenses, expectedReturnRate, inflationRate, calculationYears } = settings;

  const monthlyReturnRate = expectedReturnRate / 100 / 12;
  const monthlyInflationRate = inflationRate / 100 / 12;
  const totalMonths = calculationYears * 12;

  let currentFunds = initialFunds;
  let totalExpenses = 0;
  let totalPureIncome = 0;

  const data: ChartDataPoint[] = [];

  for (let month = 0; month <= totalMonths; month++) {
    // Calculate monthly expenses with inflation adjustment
    const inflationMultiplier = Math.pow(1 + monthlyInflationRate, month);
    const currentMonthlyExpenses = monthlyExpenses.reduce((sum, expense) =>
      sum + (expense.amount * inflationMultiplier), 0);

    // Calculate returns for this month (compound interest)
    const monthlyReturn = currentFunds * monthlyReturnRate;

    // Update funds: add returns, subtract expenses
    if (month > 0) {
      currentFunds += monthlyReturn - currentMonthlyExpenses;
      totalExpenses += currentMonthlyExpenses;
      totalPureIncome += monthlyReturn;
    }

    const currentDate = new Date();
    currentDate.setMonth(currentDate.getMonth() + month);

    data.push({
      month,
      totalFunds: Math.max(0, currentFunds), // Ensure funds don't go negative
      pureIncome: totalPureIncome,
      totalExpenses: totalExpenses,
      label: `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`
    });
  }

  return data;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPercentage(rate: number): string {
  return `${rate.toFixed(2)}%`;
}

export function calculateMonthlyExpenseTotal(monthlyExpenses: Array<{ amount: number }>): number {
  return monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);
}
