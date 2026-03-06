import { TrendingUp, Hash, Zap } from 'lucide-react';

const SignalCard = ({ signal }) => {
    return (
        <div className="bg-card rounded-lg p-5 border border-gray-800 hover:border-gray-700 flex flex-col h-full">
            <div className="flex justify-between items-start mb-4 gap-3">
                <h3 className="text-lg font-semibold line-clamp-2 leading-tight flex-grow text-textMain">{signal.title || "Unknown Title"}</h3>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
                <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-1 bg-background rounded-md text-gray-300">
                    <Hash className="w-3 h-3 text-accent" />
                    {signal.category || "General"}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-1 bg-background rounded-md text-gray-300">
                    <TrendingUp className="w-3 h-3 text-accent" />
                    Score: {signal.trend_score || signal.trendScore || "N/A"}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-1 bg-background rounded-md text-gray-300">
                    <Zap className="w-3 h-3 text-accent" />
                    {signal.mode_suggestion || signal.modeSuggestion || "Fast"}
                </span>
            </div>

            {signal.description && (
                <p className="text-sm text-gray-400 line-clamp-3 mt-auto mb-4">
                    {signal.description}
                </p>
            )}
        </div>
    );
};

export default SignalCard;
