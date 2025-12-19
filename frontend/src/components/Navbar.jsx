import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Vote, BarChart2 } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                            <Vote className="h-8 w-8 text-primary" />
                            E-Voting
                        </Link>
                    </div>

                    {user && (
                        <div className="flex items-center gap-6">
                            <Link to="/" className="text-gray-600 hover:text-primary transition-colors font-medium">
                                Vote
                            </Link>
                            <Link to="/election-results" className="flex items-center gap-1 text-gray-600 hover:text-primary transition-colors font-medium">
                                <BarChart2 className="w-5 h-5" />
                                Results
                            </Link>

                            <div className="pl-6 border-l border-gray-200 flex items-center gap-4">
                                <span className="text-sm text-gray-500 hidden sm:block">
                                    Welcome, <span className="font-semibold text-gray-800">{user.name}</span>
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="p-2 rounded-full hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                                    title="Logout"
                                >
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
