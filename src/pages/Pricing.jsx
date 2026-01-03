import { motion } from 'framer-motion';
import { useGym } from '../context/GymContext';
import { CheckCircle } from 'lucide-react';
import { useState } from 'react';

const Pricing = () => {
    const { prices, addInquiry } = useGym();
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleInquire = (planTitle) => {
        setSelectedPlan(planTitle);
        setSubmitted(false);
        // Scroll to form logic could go here
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.name && formData.email) {
            addInquiry({ ...formData, plan: selectedPlan });
            setSubmitted(true);
            setFormData({ name: '', email: '', phone: '' });
            setTimeout(() => {
                setSelectedPlan(null);
                setSubmitted(false);
            }, 3000);
        }
    };

    return (
        <div className="pt-24 bg-gym-black min-h-screen pb-20">
            <div className="gym-container">
                <h1 className="section-title text-center">Membership <span className="text-gym-red">Plans</span></h1>
                <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">
                    Invest in yourself. Transparent pricing. No hidden fees. Just pure gains.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {prices.map((plan) => (
                        <motion.div
                            key={plan.id}
                            whileHover={{ y: -10 }}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-gym-dark border border-white/10 p-8 flex flex-col relative overflow-hidden group hover:border-gym-red transition-colors"
                        >
                            {plan.title === 'Monthly' && (
                                <div className="absolute top-0 right-0 bg-gym-red text-white text-xs font-bold px-3 py-1 uppercase tracking-wider transform rotate-12 translate-x-10 translate-y-3 skew-x-[-10deg]">
                                    Popular
                                </div>
                            )}
                            <h3 className="text-2xl font-display font-bold uppercase italic text-white mb-2">{plan.title}</h3>
                            <div className="text-4xl font-bold text-gym-red mb-6">
                                <span className="text-xl text-gray-500">KSH</span> {plan.price.toLocaleString()}
                            </div>

                            <ul className="space-y-4 mb-8 flex-grow">
                                {plan.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center space-x-3 text-gray-300 text-sm">
                                        <CheckCircle size={16} className="text-gym-red" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => handleInquire(plan.title)}
                                className="w-full py-4 border border-white text-white font-bold uppercase hover:bg-white hover:text-gym-black transition-colors"
                            >
                                Select Plan
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* Inquiry Modal / Form Area */}
                {selectedPlan && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                    >
                        <div className="bg-gym-dark border border-gym-red p-8 max-w-md w-full relative">
                            <button
                                onClick={() => setSelectedPlan(null)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-white"
                            >✕</button>

                            {!submitted ? (
                                <>
                                    <h3 className="text-2xl font-display font-bold uppercase italic mb-6">Join <span className="text-gym-red">{selectedPlan}</span></h3>
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div>
                                            <label className="block text-gray-400 text-sm mb-1 uppercase">Name</label>
                                            <input
                                                type="text"
                                                required
                                                className="w-full bg-black border border-gray-700 p-3 text-white focus:border-gym-red focus:outline-none"
                                                value={formData.name}
                                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-gray-400 text-sm mb-1 uppercase">Email</label>
                                            <input
                                                type="email"
                                                required
                                                className="w-full bg-black border border-gray-700 p-3 text-white focus:border-gym-red focus:outline-none"
                                                value={formData.email}
                                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-gray-400 text-sm mb-1 uppercase">Phone</label>
                                            <input
                                                type="tel"
                                                className="w-full bg-black border border-gray-700 p-3 text-white focus:border-gym-red focus:outline-none"
                                                value={formData.phone}
                                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                            />
                                        </div>
                                        <button type="submit" className="btn-primary w-full mt-4">Submit Inquiry</button>
                                    </form>
                                </>
                            ) : (
                                <div className="text-center py-8">
                                    <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
                                    <h3 className="text-2xl font-bold text-white mb-2">Request Sent!</h3>
                                    <p className="text-gray-400">We will contact you shortly.</p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Pricing;
