import { motion } from 'framer-motion';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';

const foodItems = [
    {
        id: 1,
        title: 'Gourmet Italian',
        image: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
        description: 'Authentic pasta and wood-fired pizzas prepared by our master chefs.',
    },
    {
        id: 2,
        title: 'Asian Fusion',
        image: 'https://images.unsplash.com/photo-1541544744-378ca6e23933?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
        description: 'A delicate blend of flavors from across the continent, served with elegance.',
    },
    {
        id: 3,
        title: 'Signature Desserts',
        image: 'https://images.unsplash.com/photo-1579372786545-ea654402b736?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
        description: 'Indulge in our decadent selection of handcrafted sweets and pastries.',
    },
];

const FoodCategories = () => {
    return (
        <section id="food" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <SectionHeading subtitle="Culinary Delights" title="Taste the Extraordinary" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {foodItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.5 }}
                            className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group"
                        >
                            <div className="h-64 overflow-hidden relative">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300" />
                            </div>
                            <div className="p-8 text-center">
                                <h3 className="text-2xl font-serif font-bold text-secondary mb-4">{item.title}</h3>
                                <p className="text-gray-600 mb-6">{item.description}</p>
                                <Button variant="ghost">View Menu</Button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FoodCategories;
