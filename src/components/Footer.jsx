import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import logo from '../assets/logo.png';

const Footer = () => {
    return (
        <footer className="bg-gym-dark border-t border-gym-red/20 pt-16 pb-8">
            <div className="gym-container">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <div className="w-10 h-10 rounded-full overflow-hidden border border-gym-red">
                                <img src={logo} alt="BF" className="w-full h-full object-cover" />
                            </div>
                            <span className="text-2xl font-display font-black uppercase italic">Body <span className="text-gym-red">Fuel</span></span>
                        </div>
                        <p className="text-gray-400 max-w-xs">
                            Unleash the beast within. Join the elite fitness community in Nairobi. Premium equipment, expert trainers, unmatched vibes.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-display font-bold uppercase italic text-white/80">Links</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-gray-400 hover:text-gym-red transition-colors">About Us</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-gym-red transition-colors">Women's Gym</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-gym-red transition-colors">Trainers</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-gym-red transition-colors">Admin Login</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-display font-bold uppercase italic text-white/80">Find Us</h3>
                        <div className="flex items-start space-x-3 text-gray-400">
                            <MapPin className="text-gym-red shrink-0" />
                            <span>Ushirika Plaza, Nairobi<br />1st Floor, Wing B</span>
                        </div>
                        <div className="flex items-center space-x-3 text-gray-400">
                            <Phone className="text-gym-red shrink-0" />
                            <span>+254 700 123 456</span>
                        </div>
                        <div className="flex items-center space-x-3 text-gray-400">
                            <Mail className="text-gym-red shrink-0" />
                            <span>info@bodyfuel.co.ke</span>
                        </div>

                        <div className="flex space-x-4 pt-4">
                            <a href="#" className="bg-gym-red p-2 rounded-full text-white hover:bg-white hover:text-gym-red transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="bg-gym-red p-2 rounded-full text-white hover:bg-white hover:text-gym-red transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="bg-gym-red p-2 rounded-full text-white hover:bg-white hover:text-gym-red transition-colors"><Twitter size={20} /></a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-gray-600 text-sm">
                    &copy; {new Date().getFullYear()} Body Fuel Fitness. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
