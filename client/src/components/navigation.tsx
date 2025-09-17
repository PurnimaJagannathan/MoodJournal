import { Bell, Heart } from "lucide-react";

export default function Navigation() {
  return (
    <nav className="bg-card/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="text-primary-foreground text-sm" size={16} />
            </div>
            <h1 className="text-xl font-semibold text-foreground">MindfulMoods</h1>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            <button className="text-foreground hover:text-primary transition-colors duration-200 font-medium border-b-2 border-primary" data-testid="nav-dashboard">
              Dashboard
            </button>
            <button className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium" data-testid="nav-journal">
              Journal
            </button>
            <button className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium" data-testid="nav-insights">
              Insights
            </button>
            <button className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium" data-testid="nav-calendar">
              Calendar
            </button>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="p-2 rounded-lg hover:bg-muted transition-colors duration-200" data-testid="button-notifications">
              <Bell className="text-muted-foreground" size={16} />
            </button>
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-accent-foreground text-sm font-medium" data-testid="text-user-initials">JD</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
