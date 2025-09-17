import { useQuery } from "@tanstack/react-query";
import type { MoodEntry, JournalEntry } from "@shared/schema";
import { formatDate } from "@/lib/quotes";
import { History } from "lucide-react";

interface CombinedEntry {
  date: string;
  mood?: MoodEntry;
  journal?: JournalEntry;
}

export default function RecentEntries() {
  const { data: moodEntries, isLoading: moodLoading } = useQuery<MoodEntry[]>({
    queryKey: ["/api/moods"],
  });

  const { data: journalEntries, isLoading: journalLoading } = useQuery<JournalEntry[]>({
    queryKey: ["/api/journals"],
  });

  if (moodLoading || journalLoading) {
    return (
      <div className="bg-card rounded-lg border border-border shadow-sm p-6 fade-in">
        <div className="animate-pulse">
          <div className="h-6 bg-muted rounded w-1/2 mb-4"></div>
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-20 bg-muted rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Combine mood and journal entries by date
  const allDates = new Set([
    ...(moodEntries?.map(e => e.date) || []),
    ...(journalEntries?.map(e => e.date) || [])
  ]);

  const combinedEntries: CombinedEntry[] = Array.from(allDates)
    .map(date => ({
      date,
      mood: moodEntries?.find(e => e.date === date),
      journal: journalEntries?.find(e => e.date === date),
    }))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  const getPreviewText = (content: string): string => {
    return content.length > 80 ? content.substring(0, 80) + "..." : content;
  };

  const getTimeFromDate = (dateStr: string): string => {
    // For demo purposes, return a time based on the date
    const date = new Date(dateStr);
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-sm p-6 fade-in">
      <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
        <History className="mr-3 text-primary" size={20} />
        Recent Entries
      </h3>
      
      <div className="space-y-4">
        {combinedEntries.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground" data-testid="text-no-entries">No entries yet. Start by recording your mood or writing in your journal!</p>
          </div>
        ) : (
          combinedEntries.map((entry) => (
            <div 
              key={entry.date}
              className="p-4 bg-muted/30 rounded-lg border border-border/50 hover:border-primary/30 transition-colors duration-200 cursor-pointer"
              data-testid={`entry-${entry.date}`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl" data-testid={`emoji-${entry.date}`}>
                    {entry.mood?.emoji || "📝"}
                  </span>
                  <span className="font-medium text-foreground" data-testid={`date-${entry.date}`}>
                    {formatDate(entry.date)}
                  </span>
                </div>
                <span className="text-sm text-muted-foreground" data-testid={`time-${entry.date}`}>
                  {getTimeFromDate(entry.date)}
                </span>
              </div>
              {entry.journal && (
                <p className="text-sm text-muted-foreground line-clamp-2" data-testid={`preview-${entry.date}`}>
                  {getPreviewText(entry.journal.content)}
                </p>
              )}
              {!entry.journal && entry.mood && (
                <p className="text-sm text-muted-foreground" data-testid={`mood-only-${entry.date}`}>
                  Mood: {entry.mood.mood} (intensity: {entry.mood.intensity}/10)
                </p>
              )}
            </div>
          ))
        )}
      </div>
      
      {combinedEntries.length > 0 && (
        <div className="mt-4 text-center">
          <button className="text-sm text-primary hover:text-primary/80 transition-colors duration-200" data-testid="button-view-all-entries">
            View All Entries →
          </button>
        </div>
      )}
    </div>
  );
}
