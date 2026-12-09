
import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  getTodayISO,
  formatDate,
  formatTime,
  formatDateTime,
  getGreeting,
  getWeekNumber,
  getQuarter,
  getCurrentMonth,
  getCurrentYear,
} from '../utils/dateTimeUtils';

const DateTimeContext = createContext();

export const DateTimeProvider = ({ children }) => {
  const [now, setNow] = useState(new Date());

  // Ticking live clock every 1000ms
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const isoDate = getTodayISO(now);
  const dateFormatted = formatDate(now);
  const timeFormatted = formatTime(now);
  const dayOfWeek = now.toLocaleString('en-US', { weekday: 'long' });
  const monthName = getCurrentMonth(now);
  const year = getCurrentYear(now);
  const fullTimestamp = formatDateTime(now);
  const hour = now.getHours();
  const minute = now.getMinutes();
  const second = now.getSeconds();
  const greeting = getGreeting(hour);
  const currentWeek = getWeekNumber(now);
  const currentQuarter = getQuarter(now);

  return (
    <DateTimeContext.Provider
      value={{
        now,
        isoDate,
        dateFormatted,
        timeFormatted,
        dayOfWeek,
        monthName,
        year,
        fullTimestamp,
        hour,
        minute,
        second,
        greeting,
        currentWeek,
        currentQuarter,
      }}
    >
      {children}
    </DateTimeContext.Provider>
  );
};

export const useDateTime = () => useContext(DateTimeContext);
