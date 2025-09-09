'use client';

import { CalculatorSettings, ChartDataPoint } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, TrendingDown, DollarSign, Calendar, Target, Percent } from 'lucide-react';

interface StatsDashboardProps {
  settings: CalculatorSettings;
  chartData: ChartDataPoint[];
}

export function StatsDashboard({ settings, chartData }: StatsDashboardProps) {
  const finalData = chartData[chartData.length - 1];
  const totalMonthlyExpenses = settings.monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const totalExpectedReturn = finalData?.pureIncome || 0;
  const finalWealth = finalData?.totalFunds || 0;
  const wealthMultiplier = finalWealth > 0 ? (finalWealth / settings.initialFunds) : 1;

  // 计算财富自由年数（当投资收益能覆盖年度支出时）
  const annualExpenses = totalMonthlyExpenses * 12;
  const freedomYears = chartData.findIndex(data => {
    const monthlyReturn = data.totalFunds * (settings.expectedReturnRate / 100 / 12);
    return monthlyReturn >= totalMonthlyExpenses;
  });

  const stats = [
    {
      title: "当前资产",
      value: `¥${settings.initialFunds.toLocaleString('zh-CN')}`,
      change: "+0%",
      changeType: "neutral" as const,
      icon: DollarSign,
      color: "blue"
    },
    {
      title: `${settings.calculationYears}年后资产`,
      value: `¥${Math.round(finalWealth).toLocaleString('zh-CN')}`,
      change: `+${((wealthMultiplier - 1) * 100).toFixed(1)}%`,
      changeType: "positive" as const,
      icon: TrendingUp,
      color: "green"
    },
    {
      title: "累计收益",
      value: `¥${Math.round(totalExpectedReturn).toLocaleString('zh-CN')}`,
      change: `${(totalExpectedReturn / settings.initialFunds * 100).toFixed(1)}%`,
      changeType: "positive" as const,
      icon: Target,
      color: "emerald"
    },
    {
      title: "月度支出",
      value: `¥${totalMonthlyExpenses.toLocaleString('zh-CN')}`,
      change: `年支出 ¥${annualExpenses.toLocaleString('zh-CN')}`,
      changeType: "neutral" as const,
      icon: TrendingDown,
      color: "red"
    },
    {
      title: "年化收益率",
      value: `${settings.expectedReturnRate}%`,
      change: `通胀率 ${settings.inflationRate}%`,
      changeType: "neutral" as const,
      icon: Percent,
      color: "purple"
    },
    {
      title: "财富自由时间",
      value: freedomYears > 0 ? `${Math.round(freedomYears / 12)}年` : "未达成",
      change: freedomYears > 0 ? `第${freedomYears}个月` : "需调整参数",
      changeType: freedomYears > 0 ? "positive" as const : "negative" as const,
      icon: Calendar,
      color: "indigo"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "bg-blue-50 border-blue-200 text-blue-700",
      green: "bg-green-50 border-green-200 text-green-700",
      emerald: "bg-emerald-50 border-emerald-200 text-emerald-700",
      red: "bg-red-50 border-red-200 text-red-700",
      purple: "bg-purple-50 border-purple-200 text-purple-700",
      indigo: "bg-indigo-50 border-indigo-200 text-indigo-700"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const getChangeColor = (changeType: string) => {
    switch (changeType) {
      case "positive": return "text-green-600";
      case "negative": return "text-red-600";
      default: return "text-gray-600";
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} className={`${getColorClasses(stat.color)} border transition-all hover:shadow-md`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <Icon className="h-4 w-4 opacity-70" />
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold mb-1">
                {stat.value}
              </div>
              <p className={`text-xs ${getChangeColor(stat.changeType)}`}>
                {stat.change}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
