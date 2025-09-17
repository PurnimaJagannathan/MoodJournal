import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import type { MoodEntry } from "@shared/schema";

export default function CalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const { data: moodEntries } = useQuery<MoodEntry[]>({
    queryKey: ["/api/moods"],
  });

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Get first day of month and number of days
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();

  // Create calendar grid
  const calendarDays = [];
  
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < startingDayOfWeek; i++) {
    const prevMonthDay = new Date(year, month, -(startingDayOfWeek - 1 - i));
    calendarDays.push({
      day: prevMonthDay.getDate(),
      date: prevMonthDay.toISOString().split('T')[0],
      isCurrentMonth: false,
    });
  }

  // Add days of current month
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    calendarDays.push({
      day,
      date: date.toISOString().split('T')[0],
      isCurrentMonth: true,
    });
  }

  // Add days from next month to fill the grid
  const remainingCells = 42 - calendarDays.length; // 6 rows × 7 days = 42 cells
  for (let day = 1; day <= remainingCells; day++) {
    const nextMonthDay = new Date(year, month + 1, day);
    calendarDays.push({
      day,
      date: nextMonthDay.toISOString().split('T')[0],
      isCurrentMonth: false,
    });
  }

  const getMoodForDate = (dateStr: string) => {
    return moodEntries?.find(entry => entry.date === dateStr);
  };

  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="bg-card rounded-lg border border-border shadow-sm p-6 fade-in">
      <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
        <CalendarIcon className="mr-3 text-primary" size={20} />
        Calendar View
      </h3>
      
      <div className="grid grid-cols-7 gap-1 mb-4">
        {/* Calendar Header */}
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-center py-2 text-sm font-medium text-muted-foreground">
            {day}
          </div>
        ))}
        
        {/* Calendar Days */}
        {calendarDays.slice(0, 35).map((dayInfo, index) => {
          const mood = getMoodForDate(dayInfo.date);
          const isToday = dayInfo.date === today;
          
          return (
            <div
              key={index}
              className={`aspect-square flex flex-col items-center justify-center p-1 rounded transition-colors duration-200 cursor-pointer ${
                isToday
                  ? "bg-primary/10 border border-primary/30"
                  : mood
                  ? "bg-accent/10 border border-accent/30"
                  : dayInfo.isCurrentMonth
                  ? "hover:bg-muted/50"
                  : "opacity-50"
              }`}
              data-testid={`calendar-day-${dayInfo.date}`}
            >
              <span className={`text-sm ${
                dayInfo.isCurrentMonth ? "text-foreground" : "text-muted-foreground"
              } ${isToday ? "font-medium" : ""}`}>
                {dayInfo.day}
              </span>
              {mood && (
                <span className="text-xs" data-testid={`calendar-mood-${dayInfo.date}`}>
                  {mood.emoji}
                </span>
              )}
            </div>
          );
        })}
      </div>
      
      <div className="flex items-center justify-between mt-4">
        <button 
          className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors duration-200"
          onClick={previousMonth}
          data-testid="button-previous-month"
        >
          <ChevronLeft size={16} />
          <span>Previous</span>
        </button>
        <h4 className="font-medium text-foreground" data-testid="text-current-month">
          {monthName}
        </h4>
        <button 
          className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors duration-200"
          onClick={nextMonth}
          data-testid="button-next-month"
        >
          <span>Next</span>
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
