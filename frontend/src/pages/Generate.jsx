import { useState, useEffect } from 'react';
import api from '../api/api';
import ContentOutput from '../components/ContentOutput';
import { Sparkles, AlertCircle, Loader } from 'lucide-react';

const Generate = () => {
    const [signals, setSignals] = useState([]);
    const [selectedSignalId, setSelectedSignalId] = useState('');
    const [mode, setMode] = useState('Fast');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [output, setOutput] = useState(null);

    // Fetch signals to populate dropdown
    useEffect(() => {
        const fetchSignals = async () => {
            try {
                const res = await api.get('/signals');
                const data = res.data.signals || res.data || [];
                if (Array.isArray(data)) {
                    setSignals(data);
                    if (data.length > 0) setSelectedSignalId(data[0].id || data[0].title);
                }
            } catch (err) {
                console.warn("Could not fetch signals for dropdown", err);
            }
        };
        fetchSignals();
    }, []);

    const handleGenerate = async (e) => {
        e.preventDefault();
        if (!selectedSignalId) {
            setError("Please select a signal.");
            return;
        }
        setLoading(true);
        setError(null);
        setOutput(null);

        try {
            const response = await api.post('/generate-content', {
                signal_id: selectedSignalId,
                mode: mode.toLowerCase()
            });
            setOutput(response.data);
        } catch (err) {
            setError(err.response?.data?.detail || err.message || "Failed to generate content");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Generate Content</h1>
                <p className="text-gray-400 mt-1">Transform signals into high-converting posts and articles.</p>
            </div>

            <div className="bg-card border border-gray-800 rounded-lg p-6">
                <form onSubmit={handleGenerate} className="flex flex-col md:flex-row gap-4 items-end">
                    <div className="flex-grow w-full md:w-auto">
                        <label className="block text-sm font-medium text-gray-300 mb-2">Select Signal</label>
                        {signals.length > 0 ? (
                            <select
                                className="w-full bg-background border border-gray-700 rounded-md px-4 py-2.5 text-textMain focus:outline-none focus:border-accent"
                                value={selectedSignalId}
                                onChange={(e) => setSelectedSignalId(e.target.value)}
                            >
                                {signals.map((s, i) => (
                                    <option key={s.id || i} value={s.id || s.title}>
                                        {s.title} {s.category ? `(${s.category})` : ''}
                                    </option>
                                ))}
                            </select>
                        ) : (
                            <input
                                type="text"
                                placeholder="Enter Signal ID or Topic..."
                                className="w-full bg-background border border-gray-700 rounded-md px-4 py-2.5 text-textMain focus:outline-none focus:border-accent"
                                value={selectedSignalId}
                                onChange={(e) => setSelectedSignalId(e.target.value)}
                            />
                        )}
                    </div>

                    <div className="w-full md:w-auto min-w-[150px]">
                        <label className="block text-sm font-medium text-gray-300 mb-2">Mode</label>
                        <select
                            className="w-full bg-background border border-gray-700 rounded-md px-4 py-2.5 text-textMain focus:outline-none focus:border-accent"
                            value={mode}
                            onChange={(e) => setMode(e.target.value)}
                        >
                            <option value="Fast">Fast</option>
                            <option value="Deep">Deep</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        disabled={loading || !selectedSignalId}
                        className="w-full md:w-auto bg-accent text-black px-8 py-2.5 rounded-md font-semibold hover:bg-[#00d1b2] disabled:opacity-50 flex items-center justify-center gap-2 h-[46px]"
                    >
                        {loading ? <Loader className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
                        {loading ? 'Generating...' : 'Generate'}
                    </button>
                </form>

                {error && (
                    <div className="mt-4 bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-md flex items-center gap-3">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        <p>{error}</p>
                    </div>
                )}
            </div>

            {output && (
                <ContentOutput data={output} />
            )}
        </div>
    );
};

export default Generate;
