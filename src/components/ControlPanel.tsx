'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  BarChart3,
  LineChart,
  Download,
  Upload,
  RotateCcw,
  Settings,
  Eye,
  EyeOff
} from 'lucide-react';

interface ControlPanelProps {
  onExport?: () => void;
  onImport?: (file: File) => void;
  onReset?: () => void;
}

export function ControlPanel({ onExport, onImport, onReset }: ControlPanelProps) {
  const [chartType, setChartType] = useState<'line' | 'bar'>('line');
  const [showExpenses, setShowExpenses] = useState(true);
  const [showIncome, setShowIncome] = useState(true);
  const [showTotal, setShowTotal] = useState(true);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && onImport) {
      onImport(file);
    }
  };

  return (
    <Card className="bg-white shadow-lg border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Settings className="h-5 w-5" />
          控制面板
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* 图表控制 */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold text-gray-700">图表设置</Label>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant={chartType === 'line' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setChartType('line')}
              className="flex items-center gap-1"
            >
              <LineChart className="h-4 w-4" />
              线图
            </Button>
            <Button
              variant={chartType === 'bar' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setChartType('bar')}
              className="flex items-center gap-1"
            >
              <BarChart3 className="h-4 w-4" />
              柱图
            </Button>
          </div>
        </div>

        {/* 显示控制 */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold text-gray-700">显示控制</Label>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">总资产</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowTotal(!showTotal)}
                className={showTotal ? 'text-blue-600' : 'text-gray-400'}
              >
                {showTotal ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">累计收益</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowIncome(!showIncome)}
                className={showIncome ? 'text-green-600' : 'text-gray-400'}
              >
                {showIncome ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">累计支出</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowExpenses(!showExpenses)}
                className={showExpenses ? 'text-red-600' : 'text-gray-400'}
              >
                {showExpenses ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>

        {/* 数据操作 */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold text-gray-700">数据操作</Label>
          <div className="grid grid-cols-1 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onExport}
              className="flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              导出配置
            </Button>

            <div className="relative">
              <input
                type="file"
                accept=".json"
                onChange={handleFileUpload}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <Button
                variant="outline"
                size="sm"
                className="w-full flex items-center gap-2"
              >
                <Upload className="h-4 w-4" />
                导入配置
              </Button>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={onReset}
              className="flex items-center gap-2 text-orange-600 border-orange-200 hover:bg-orange-50"
            >
              <RotateCcw className="h-4 w-4" />
              重置所有
            </Button>
          </div>
        </div>

        {/* 快速设置 */}
        <div className="space-y-3">
          <Label className="text-sm font-semibold text-gray-700">快速预设</Label>
          <div className="grid grid-cols-1 gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="justify-start text-xs"
              onClick={() => {/* 保守投资 */}}
            >
              🛡️ 保守型 (5% 收益率)
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="justify-start text-xs"
              onClick={() => {/* 平衡投资 */}}
            >
              ⚖️ 平衡型 (7% 收益率)
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="justify-start text-xs"
              onClick={() => {/* 激进投资 */}}
            >
              🚀 激进型 (12% 收益率)
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
