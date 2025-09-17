export const MOODS = [
  { id: "happy", emoji: "😊", label: "Happy" },
  { id: "sad", emoji: "😢", label: "Sad" },
  { id: "anxious", emoji: "😰", label: "Anxious" },
  { id: "excited", emoji: "🎉", label: "Excited" },
  { id: "calm", emoji: "😌", label: "Calm" },
  { id: "tired", emoji: "😴", label: "Tired" },
  { id: "angry", emoji: "😡", label: "Angry" },
  { id: "confused", emoji: "🤔", label: "Confused" },
  { id: "content", emoji: "😊", label: "Content" },
  { id: "motivated", emoji: "💪", label: "Motivated" },
];

export function getTodayDate(): string {
  return new Date().toISOString().split('T')[0];
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  if (dateStr === today.toISOString().split('T')[0]) {
    return "Today";
  }
  if (dateStr === yesterday.toISOString().split('T')[0]) {
    return "Yesterday";
  }
  
  const daysAgo = Math.floor((today.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
  if (daysAgo < 7) {
    return `${daysAgo} days ago`;
  }
  
  return date.toLocaleDateString();
}

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(word => word.length > 0).length;
}
