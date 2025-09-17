import { useQuery } from "@tanstack/react-query";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import type { MoodEntry } from "@shared/schema";
import { TrendingUp } from "lucide-react";

export default function MoodTrendsChart() {
  const { data: moodEntries, isLoading } = useQuery<MoodEntry[]>({
    queryKey: ["/api/moods"],
  });

  if (isLoading) {
    return (
      <div className="bg-card rounded-lg border border-border shadow-sm p-6 fade-in">
        <div className="animate-pulse">
          <div className="h-6 bg-muted rounded w-1/2 mb-4"></div>
          <div className="h-64 bg-muted rounded"></div>
        </div>
      </div>
    );
  }

  // Get last 7 days of data
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date.toISOString().split('T')[0];
  });

  const chartData = last7Days.map(date => {
    const entry = moodEntries?.find(e => e.date === date);
    const dayName = new Date(date).toLocaleDateString('en-US', { weekday: 'short' });
    
    return {
      day: dayName,
      intensity: entry?.intensity || 0,
      mood: entry?.emoji || '',
    };
  });

  const average = moodEntries?.length 
    ? (moodEntries.reduce((sum, entry) => sum + entry.intensity, 0) / moodEntries.length).toFixed(1)
    : "0";

  return (
    <div className="bg-card rounded-lg border border-border shadow-sm p-6 fade-in">
      <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
        <TrendingUp className="mr-3 text-primary" size={20} />
        Mood Trends (Last 7 Days)
      </h3>
      
      <div className="h-64 w-full" data-testid="chart-mood-trends">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <XAxis 
              dataKey="day" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
              domain={[0, 10]}
            />
            <Tooltip 
              content={({ active, payload, label }) => {
                if (active && payload && payload[0]) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
                      <p className="text-sm font-medium">{label}</p>
                      <p className="text-sm text-muted-foreground">
                        Intensity: {payload[0].value}/10 {data.mood}
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar 
              dataKey="intensity" 
              fill="var(--chart-1)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Average: <span className="font-medium text-primary" data-testid="text-mood-average">{average}</span>/10
        </div>
        <button className="text-sm text-primary hover:text-primary/80 transition-colors duration-200" data-testid="button-view-details">
          View Details →
        </button>
      </div>
    </div>
  );
}
