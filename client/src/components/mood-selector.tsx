import { useState, useEffect } from "react";
import { MOODS } from "@/lib/quotes";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { getTodayDate } from "@/lib/quotes";
import type { MoodEntry, InsertMoodEntry } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export default function MoodSelector() {
  const today = getTodayDate();
  const [selectedMood, setSelectedMood] = useState<string>("");
  const [intensity, setIntensity] = useState<number>(5);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: todayMood, isLoading } = useQuery<MoodEntry>({
    queryKey: ["/api/mood", today],
    retry: false,
    meta: {
      onError: () => {
        // Entry doesn't exist yet, that's fine
      }
    }
  });

  const saveMoodMutation = useMutation({
    mutationFn: async (moodData: InsertMoodEntry) => {
      if (todayMood) {
        const response = await apiRequest("PUT", `/api/mood/${today}`, moodData);
        return response.json();
      } else {
        const response = await apiRequest("POST", "/api/mood", moodData);
        return response.json();
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/mood"] });
      queryClient.invalidateQueries({ queryKey: ["/api/moods"] });
      toast({
        title: "Mood saved!",
        description: "Your mood entry has been recorded.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save mood entry. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleMoodSelect = (moodId: string) => {
    const mood = MOODS.find(m => m.id === moodId);
    if (!mood) return;

    setSelectedMood(moodId);
    
    saveMoodMutation.mutate({
      date: today,
      mood: moodId,
      emoji: mood.emoji,
      intensity,
    });
  };

  const handleIntensityChange = (newIntensity: number) => {
    setIntensity(newIntensity);
    
    if (selectedMood || todayMood) {
      const mood = MOODS.find(m => m.id === (selectedMood || todayMood?.mood));
      if (mood) {
        saveMoodMutation.mutate({
          date: today,
          mood: mood.id,
          emoji: mood.emoji,
          intensity: newIntensity,
        });
      }
    }
  };

  // Initialize state from existing data
  useEffect(() => {
    if (todayMood && !selectedMood) {
      setSelectedMood(todayMood.mood);
      setIntensity(todayMood.intensity);
    }
  }, [todayMood, selectedMood]);

  if (isLoading) {
    return (
      <div className="bg-card rounded-lg border border-border shadow-sm p-6 fade-in">
        <div className="animate-pulse">
          <div className="h-6 bg-muted rounded w-1/3 mb-4"></div>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 mb-6">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="h-20 bg-muted rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border shadow-sm p-6 fade-in">
      <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
        <span className="mr-3 text-primary">😊</span>
        Today's Mood
      </h3>
      <p className="text-muted-foreground mb-6">Select the emotion that best represents how you're feeling right now.</p>
      
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 mb-6">
        {MOODS.map((mood) => (
          <button
            key={mood.id}
            className={`mood-emoji flex flex-col items-center p-4 rounded-lg border-2 transition-all duration-200 ${
              (selectedMood || todayMood?.mood) === mood.id
                ? "border-primary bg-primary/10 selected"
                : "border-transparent hover:border-primary/30 hover:bg-muted/50"
            }`}
            onClick={() => handleMoodSelect(mood.id)}
            disabled={saveMoodMutation.isPending}
            data-testid={`mood-${mood.id}`}
          >
            <span className="text-3xl mb-2">{mood.emoji}</span>
            <span className="text-sm font-medium text-foreground">{mood.label}</span>
          </button>
        ))}
      </div>
      
      <div className="border-t border-border pt-4">
        <label className="block text-sm font-medium text-foreground mb-2">Mood Intensity</label>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-muted-foreground">Low</span>
          <input
            type="range"
            min="1"
            max="10"
            value={intensity}
            onChange={(e) => handleIntensityChange(parseInt(e.target.value))}
            className="flex-1 h-2 bg-muted rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${intensity * 10}%, var(--muted) ${intensity * 10}%, var(--muted) 100%)`
            }}
            disabled={saveMoodMutation.isPending}
            data-testid="slider-intensity"
          />
          <span className="text-sm text-muted-foreground">High</span>
          <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded" data-testid="text-intensity-value">
            {intensity}
          </span>
        </div>
      </div>
    </div>
  );
}
