import { CalculatorSettings } from '@/types';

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

// API-based storage functions for server persistence
export async function loadSettings(): Promise<CalculatorSettings> {
  try {
    const response = await fetch('/api/settings', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to load settings');
    }

    const settings = await response.json();
    return settings;
  } catch (error) {
    console.error('Failed to load settings from server:', error);
    // 降级到 localStorage 作为备选
    return loadSettingsFromClient();
  }
}

export async function saveSettings(settings: CalculatorSettings): Promise<void> {
  try {
    const response = await fetch('/api/settings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(settings),
    });

    if (!response.ok) {
      throw new Error('Failed to save settings');
    }

    // 同时保存到 localStorage 作为备选
    saveSettingsToClient(settings);
  } catch (error) {
    console.error('Failed to save settings to server:', error);
    // 降级到 localStorage
    saveSettingsToClient(settings);
  }
}

// Client-side storage using localStorage as fallback
export function loadSettingsFromClient(): CalculatorSettings {
  if (typeof window === 'undefined') return defaultSettings;

  try {
    const data = localStorage.getItem('fire-cal-settings');
    return data ? JSON.parse(data) : defaultSettings;
  } catch {
    return defaultSettings;
  }
}

export function saveSettingsToClient(settings: CalculatorSettings): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem('fire-cal-settings', JSON.stringify(settings));
  } catch (error) {
    console.error('Failed to save settings to localStorage:', error);
  }
}
