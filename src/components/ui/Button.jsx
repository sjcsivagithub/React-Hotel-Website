import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = 'px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2';

    const variants = {
        primary: 'bg-primary text-white hover:bg-opacity-90 shadow-lg hover:shadow-xl focus:ring-primary',
        secondary: 'bg-secondary text-white hover:bg-gray-800 shadow-lg hover:shadow-xl focus:ring-secondary',
        outline: 'border-2 border-white text-white hover:bg-white hover:text-primary focus:ring-white',
        ghost: 'text-secondary hover:text-primary hover:bg-gray-100 focus:ring-primary',
    };

    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
