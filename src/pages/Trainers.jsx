import { motion } from 'framer-motion';
import { useGym } from '../context/GymContext';

const Trainers = () => {
    const { trainers } = useGym();

    return (
        <div className="pt-24 bg-gym-black min-h-screen pb-20">
            <div className="gym-container">
                <h1 className="section-title text-center">Our <span className="text-gym-red">Trainers</span></h1>
                <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">
                    World-class coaching for world-class results.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {trainers.map((trainer) => (
                        <motion.div
                            key={trainer.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="group relative h-[400px] overflow-hidden border-b-4 border-gym-red bg-gym-dark"
                        >
                            <img
                                src={trainer.image}
                                alt={trainer.name}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>

                            <div className="absolute bottom-0 left-0 w-full p-6">
                                <h3 className="text-3xl font-display font-black uppercase italic text-white mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    {trainer.name}
                                </h3>
                                <p className="text-gym-red font-bold uppercase tracking-widest text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                                    {trainer.specialty}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Trainers;
