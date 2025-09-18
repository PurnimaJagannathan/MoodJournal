import { Plus } from "lucide-react";
import Navigation from "@/components/navigation";
import MoodSelector from "@/components/mood-selector";
import DailyQuote from "@/components/daily-quote";
import JournalEditor from "@/components/journal-editor";
import MoodTrendsChart from "@/components/mood-trends-chart";
import RecentEntries from "@/components/recent-entries";
import CalendarView from "@/components/calendar-view";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <Navigation />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8 fade-in">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-foreground mb-2">
              Good morning, <span data-testid="text-user-name">Jordan</span> 🌅
            </h2>
            <p className="text-muted-foreground text-lg">
              How are you feeling today? Take a moment to check in with yourself
              today.
            </p>
          </div>
        </div>

        {/* Today's Entry Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Mood Selection Card */}
          <div className="lg:col-span-2">
            <MoodSelector />
          </div>

          {/* Daily Quote Card */}
          <div className="lg:col-span-1">
            <DailyQuote />
          </div>
        </div>

        {/* Journal Section */}
        <div className="mb-8">
          <JournalEditor />
        </div>

        {/* Analytics and History Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Mood Trends Chart */}
          <MoodTrendsChart />

          {/* Recent Entries */}
          <RecentEntries />
        </div>

        {/* Calendar Quick View */}
        <CalendarView />
      </main>

      {/* Floating Action Button */}
      <button
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 flex items-center justify-center z-40"
        data-testid="button-quick-add"
      >
        <Plus className="text-xl" size={24} />
      </button>

      {/* Mobile Navigation (Hidden on Desktop) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-30">
        <div className="flex items-center justify-around py-2">
          <button
            className="flex flex-col items-center py-2 px-3 text-primary"
            data-testid="mobile-nav-home"
          >
            <span className="text-lg mb-1">🏠</span>
            <span className="text-xs font-medium">Home</span>
          </button>
          <button
            className="flex flex-col items-center py-2 px-3 text-muted-foreground hover:text-primary transition-colors"
            data-testid="mobile-nav-journal"
          >
            <span className="text-lg mb-1">📖</span>
            <span className="text-xs">Journal</span>
          </button>
          <button
            className="flex flex-col items-center py-2 px-3 text-muted-foreground hover:text-primary transition-colors"
            data-testid="mobile-nav-insights"
          >
            <span className="text-lg mb-1">📊</span>
            <span className="text-xs">Insights</span>
          </button>
          <button
            className="flex flex-col items-center py-2 px-3 text-muted-foreground hover:text-primary transition-colors"
            data-testid="mobile-nav-calendar"
          >
            <span className="text-lg mb-1">📅</span>
            <span className="text-xs">Calendar</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
