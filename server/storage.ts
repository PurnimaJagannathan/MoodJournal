import { type MoodEntry, type JournalEntry, type Quote, type InsertMoodEntry, type InsertJournalEntry, type InsertQuote } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Mood entries
  getMoodEntry(date: string): Promise<MoodEntry | undefined>;
  getMoodEntries(startDate?: string, endDate?: string): Promise<MoodEntry[]>;
  createMoodEntry(entry: InsertMoodEntry): Promise<MoodEntry>;
  updateMoodEntry(date: string, entry: Partial<InsertMoodEntry>): Promise<MoodEntry | undefined>;
  
  // Journal entries
  getJournalEntry(date: string): Promise<JournalEntry | undefined>;
  getJournalEntries(startDate?: string, endDate?: string): Promise<JournalEntry[]>;
  createJournalEntry(entry: InsertJournalEntry): Promise<JournalEntry>;
  updateJournalEntry(date: string, entry: Partial<InsertJournalEntry>): Promise<JournalEntry | undefined>;
  
  // Quotes
  getRandomQuote(): Promise<Quote>;
  getAllQuotes(): Promise<Quote[]>;
  createQuote(quote: InsertQuote): Promise<Quote>;
}

export class MemStorage implements IStorage {
  private moodEntries: Map<string, MoodEntry>;
  private journalEntries: Map<string, JournalEntry>;
  private quotes: Quote[];

  constructor() {
    this.moodEntries = new Map();
    this.journalEntries = new Map();
    this.quotes = [
      {
        id: randomUUID(),
        text: "The only way to do great work is to love what you do. If you haven't found it yet, keep looking. Don't settle.",
        author: "Steve Jobs"
      },
      {
        id: randomUUID(),
        text: "Happiness is not something ready-made. It comes from your own actions.",
        author: "Dalai Lama"
      },
      {
        id: randomUUID(),
        text: "The best time to plant a tree was 20 years ago. The second best time is now.",
        author: "Chinese Proverb"
      },
      {
        id: randomUUID(),
        text: "Your mind is a powerful thing. When you fill it with positive thoughts, your life will start to change.",
        author: "Buddha"
      },
      {
        id: randomUUID(),
        text: "The greatest glory in living lies not in never falling, but in rising every time we fall.",
        author: "Nelson Mandela"
      }
    ];
  }

  async getMoodEntry(date: string): Promise<MoodEntry | undefined> {
    return this.moodEntries.get(date);
  }

  async getMoodEntries(startDate?: string, endDate?: string): Promise<MoodEntry[]> {
    const entries = Array.from(this.moodEntries.values());
    if (!startDate && !endDate) return entries.sort((a, b) => b.date.localeCompare(a.date));
    
    return entries.filter(entry => {
      if (startDate && entry.date < startDate) return false;
      if (endDate && entry.date > endDate) return false;
      return true;
    }).sort((a, b) => b.date.localeCompare(a.date));
  }

  async createMoodEntry(insertEntry: InsertMoodEntry): Promise<MoodEntry> {
    const entry: MoodEntry = {
      ...insertEntry,
      id: randomUUID(),
      createdAt: new Date(),
    };
    this.moodEntries.set(entry.date, entry);
    return entry;
  }

  async updateMoodEntry(date: string, updateData: Partial<InsertMoodEntry>): Promise<MoodEntry | undefined> {
    const existing = this.moodEntries.get(date);
    if (!existing) return undefined;
    
    const updated: MoodEntry = { ...existing, ...updateData };
    this.moodEntries.set(date, updated);
    return updated;
  }

  async getJournalEntry(date: string): Promise<JournalEntry | undefined> {
    return this.journalEntries.get(date);
  }

  async getJournalEntries(startDate?: string, endDate?: string): Promise<JournalEntry[]> {
    const entries = Array.from(this.journalEntries.values());
    if (!startDate && !endDate) return entries.sort((a, b) => b.date.localeCompare(a.date));
    
    return entries.filter(entry => {
      if (startDate && entry.date < startDate) return false;
      if (endDate && entry.date > endDate) return false;
      return true;
    }).sort((a, b) => b.date.localeCompare(a.date));
  }

  async createJournalEntry(insertEntry: InsertJournalEntry): Promise<JournalEntry> {
    const now = new Date();
    const entry: JournalEntry = {
      ...insertEntry,
      id: randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    this.journalEntries.set(entry.date, entry);
    return entry;
  }

  async updateJournalEntry(date: string, updateData: Partial<InsertJournalEntry>): Promise<JournalEntry | undefined> {
    const existing = this.journalEntries.get(date);
    if (!existing) return undefined;
    
    const updated: JournalEntry = { 
      ...existing, 
      ...updateData,
      updatedAt: new Date()
    };
    this.journalEntries.set(date, updated);
    return updated;
  }

  async getRandomQuote(): Promise<Quote> {
    const randomIndex = Math.floor(Math.random() * this.quotes.length);
    return this.quotes[randomIndex];
  }

  async getAllQuotes(): Promise<Quote[]> {
    return this.quotes;
  }

  async createQuote(insertQuote: InsertQuote): Promise<Quote> {
    const quote: Quote = {
      ...insertQuote,
      id: randomUUID(),
    };
    this.quotes.push(quote);
    return quote;
  }
}

export const storage = new MemStorage();
