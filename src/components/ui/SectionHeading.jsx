import { motion } from 'framer-motion';

const SectionHeading = ({ title, subtitle, centered = true }) => {
    return (
        <div className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}>
            <motion.h4
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-primary font-bold tracking-widest uppercase mb-2 text-sm"
            >
                {subtitle}
            </motion.h4>
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="text-4xl md:text-5xl font-serif font-bold text-secondary"
            >
                {title}
            </motion.h2>
            <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: 100 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className={`h-1 bg-primary mt-4 ${centered ? 'mx-auto' : ''}`}
            />
        </div>
    );
};

export default SectionHeading;
