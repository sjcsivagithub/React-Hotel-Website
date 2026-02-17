import { motion } from 'framer-motion';
import { FaSwimmingPool, FaWifi, FaDumbbell, FaSpa, FaCocktail, FaConciergeBell } from 'react-icons/fa';
import SectionHeading from '../ui/SectionHeading';

const facilities = [
    { icon: FaSwimmingPool, title: 'Infinity Pool', desc: 'Relax with a view.' },
    { icon: FaSpa, title: 'Luxury Spa', desc: 'Rejuvenate your senses.' },
    { icon: FaDumbbell, title: 'Fitness Center', desc: 'State-of-the-art gym.' },
    { icon: FaWifi, title: 'High-Speed Wifi', desc: 'Seamless connectivity.' },
    { icon: FaCocktail, title: 'Bar & Lounge', desc: 'Premium beverages.' },
    { icon: FaConciergeBell, title: '24/7 Service', desc: 'Always at your service.' },
];

const Catering = () => {
    return (
        <section id="facilities" className="py-20 bg-secondary text-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <SectionHeading subtitle="Premium Amenities" title="Designed for Your Comfort" centered={true} />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                    {facilities.map((fac, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="flex flex-col items-center p-6 bg-white/5 rounded-lg hover:bg-primary transition-colors duration-300 group cursor-pointer"
                        >
                            <div className="text-4xl text-primary group-hover:text-white mb-4 transition-colors duration-300">
                                <fac.icon />
                            </div>
                            <h3 className="text-lg font-serif font-bold mb-2">{fac.title}</h3>
                            <p className="text-sm text-gray-400 group-hover:text-gray-100 text-center">{fac.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Catering;
