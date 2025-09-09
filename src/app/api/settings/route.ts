import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { CalculatorSettings } from '@/types';

// 确保数据目录存在
const DATA_DIR = path.join(process.cwd(), 'data');
const SETTINGS_FILE = path.join(DATA_DIR, 'settings.json');

const defaultSettings: CalculatorSettings = {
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
};

async function ensureDataDirectory(): Promise<void> {
  try {
    await fs.access(DATA_DIR);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
}

// GET - 加载设置
export async function GET(): Promise<NextResponse> {
  try {
    await ensureDataDirectory();
    const data = await fs.readFile(SETTINGS_FILE, 'utf-8');
    const settings = JSON.parse(data);
    return NextResponse.json(settings);
  } catch (error) {
    // 如果文件不存在或读取失败，返回默认设置
    console.log('Loading default settings:', error);
    return NextResponse.json(defaultSettings);
  }
}

// POST - 保存设置
export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const settings: CalculatorSettings = await request.json();

    // 验证数据结构
    if (!settings || typeof settings !== 'object') {
      return NextResponse.json(
        { error: 'Invalid settings data' },
        { status: 400 }
      );
    }

    await ensureDataDirectory();
    await fs.writeFile(SETTINGS_FILE, JSON.stringify(settings, null, 2));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to save settings:', error);
    return NextResponse.json(
      { error: 'Failed to save settings' },
      { status: 500 }
    );
  }
}
