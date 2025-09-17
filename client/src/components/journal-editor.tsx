import { useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { getTodayDate, countWords } from "@/lib/quotes";
import type { JournalEntry, InsertJournalEntry } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { Bold, Italic, Underline, List, ListOrdered, Undo, Redo, Feather } from "lucide-react";

export default function JournalEditor() {
  const today = getTodayDate();
  const [content, setContent] = useState("");
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: todayEntry, isLoading } = useQuery<JournalEntry>({
    queryKey: ["/api/journal", today],
    retry: false,
    meta: {
      onError: () => {
        // Entry doesn't exist yet, that's fine
      }
    }
  });

  const saveJournalMutation = useMutation({
    mutationFn: async (journalData: InsertJournalEntry) => {
      if (todayEntry) {
        const response = await apiRequest("PUT", `/api/journal/${today}`, journalData);
        return response.json();
      } else {
        const response = await apiRequest("POST", "/api/journal", journalData);
        return response.json();
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/journal"] });
      queryClient.invalidateQueries({ queryKey: ["/api/journals"] });
      setLastSaved(new Date());
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save journal entry. Please try again.",
        variant: "destructive",
      });
    }
  });

  // Initialize content from existing entry
  useEffect(() => {
    if (todayEntry && !content) {
      setContent(todayEntry.content);
      setLastSaved(new Date(todayEntry.updatedAt));
    }
  }, [todayEntry, content]);

  // Auto-save functionality
  useEffect(() => {
    if (!content.trim()) return;

    const timeoutId = setTimeout(() => {
      const wordCount = countWords(content);
      saveJournalMutation.mutate({
        date: today,
        content,
        wordCount,
      });
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, [content, today, saveJournalMutation]);

  const handleSave = () => {
    const wordCount = countWords(content);
    saveJournalMutation.mutate({
      date: today,
      content,
      wordCount,
    });
    
    toast({
      title: "Entry saved!",
      description: "Your journal entry has been saved.",
    });
  };

  const wordCount = countWords(content);
  const timeSinceLastSaved = lastSaved ? Math.floor((Date.now() - lastSaved.getTime()) / 1000 / 60) : null;

  if (isLoading) {
    return (
      <div className="bg-card rounded-lg border border-border shadow-sm p-6 fade-in">
        <div className="animate-pulse">
          <div className="h-6 bg-muted rounded w-1/3 mb-4"></div>
          <div className="h-40 bg-muted rounded mb-4"></div>
          <div className="flex justify-between">
            <div className="h-4 bg-muted rounded w-1/4"></div>
            <div className="h-8 bg-muted rounded w-20"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border shadow-sm p-6 fade-in">
      <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
        <Feather className="mr-3 text-primary" size={20} />
        Today's Thoughts
      </h3>
      <p className="text-muted-foreground mb-6">Write down your thoughts, experiences, or reflections from today. This is your safe space.</p>
      
      {/* Rich Text Editor Toolbar */}
      <div className="border border-border rounded-t-lg bg-muted/30 p-3 flex items-center space-x-1 flex-wrap gap-2">
        <button className="p-2 rounded hover:bg-background transition-colors duration-200" data-testid="button-bold">
          <Bold className="text-muted-foreground" size={16} />
        </button>
        <button className="p-2 rounded hover:bg-background transition-colors duration-200" data-testid="button-italic">
          <Italic className="text-muted-foreground" size={16} />
        </button>
        <button className="p-2 rounded hover:bg-background transition-colors duration-200" data-testid="button-underline">
          <Underline className="text-muted-foreground" size={16} />
        </button>
        <div className="w-px h-6 bg-border mx-2"></div>
        <button className="p-2 rounded hover:bg-background transition-colors duration-200" data-testid="button-bullet-list">
          <List className="text-muted-foreground" size={16} />
        </button>
        <button className="p-2 rounded hover:bg-background transition-colors duration-200" data-testid="button-numbered-list">
          <ListOrdered className="text-muted-foreground" size={16} />
        </button>
        <div className="w-px h-6 bg-border mx-2"></div>
        <button className="p-2 rounded hover:bg-background transition-colors duration-200" data-testid="button-undo">
          <Undo className="text-muted-foreground" size={16} />
        </button>
        <button className="p-2 rounded hover:bg-background transition-colors duration-200" data-testid="button-redo">
          <Redo className="text-muted-foreground" size={16} />
        </button>
      </div>
      
      {/* Text Editor Area */}
      <textarea 
        className="w-full h-40 p-4 border-x border-b border-border rounded-b-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200 bg-background" 
        placeholder="What's on your mind today? Share your thoughts, feelings, or experiences..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        data-testid="textarea-journal-content"
      />
      
      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-muted-foreground">
            <span data-testid="text-word-count">{wordCount}</span> words
          </span>
          {lastSaved && (
            <span className="text-sm text-muted-foreground">
              Last saved: <span data-testid="text-last-saved">
                {timeSinceLastSaved === 0 ? "just now" : `${timeSinceLastSaved} minutes ago`}
              </span>
            </span>
          )}
        </div>
        <div className="flex items-center space-x-3">
          <button 
            className="px-4 py-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
            disabled={saveJournalMutation.isPending}
            data-testid="button-save-draft"
          >
            {saveJournalMutation.isPending ? "Saving..." : "Save Draft"}
          </button>
          <button 
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-200 font-medium"
            onClick={handleSave}
            disabled={saveJournalMutation.isPending}
            data-testid="button-save-entry"
          >
            Save Entry
          </button>
        </div>
      </div>
    </div>
  );
}
