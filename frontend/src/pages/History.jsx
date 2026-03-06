import { useState, useEffect } from 'react';
import api from '../api/api';
import { AlertCircle, ChevronDown, ChevronUp, Loader, Clock } from 'lucide-react';
import ContentOutput from '../components/ContentOutput';

const HistoryCard = ({ item }) => {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="bg-card border border-gray-800 rounded-lg overflow-hidden">
            <div
                className="p-5 flex justify-between items-center cursor-pointer hover:bg-gray-800/50"
                onClick={() => setExpanded(!expanded)}
            >
                <div className="flex flex-col gap-1">
                    <h3 className="text-lg font-semibold">{item.signal_title || item.title || "Generated Content"}</h3>
                    <div className="flex items-center gap-3 text-xs text-gray-400 font-medium">
                        <span className="flex items-center gap-1 bg-background px-2 py-1 rounded">
                            <Clock className="w-3 h-3 text-accent" />
                            {item.created_at ? new Date(item.created_at).toLocaleString() : 'N/A'}
                        </span>
                        <span className="bg-background px-2 py-1 rounded capitalize text-accent">
                            Mode: {item.mode || 'Unknown'}
                        </span>
                    </div>
                </div>
                <button className="text-gray-400 hover:text-white">
                    {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>
            </div>

            {expanded && (
                <div className="p-5 border-t border-gray-800 bg-background/30">
                    <ContentOutput data={item} />
                </div>
            )}
        </div>
    );
}

const History = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await api.get('/history');
                const data = res.data.history || res.data || [];
                if (Array.isArray(data)) {
                    setHistory(data);
                } else {
                    setError("Invalid history format from server.");
                }
            } catch (err) {
                setError(err.response?.data?.detail || err.message || "Failed to load history");
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, []);

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">History</h1>
                <p className="text-gray-400 mt-1">Review past generated content and strategies.</p>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-md flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <p>{error}</p>
                </div>
            )}

            {loading ? (
                <div className="text-gray-400 flex items-center gap-2">
                    <Loader className="w-5 h-5" />
                    Loading history...
                </div>
            ) : (
                history.length === 0 && !error ? (
                    <div className="bg-card p-12 rounded-lg border border-gray-800 flex flex-col items-center justify-center text-center">
                        <h3 className="text-xl font-medium mb-2">No history found</h3>
                        <p className="text-gray-400 max-w-sm">You haven't generated any content yet.</p>
                    </div>
                ) : (
                    <div className="flex flex-col gap-4">
                        {history.map((item, index) => (
                            <HistoryCard key={item.id || index} item={item} />
                        ))}
                    </div>
                )
            )}
        </div>
    );
};

export default History;
