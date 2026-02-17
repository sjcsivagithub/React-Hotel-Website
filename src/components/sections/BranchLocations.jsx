import { motion } from 'framer-motion';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';

const branches = [
    { city: 'New York', address: '5th Avenue, NYC', phone: '+1 212 555 0199' },
    { city: 'London', address: 'Park Lane, London', phone: '+44 20 7946 0999' },
    { city: 'Dubai', address: 'Palm Jumeirah, Dubai', phone: '+971 4 123 4567' },
    { city: 'Paris', address: 'Champs-Élysées, Paris', phone: '+33 1 23 45 67 89' },
];

const BranchLocations = () => {
    return (
        <section id="locations" className="py-20 bg-gray-900 text-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <SectionHeading subtitle="Global Presence" title="Our Locations" centered={true} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {branches.map((branch, index) => (
                        <motion.div
                            key={branch.city}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="bg-white/10 p-6 rounded-lg hover:bg-white/20 transition-colors duration-300 border border-white/10"
                        >
                            <h3 className="text-xl font-serif font-bold mb-2 text-primary">{branch.city}</h3>
                            <p className="text-gray-300 mb-1">{branch.address}</p>
                            <p className="text-gray-400 text-sm mb-4">{branch.phone}</p>
                            <Button variant="outline" className="text-xs px-4 py-2 border-white/50 hover:bg-white hover:text-black">
                                View Map
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BranchLocations;
