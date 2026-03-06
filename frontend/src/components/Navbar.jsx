import { Link, useLocation } from 'react-router-dom';
import { Activity } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? 'text-accent border-b-2 border-accent' : 'text-gray-400 hover:text-accent border-b-2 border-transparent';
    };

    return (
        <nav className="bg-card border-b border-gray-800 sticky top-0 z-50">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="flex items-center justify-between h-16">
                    <Link to="/" className="flex items-center gap-2 text-accent font-bold text-xl tracking-wider">
                        <Activity className="w-6 h-6" />
                        <span>TechPulse</span>
                    </Link>
                    <div className="flex space-x-8 text-sm font-medium h-full">
                        <Link to="/dashboard" className={`flex items-center h-full px-2 ${isActive('/dashboard')}`}>
                            Dashboard
                        </Link>
                        <Link to="/generate" className={`flex items-center h-full px-2 ${isActive('/generate')}`}>
                            Generate
                        </Link>
                        <Link to="/history" className={`flex items-center h-full px-2 ${isActive('/history')}`}>
                            History
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
