'use client';

import { CalculatorSettings } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface SettingsFormProps {
  settings: CalculatorSettings;
  onChange: (settings: CalculatorSettings) => void;
}

export function SettingsForm({ settings, onChange }: SettingsFormProps) {
  const updateSetting = (key: keyof CalculatorSettings, value: number) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <Card className="bg-white/90 backdrop-blur-sm shadow-xl border-0">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-lg border-b border-gray-100">
        <CardTitle className="flex items-center gap-2 text-lg">
          <div className="p-2 bg-blue-500 rounded-lg">
            <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
            </svg>
          </div>
          基础设置
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 p-6">
        <div className="space-y-2">
          <Label htmlFor="initialFunds" className="text-sm font-semibold text-gray-700">
            当前资金量 (¥)
          </Label>
          <Input
            id="initialFunds"
            type="number"
            value={settings.initialFunds}
            onChange={(e) => updateSetting('initialFunds', parseFloat(e.target.value) || 0)}
            placeholder="1000000"
            className="text-lg font-semibold border-2 focus:border-blue-400"
          />
          <p className="text-xs text-gray-500">
            你目前拥有的投资资金总额
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="expectedReturnRate" className="text-sm font-semibold text-gray-700">
            预期年化收益率 (%)
          </Label>
          <Input
            id="expectedReturnRate"
            type="number"
            step="0.1"
            value={settings.expectedReturnRate}
            onChange={(e) => updateSetting('expectedReturnRate', parseFloat(e.target.value) || 0)}
            placeholder="7.0"
            className="border-2 focus:border-green-400"
          />
          <p className="text-xs text-gray-500">
            投资组合的预期年化回报率，例如：7% 输入 7
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="inflationRate" className="text-sm font-semibold text-gray-700">
            通货膨胀率 (%)
          </Label>
          <Input
            id="inflationRate"
            type="number"
            step="0.1"
            value={settings.inflationRate}
            onChange={(e) => updateSetting('inflationRate', parseFloat(e.target.value) || 0)}
            placeholder="3.0"
            className="border-2 focus:border-orange-400"
          />
          <p className="text-xs text-gray-500">
            用于调整未来支出增长，中国历史平均约 3%
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="calculationYears" className="text-sm font-semibold text-gray-700">
            计算年限 (年)
          </Label>
          <Input
            id="calculationYears"
            type="number"
            value={settings.calculationYears}
            onChange={(e) => updateSetting('calculationYears', parseInt(e.target.value) || 0)}
            placeholder="40"
            className="border-2 focus:border-purple-400"
          />
          <p className="text-xs text-gray-500">
            财富增长的预测时间跨度，通常为 20-50 年
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
