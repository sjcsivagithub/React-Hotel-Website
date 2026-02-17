import { motion } from 'framer-motion';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';

const About = () => {
    return (
        <section id="about" className="py-20 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full md:w-1/2 relative"
                    >
                        <div className="relative h-[400px] md:h-[500px] w-full rounded-lg overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
                                alt="Hotel Interior"
                                className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        {/* Floating Card */}
                        <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-primary rounded-full hidden md:flex items-center justify-center p-4 shadow-xl z-20">
                            <div className="text-center text-white">
                                <span className="block text-4xl font-bold font-serif">15+</span>
                                <span className="text-sm uppercase tracking-wider">Years of Excellence</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Text Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full md:w-1/2"
                    >
                        <SectionHeading
                            subtitle="Our Story"
                            title="A Legacy of Luxury & Comfort"
                            centered={false}
                        />
                        <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                            Nestled in the heart of the city, Luxe Stay has been a sanctuary for travelers seeking refinement and tranquility. Our commitment to exceptional service and attention to detail has made us a preferred destination for discerning guests from around the world.
                        </p>
                        <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                            From our world-class culinary experiences to our rejuvenating spa facilities, every aspect of your stay is curated to provide an unforgettable memory.
                        </p>
                        <Button variant="secondary">Read More</Button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
