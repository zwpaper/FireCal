'use client';

import { useState } from 'react';
import { ExpenseItem } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Trash2, Plus } from 'lucide-react';

interface ExpenseFormProps {
  expenses: ExpenseItem[];
  onChange: (expenses: ExpenseItem[]) => void;
}

export function ExpenseForm({ expenses, onChange }: ExpenseFormProps) {
  const [newCategory, setNewCategory] = useState('');
  const [newAmount, setNewAmount] = useState('');

  const addExpense = () => {
    if (newCategory.trim() && newAmount.trim()) {
      const newExpense: ExpenseItem = {
        id: Date.now().toString(),
        category: newCategory.trim(),
        amount: parseFloat(newAmount) || 0,
      };
      onChange([...expenses, newExpense]);
      setNewCategory('');
      setNewAmount('');
    }
  };

  const removeExpense = (id: string) => {
    onChange(expenses.filter(expense => expense.id !== id));
  };

  const updateExpense = (id: string, field: 'category' | 'amount', value: string | number) => {
    onChange(expenses.map(expense =>
      expense.id === id
        ? { ...expense, [field]: field === 'amount' ? parseFloat(value as string) || 0 : value }
        : expense
    ));
  };

  const totalMonthlyExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <Card className="bg-white/90 backdrop-blur-sm shadow-xl border-0">
      <CardHeader className="bg-gradient-to-r from-red-50 to-pink-50 rounded-t-lg border-b border-gray-100">
        <CardTitle className="flex items-center gap-2 text-lg">
          <div className="p-2 bg-red-500 rounded-lg">
            <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          每月固定支出
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 p-6">
        {/* Existing Expenses */}
        <div className="space-y-3">
          {expenses.map((expense, index) => (
            <div key={expense.id} className="flex gap-3 items-end p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
              <div className="flex-1 space-y-1">
                <Label className="text-xs font-medium text-gray-600">类别</Label>
                <Input
                  value={expense.category}
                  onChange={(e) => updateExpense(expense.id, 'category', e.target.value)}
                  placeholder="支出类别"
                  className="border-0 bg-white shadow-sm"
                />
              </div>
              <div className="w-32 space-y-1">
                <Label className="text-xs font-medium text-gray-600">金额 (¥)</Label>
                <Input
                  type="number"
                  value={expense.amount}
                  onChange={(e) => updateExpense(expense.id, 'amount', e.target.value)}
                  placeholder="0"
                  className="border-0 bg-white shadow-sm font-semibold text-right"
                />
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeExpense(expense.id)}
                className="text-red-500 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>

        {/* Add New Expense */}
        <div className="border-t border-gray-200 pt-4">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
            <Label className="text-sm font-semibold text-gray-700 mb-3 block">添加新支出</Label>
            <div className="flex gap-3 items-end">
              <div className="flex-1 space-y-1">
                <Label className="text-xs font-medium text-gray-600">类别</Label>
                <Input
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="例如：医疗、保险、旅游..."
                  className="bg-white border-green-200 focus:border-green-400"
                />
              </div>
              <div className="w-32 space-y-1">
                <Label className="text-xs font-medium text-gray-600">金额 (¥)</Label>
                <Input
                  type="number"
                  value={newAmount}
                  onChange={(e) => setNewAmount(e.target.value)}
                  placeholder="0"
                  className="bg-white border-green-200 focus:border-green-400 text-right font-semibold"
                />
              </div>
              <Button
                onClick={addExpense}
                size="icon"
                className="bg-green-500 hover:bg-green-600 text-white"
                disabled={!newCategory.trim() || !newAmount.trim()}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Total */}
        <div className="border-t border-gray-200 pt-4">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-600 mb-1">每月总支出</p>
            <p className="text-2xl font-bold text-blue-600">
              ¥{totalMonthlyExpenses.toLocaleString('zh-CN')}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              年支出 ¥{(totalMonthlyExpenses * 12).toLocaleString('zh-CN')}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
