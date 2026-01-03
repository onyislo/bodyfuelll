import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Dumbbell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const toggleMenu = () => setIsOpen(!isOpen);

    const links = [
        { name: 'Home', path: '/' },
        { name: 'About & Women', path: '/about' },
        { name: 'Trainers', path: '/trainers' },
        { name: 'Pricing', path: '/pricing' },
    ];

    const adminLinks = [
        { name: 'Dashboard', path: '/admin-dashboard' },
        { name: 'Logout', path: '/' }, // Mock logout functionality
    ];

    const isAdmin = location.pathname.startsWith('/admin-dashboard');
    const navLinks = isAdmin ? adminLinks : links;

    return (
        <nav className="fixed w-full z-50 bg-gym-black/90 backdrop-blur-sm border-b border-gym-red/20 shadow-lg">
            <div className="gym-container">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="relative w-12 h-12 overflow-hidden rounded-full border-2 border-gym-red">
                            <img src={logo} alt="Body Fuel" className="object-cover w-full h-full" />
                        </div>
                        <span className="text-2xl font-display font-black tracking-tighter italic uppercase text-white group-hover:text-gym-red transition-colors">
                            Body <span className="text-gym-red">Fuel</span>
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`text-sm font-bold uppercase tracking-widest hover:text-gym-red transition-colors ${location.pathname === link.path ? 'text-gym-red' : 'text-gray-300'}`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden text-white hover:text-gym-red transition-colors" onClick={toggleMenu}>
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-gym-black border-t border-gym-red/20 overflow-hidden"
                    >
                        <div className="flex flex-col p-4 space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className="text-lg font-bold uppercase tracking-wider text-white hover:text-gym-red transition-colors"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
