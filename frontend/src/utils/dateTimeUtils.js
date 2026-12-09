export const getTodayISO = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const formatDate = (date = new Date()) => {
  const d = typeof date === 'string' ? new Date(date) : date;
  const day = String(d.getDate()).padStart(2, '0');
  const month = d.toLocaleString('en-US', { month: 'long' });
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
};

export const formatTime = (date = new Date()) => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
};

export const formatDateTime = (date = new Date()) => {
  const d = typeof date === 'string' ? new Date(date) : date;
  const day = String(d.getDate()).padStart(2, '0');
  const month = d.toLocaleString('en-US', { month: 'short' });
  const year = d.getFullYear();
  const time = formatTime(d);
  return `${day} ${month} ${year} ${time}`;
};

export const getGreeting = (hour = new Date().getHours()) => {
  if (hour >= 5 && hour < 12) return 'Good Morning';
  if (hour >= 12 && hour < 17) return 'Good Afternoon';
  if (hour >= 17 && hour < 21) return 'Good Evening';
  return 'Good Night';
};

export const getWeekNumber = (d = new Date()) => {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  return Math.ceil(((date - yearStart) / 86400000 + 1) / 7);
};

export const getQuarter = (d = new Date()) => {
  const month = d.getMonth() + 1;
  return `Q${Math.ceil(month / 3)}`;
};

export const isToday = (dateInput) => {
  const today = getTodayISO();
  const check = typeof dateInput === 'string' ? dateInput.substring(0, 10) : getTodayISO(dateInput);
  return today === check;
};

export const isYesterday = (dateInput) => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayISO = getTodayISO(yesterday);
  const check = typeof dateInput === 'string' ? dateInput.substring(0, 10) : getTodayISO(dateInput);
  return yesterdayISO === check;
};

export const getCurrentMonth = (d = new Date()) => {
  return d.toLocaleString('en-US', { month: 'long' });
};

export const getCurrentYear = (d = new Date()) => {
  return d.getFullYear();
};
