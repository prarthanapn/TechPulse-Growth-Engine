import { useState } from 'react';
import api from '../api/api';
import SignalCard from '../components/SignalCard';
import { RefreshCw, AlertCircle } from 'lucide-react';

const Dashboard = () => {
    const [signals, setSignals] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleScan = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await api.post('/scan-signals');
            const incomingSignals = response.data.signals || response.data || [];
            if (Array.isArray(incomingSignals)) {
                setSignals(incomingSignals);
            } else {
                setSignals([]);
                setError("Unexpected data format received from the server.");
            }
        } catch (err) {
            setError(err.response?.data?.detail || err.message || "Failed to scan signals");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Signal Scanner</h1>
                    <p className="text-gray-400 mt-1">Discover trending topics for content generation.</p>
                </div>
                <button
                    onClick={handleScan}
                    disabled={loading}
                    className="bg-accent text-black px-6 py-2.5 rounded-md font-semibold hover:bg-[#00d1b2] disabled:opacity-50 flex items-center gap-2"
                >
                    <RefreshCw className="w-5 h-5" />
                    {loading ? 'Scanning...' : 'Scan Signals'}
                </button>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-md flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <p>{error}</p>
                </div>
            )}

            {!loading && signals.length === 0 && !error && (
                <div className="bg-card p-12 rounded-lg border border-gray-800 flex flex-col items-center justify-center text-center">
                    <div className="bg-background p-4 rounded-full mb-4">
                        <RefreshCw className="w-8 h-8 text-gray-500" />
                    </div>
                    <h3 className="text-xl font-medium mb-2">No signals scanned yet</h3>
                    <p className="text-gray-400 max-w-sm">Click the scan button above to analyze top sources for trending topics.</p>
                </div>
            )}

            {signals.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {signals.map((signal, index) => (
                        <SignalCard key={signal.id || index} signal={signal} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
