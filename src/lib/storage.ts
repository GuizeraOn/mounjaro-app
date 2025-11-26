// LocalStorage utilities for Mounjaro Casero App

export interface UserData {
  userEmail: string;
  userPlan: string;
  userSegment: string;
  userName?: string;
}

export interface DoseRecord {
  date: string; // YYYY-MM-DD format
  completed: boolean;
  timestamp: number;
}

export interface AppState {
  userData: UserData | null;
  doseHistory: DoseRecord[];
  currentStreak: number;
  readModules: string[];
}

const STORAGE_KEYS = {
  USER_DATA: 'mounjaro_user_data',
  DOSE_HISTORY: 'mounjaro_dose_history',
  READ_MODULES: 'mounjaro_read_modules',
  WATER_LOGS: 'mounjaro_water_logs',
  EMOTION_LOGS: 'mounjaro_emotion_logs',
};

// User Data Management
export const saveUserData = (data: UserData): void => {
  localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(data));
};

export const getUserData = (): UserData | null => {
  const data = localStorage.getItem(STORAGE_KEYS.USER_DATA);
  return data ? JSON.parse(data) : null;
};

export const clearUserData = (): void => {
  localStorage.removeItem(STORAGE_KEYS.USER_DATA);
};

// Dose Tracking
export const getTodayDate = (): string => {
  return new Date().toISOString().split('T')[0];
};

export const getDoseHistory = (): DoseRecord[] => {
  const data = localStorage.getItem(STORAGE_KEYS.DOSE_HISTORY);
  return data ? JSON.parse(data) : [];
};

export const saveDoseHistory = (history: DoseRecord[]): void => {
  localStorage.setItem(STORAGE_KEYS.DOSE_HISTORY, JSON.stringify(history));
};

export const markDoseComplete = (): void => {
  const today = getTodayDate();
  const history = getDoseHistory();

  // Check if today already exists
  const existingIndex = history.findIndex(record => record.date === today);

  if (existingIndex >= 0) {
    history[existingIndex].completed = true;
    history[existingIndex].timestamp = Date.now();
  } else {
    history.push({
      date: today,
      completed: true,
      timestamp: Date.now(),
    });
  }

  saveDoseHistory(history);
};

export const isTodayDoseComplete = (): boolean => {
  const today = getTodayDate();
  const history = getDoseHistory();
  const todayRecord = history.find(record => record.date === today);
  return todayRecord?.completed || false;
};

export const calculateStreak = (): number => {
  const history = getDoseHistory().sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  if (history.length === 0 || !history[0].completed) return 0;

  let streak = 0;
  const today = new Date();

  for (let i = 0; i < history.length; i++) {
    const recordDate = new Date(history[i].date);
    const expectedDate = new Date(today);
    expectedDate.setDate(today.getDate() - i);

    if (
      recordDate.toISOString().split('T')[0] === expectedDate.toISOString().split('T')[0] &&
      history[i].completed
    ) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
};

// Module Reading Tracking
export const getReadModules = (): string[] => {
  const data = localStorage.getItem(STORAGE_KEYS.READ_MODULES);
  return data ? JSON.parse(data) : [];
};

export const markModuleAsRead = (moduleId: string): void => {
  const readModules = getReadModules();
  if (!readModules.includes(moduleId)) {
    readModules.push(moduleId);
    localStorage.setItem(STORAGE_KEYS.READ_MODULES, JSON.stringify(readModules));
  }
};

export const isModuleRead = (moduleId: string): boolean => {
  return getReadModules().includes(moduleId);
};

// Water Tracker
export interface WaterLog {
  date: string;
  count: number;
}

export const getWaterIntake = (): number => {
  const today = getTodayDate();
  const data = localStorage.getItem(STORAGE_KEYS.WATER_LOGS);
  if (!data) return 0;

  const logs: WaterLog[] = JSON.parse(data);
  const todayLog = logs.find(l => l.date === today);
  return todayLog ? todayLog.count : 0;
};

export const updateWaterIntake = (count: number): void => {
  const today = getTodayDate();
  const data = localStorage.getItem(STORAGE_KEYS.WATER_LOGS);
  let logs: WaterLog[] = data ? JSON.parse(data) : [];

  const existingIndex = logs.findIndex(l => l.date === today);
  if (existingIndex >= 0) {
    logs[existingIndex].count = count;
  } else {
    logs.push({ date: today, count });
  }

  localStorage.setItem(STORAGE_KEYS.WATER_LOGS, JSON.stringify(logs));
};

// Emotion Diary
export interface EmotionLog {
  id: string;
  date: string;
  timestamp: number;
  mood: 'happy' | 'neutral' | 'sad' | 'energetic' | 'tired' | 'anxious';
  note: string;
}

export const saveEmotionLog = (log: Omit<EmotionLog, 'id' | 'date' | 'timestamp'>): void => {
  const logs = getEmotionLogs();
  const newLog: EmotionLog = {
    ...log,
    id: crypto.randomUUID(),
    date: getTodayDate(),
    timestamp: Date.now(),
  };

  logs.unshift(newLog);
  localStorage.setItem(STORAGE_KEYS.EMOTION_LOGS, JSON.stringify(logs));
};

export const getEmotionLogs = (): EmotionLog[] => {
  const data = localStorage.getItem(STORAGE_KEYS.EMOTION_LOGS);
  return data ? JSON.parse(data) : [];
};


