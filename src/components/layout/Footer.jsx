
const Footer = () => {
    return (
        <footer className="bg-secondary text-white py-12 border-t border-gray-800">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl font-serif font-bold mb-6">LUXE STAY</h2>
                <div className="flex justify-center space-x-6 mb-8 text-gray-400">
                    <a href="#" className="hover:text-primary transition-colors">Home</a>
                    <a href="#" className="hover:text-primary transition-colors">About</a>
                    <a href="#" className="hover:text-primary transition-colors">Rooms</a>
                    <a href="#" className="hover:text-primary transition-colors">Contact</a>
                </div>
                <p className="text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} Luxe Stay Hotel. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
