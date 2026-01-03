import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className="pt-20 bg-gym-black min-h-screen">
            {/* About Section */}
            <section className="py-20 bg-gym-dark">
                <div className="gym-container">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h1 className="section-title">Who We <span className="text-gym-red">Are</span></h1>
                            <p className="text-gray-300 mb-6 text-lg">
                                Body Fuel Fitness is Nairobi's premier fitness destination. Located at Ushirika Plaza, we are committed to providing a conducive environment for everyone to achieve their fitness goals.
                            </p>
                            <p className="text-gray-300 mb-6 text-lg">
                                We believe in hard work, discipline, and results. Whether you are a beginner or a pro athlete, our facility is equipped to handle your intensity.
                            </p>
                        </div>
                        <div className="relative h-[400px] border-4 border-gym-red rounded-lg overflow-hidden -skew-x-6">
                            <img
                                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2575&auto=format&fit=crop"
                                alt="Gym Interior"
                                className="w-full h-full object-cover skew-x-6 scale-110"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Women's Section */}
            <section className="py-20 bg-gym-black relative">
                <div className="gym-container">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="order-2 md:order-1 relative h-[500px]">
                            <div className="absolute inset-0 bg-gym-red transform translate-x-4 translate-y-4"></div>
                            <img
                                src="https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2670&auto=format&fit=crop"
                                alt="Women Fitness"
                                className="relative z-10 w-full h-full object-cover"
                            />
                        </div>
                        <div className="order-1 md:order-2">
                            <h2 className="section-title text-pink-500">Body Fuel <span className="text-white">Women</span></h2>
                            <p className="text-gray-300 mb-6 text-lg">
                                We understand the unique needs of our female members. Body Fuel Women is a dedicated program and (optional) separate space designed to make you feel comfortable while you push your limits.
                            </p>
                            <ul className="space-y-4 text-gray-400">
                                <li className="flex items-center space-x-3">
                                    <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
                                    <span>Safe and supportive environment</span>
                                </li>
                                <li className="flex items-center space-x-3">
                                    <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
                                    <span>Specialized Zumba & Yoga classes</span>
                                </li>
                                <li className="flex items-center space-x-3">
                                    <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
                                    <span>Expert female trainers available</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Location Map Placeholder */}
            <section className="py-20 bg-white">
                <div className="gym-container text-center">
                    <h2 className="text-4xl font-display font-black text-gym-black mb-8">LOCATED AT USHIRIKA PLAZA</h2>
                    <div className="w-full h-[300px] bg-gray-200 flex items-center justify-center border-2 border-gym-black">
                        <span className="text-gym-black font-bold text-xl uppercase">[MAP EMBED GOES HERE]</span>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
