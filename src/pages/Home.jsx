import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="bg-gym-black min-h-screen">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=2577&auto=format&fit=crop"
                        alt="Gym Hero"
                        className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-gym-black/40 via-gym-black/60 to-gym-black"></div>
                </div>

                <div className="relative z-10 gym-container text-center pt-20">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-xl md:text-2xl font-bold uppercase tracking-[0.5em] text-gym-red mb-4">
                            Welcome to
                        </h2>
                        <h1 className="text-6xl md:text-9xl font-display font-black text-white italic uppercase tracking-tighter mb-8 leading-[0.8]">
                            Body <span className="text-transparent bg-clip-text bg-gradient-to-r from-gym-red to-red-800">Fuel</span>
                        </h1>
                        <p className="max-w-2xl mx-auto text-gray-300 text-lg md:text-xl font-light mb-10">
                            More than just a gym. It's a sanctuary for the determined. Forge your body, burn your limits, and fuel your soul.
                        </p>

                        <div className="flex flex-col md:flex-row justify-center gap-6">
                            <Link to="/pricing" className="btn-primary">
                                Join The Revolution
                            </Link>
                            <Link to="/about" className="btn-secondary">
                                Our Story
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Highlights / Why Choose Us */}
            <section className="py-20 bg-gym-dark">
                <div className="gym-container">
                    <h2 className="section-title text-center">Why <span className="text-gym-red">Fuel?</span></h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: "Elite Equipment", desc: "Top-tier machinery for body building and power lifting.", icon: "🏋" },
                            { title: "Pro Trainers", desc: "Learn from champions in Boxing, MMA, and Fitness.", icon: "🥊" },
                            { title: "Fuel Women", desc: "Dedicated spaces and programs for women's fitness.", icon: "👑" }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -10 }}
                                className="p-8 border border-white/10 hover:border-gym-red/50 bg-gym-black transition-colors group"
                            >
                                <div className="text-6xl mb-6">{item.icon}</div>
                                <h3 className="text-2xl font-display font-bold uppercase italic mb-4 group-hover:text-gym-red transition-colors">{item.title}</h3>
                                <p className="text-gray-400">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gym-red relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                <div className="gym-container relative z-10 text-center">
                    <h2 className="text-4xl md:text-6xl font-display font-black text-white italic uppercase mb-8">
                        Start Your Transformation
                    </h2>
                    <Link to="/pricing" className="px-8 py-4 bg-white text-gym-red font-bold text-xl uppercase italic tracking-wider hover:bg-black hover:text-white transition-colors duration-300 inline-block skew-x-[-10deg]">
                        Get Membership
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
