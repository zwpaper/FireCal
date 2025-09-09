'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { ChartDataPoint } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface WealthChartProps {
  data: ChartDataPoint[];
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    color: string;
    dataKey: string;
    value: number;
    payload: ChartDataPoint;
  }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const currentYear = Math.floor(data.month / 12);
    const currentMonth = data.month % 12;

    return (
      <div className="p-4 min-w-[280px]">
        <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-100">
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          <p className="font-semibold text-gray-800">
            第{currentYear}年{currentMonth}月 ({data.label})
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded"></div>
              <span className="text-sm font-medium text-gray-700">总资产</span>
            </div>
            <span className="font-semibold text-blue-600">
              ¥{data.totalFunds.toLocaleString('zh-CN', {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              })}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span className="text-sm font-medium text-gray-700">累计收益</span>
            </div>
            <span className="font-semibold text-green-600">
              ¥{data.pureIncome.toLocaleString('zh-CN', {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              })}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded"></div>
              <span className="text-sm font-medium text-gray-700">累计支出</span>
            </div>
            <span className="font-semibold text-red-600">
              ¥{data.totalExpenses.toLocaleString('zh-CN', {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              })}
            </span>
          </div>
        </div>

        {/* 增长率信息 */}
        {data.month > 0 && (
          <div className="mt-3 pt-2 border-t border-gray-100">
            <div className="text-xs text-gray-500 space-y-1">
              <div>净资产增长: {((data.totalFunds - data.totalExpenses) / data.totalFunds * 100).toFixed(1)}%</div>
              <div>收益率: {(data.pureIncome / (data.totalFunds - data.pureIncome + data.totalExpenses) * 100).toFixed(1)}%</div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return null;
};

const formatAxisValue = (value: number) => {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)}K`;
  }
  return value.toString();
};

export function WealthChart({ data }: WealthChartProps) {
  return (
    <div className="w-full">
      <div className="h-[500px] lg:h-[600px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 20,
              right: 60,
              left: 60,
              bottom: 60,
            }}
          >
            <defs>
              <linearGradient id="totalFundsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.01}/>
              </linearGradient>
              <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.01}/>
              </linearGradient>
              <linearGradient id="expensesGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0.01}/>
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e5e7eb"
              strokeOpacity={0.6}
            />

            <XAxis
              dataKey="month"
              tickFormatter={(value) => {
                const item = data.find(d => d.month === value);
                if (value % 24 === 0) {
                  return item ? `${item.label.split('-')[0]}年` : '';
                }
                return '';
              }}
              stroke="#6b7280"
              fontSize={12}
              tickMargin={15}
            />

            <YAxis
              tickFormatter={formatAxisValue}
              stroke="#6b7280"
              fontSize={12}
              tickMargin={15}
            />

            <Tooltip
              content={<CustomTooltip />}
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(229, 231, 235, 0.5)',
                borderRadius: '12px',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
              }}
            />

            <Legend
              wrapperStyle={{
                paddingTop: '20px',
                fontSize: '14px',
                fontWeight: '500'
              }}
            />

            {/* 总资产线 - 最粗，蓝色 */}
            <Line
              type="monotone"
              dataKey="totalFunds"
              stroke="#3b82f6"
              strokeWidth={4}
              name="总资产"
              dot={false}
              fill="url(#totalFundsGradient)"
              activeDot={{
                r: 6,
                stroke: '#3b82f6',
                strokeWidth: 2,
                fill: 'white'
              }}
            />

            {/* 累计收益线 - 中等，绿色 */}
            <Line
              type="monotone"
              dataKey="pureIncome"
              stroke="#10b981"
              strokeWidth={3}
              name="累计收益"
              dot={false}
              fill="url(#incomeGradient)"
              strokeDasharray="5 5"
              activeDot={{
                r: 5,
                stroke: '#10b981',
                strokeWidth: 2,
                fill: 'white'
              }}
            />

            {/* 累计支出线 - 细线，红色 */}
            <Line
              type="monotone"
              dataKey="totalExpenses"
              stroke="#ef4444"
              strokeWidth={2}
              name="累计支出"
              dot={false}
              fill="url(#expensesGradient)"
              strokeDasharray="2 2"
              activeDot={{
                r: 4,
                stroke: '#ef4444',
                strokeWidth: 2,
                fill: 'white'
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
