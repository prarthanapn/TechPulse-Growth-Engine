import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Generate from './pages/Generate';
import History from './pages/History';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-background text-textMain selection:bg-accent selection:text-black">
                <Navbar />
                <main className="container mx-auto px-4 py-8 max-w-6xl">
                    <Routes>
                        <Route path="/" element={<Navigate to="/dashboard" replace />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/generate" element={<Generate />} />
                        <Route path="/history" element={<History />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
