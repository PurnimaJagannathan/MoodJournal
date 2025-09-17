import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { RefreshCw, Share, Quote } from "lucide-react";
import type { Quote as QuoteType } from "@shared/schema";

export default function DailyQuote() {
  const [refreshKey, setRefreshKey] = useState(0);
  
  const { data: quote, isLoading, refetch } = useQuery<QuoteType>({
    queryKey: ["/api/quote/random", refreshKey],
  });

  const handleNewQuote = () => {
    setRefreshKey(prev => prev + 1);
    refetch();
  };

  const handleShare = () => {
    if (quote) {
      navigator.share?.({
        title: "Daily Inspiration",
        text: `"${quote.text}" — ${quote.author}`,
      }) || navigator.clipboard?.writeText(`"${quote.text}" — ${quote.author}`);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg border border-accent/20 shadow-sm p-6 fade-in h-full">
        <div className="animate-pulse">
          <div className="h-6 bg-accent/20 rounded w-1/2 mb-4"></div>
          <div className="space-y-2 mb-4">
            <div className="h-4 bg-accent/20 rounded"></div>
            <div className="h-4 bg-accent/20 rounded w-3/4"></div>
          </div>
          <div className="h-4 bg-accent/20 rounded w-1/3"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg border border-accent/20 shadow-sm p-6 fade-in h-full">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
        <Quote className="mr-3 text-accent" size={20} />
        Daily Inspiration
      </h3>
      
      {quote && (
        <>
          <blockquote className="text-foreground mb-4 italic">
            <p data-testid="text-quote-content">"{quote.text}"</p>
          </blockquote>
          <cite className="text-sm text-muted-foreground">
            — <span data-testid="text-quote-author">{quote.author}</span>
          </cite>
        </>
      )}
      
      <div className="mt-6 flex items-center justify-between">
        <button 
          className="text-accent hover:text-accent/80 transition-colors duration-200 flex items-center space-x-2"
          onClick={handleShare}
          data-testid="button-share-quote"
        >
          <Share size={16} />
          <span>Share</span>
        </button>
        <button 
          className="text-accent hover:text-accent/80 transition-colors duration-200 flex items-center space-x-2"
          onClick={handleNewQuote}
          data-testid="button-new-quote"
        >
          <RefreshCw size={16} />
          <span>New Quote</span>
        </button>
      </div>
    </div>
  );
}
