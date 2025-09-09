'use client';

import { useState, useEffect, useMemo } from 'react';
import { CalculatorSettings } from '@/types';
import { calculateWealthProgression } from '@/lib/calculator';
import { loadSettings, saveSettings } from '@/lib/storage';
import { SettingsForm } from '@/components/SettingsForm';
import { ExpenseForm } from '@/components/ExpenseForm';
import { WealthChart } from '@/components/WealthChart';
import { StatsDashboard } from '@/components/StatsDashboard';
import { ControlPanel } from '@/components/ControlPanel';
import { Calculator, TrendingUp, Loader2 } from 'lucide-react';

export default function HomePage() {
  const [settings, setSettings] = useState<CalculatorSettings>({
    initialFunds: 1000000,
    monthlyExpenses: [
      { id: '1', category: '食物', amount: 3000 },
      { id: '2', category: '住房', amount: 5000 },
      { id: '3', category: '交通', amount: 1000 },
      { id: '4', category: '娱乐', amount: 2000 },
    ],
    expectedReturnRate: 7,
    inflationRate: 3,
    calculationYears: 40,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Load settings from server on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const loadedSettings = await loadSettings();
        setSettings(loadedSettings);
      } catch (error) {
        console.error('Failed to load settings:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  // Save settings to server whenever they change (debounced)
  useEffect(() => {
    if (isLoading) return; // Don't save during initial load

    const saveData = async () => {
      setIsSaving(true);
      try {
        await saveSettings(settings);
      } catch (error) {
        console.error('Failed to save settings:', error);
      } finally {
        setIsSaving(false);
      }
    };

    // Debounce saving to avoid excessive API calls
    const timeoutId = setTimeout(saveData, 1000);
    return () => clearTimeout(timeoutId);
  }, [settings, isLoading]);

  // Calculate chart data
  const chartData = useMemo(() => {
    return calculateWealthProgression(settings);
  }, [settings]);

  const handleSettingsChange = (newSettings: CalculatorSettings) => {
    setSettings(newSettings);
  };

  const handleExpensesChange = (expenses: typeof settings.monthlyExpenses) => {
    setSettings(prev => ({ ...prev, monthlyExpenses: expenses }));
  };

  // Handle export/import/reset
  const handleExport = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `fire-cal-settings-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedSettings = JSON.parse(e.target?.result as string);
        setSettings(importedSettings);
      } catch (error) {
        console.error('Failed to import settings:', error);
        alert('导入失败，请检查文件格式');
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (confirm('确定要重置所有设置吗？')) {
      setSettings({
        initialFunds: 1000000,
        monthlyExpenses: [
          { id: '1', category: '食物', amount: 3000 },
          { id: '2', category: '住房', amount: 5000 },
          { id: '3', category: '交通', amount: 1000 },
          { id: '4', category: '娱乐', amount: 2000 },
        ],
        expectedReturnRate: 7,
        inflationRate: 3,
        calculationYears: 40,
      });
    }
  };

  // Calculate final values for display
  const finalData = chartData[chartData.length - 1];
  const totalMonthlyExpenses = settings.monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">加载数据中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header Section */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/50 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Calculator className="h-8 w-8 text-blue-600" />
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  财富自由计算器
                </h1>
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              {isSaving && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  正在保存...
                </div>
              )}
              <div className="text-sm text-gray-500">
                精准复利计算 · 通胀调整
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Stats Dashboard */}
        <div className="mb-8">
          <StatsDashboard settings={settings} chartData={chartData} />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {/* Left Column - Settings */}
          <div className="lg:col-span-1 xl:col-span-1 space-y-6">
            <SettingsForm settings={settings} onChange={handleSettingsChange} />
          </div>

          {/* Center Column - Expenses */}
          <div className="lg:col-span-2 xl:col-span-2 space-y-6">
            <ExpenseForm
              expenses={settings.monthlyExpenses}
              onChange={handleExpensesChange}
            />
          </div>

          {/* Right Column - Control Panel */}
          <div className="lg:col-span-3 xl:col-span-1 space-y-6">
            <ControlPanel
              onExport={handleExport}
              onImport={handleImport}
              onReset={handleReset}
            />
          </div>
        </div>

        {/* Chart Section - Full Width */}
        <div className="mb-8">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">财富增长曲线</h2>
                  <p className="text-sm text-gray-600">
                    基于复利计算的{settings.calculationYears}年财富增长预测
                  </p>
                </div>
              </div>

              <div className="hidden md:flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span className="text-gray-600">总资产</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-gray-600">累计收益</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded"></div>
                  <span className="text-gray-600">累计支出</span>
                </div>
              </div>
            </div>

            <WealthChart data={chartData} />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-gray-200/50">
            <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
            <p className="text-sm text-gray-600">
              此工具仅供参考，实际投资收益可能存在差异。投资有风险，请谨慎决策。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
