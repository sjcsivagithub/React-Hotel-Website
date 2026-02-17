import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaWhatsapp, FaTwitter } from 'react-icons/fa';
import Button from '../ui/Button';
import SectionHeading from '../ui/SectionHeading';

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <SectionHeading subtitle="Get in Touch" title="We'd Love to Hear From You" centered={true} />
                </div>

                <div className="flex flex-col md:flex-row gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full md:w-1/3 space-y-8"
                    >
                        <div className="flex items-start space-x-4">
                            <div className="text-primary text-2xl mt-1"><FaMapMarkerAlt /></div>
                            <div>
                                <h4 className="font-serif font-bold text-lg mb-2">Location</h4>
                                <p className="text-gray-600">123 Luxury Avenue,<br />Paradise City, PC 56789</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="text-primary text-2xl mt-1"><FaPhone /></div>
                            <div>
                                <h4 className="font-serif font-bold text-lg mb-2">Phone</h4>
                                <p className="text-gray-600">+1 (555) 123-4567</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="text-primary text-2xl mt-1"><FaEnvelope /></div>
                            <div>
                                <h4 className="font-serif font-bold text-lg mb-2">Email</h4>
                                <p className="text-gray-600">reservations@luxestay.com</p>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="pt-8">
                            <h4 className="font-serif font-bold text-lg mb-4">Follow Us</h4>
                            <div className="flex space-x-4">
                                <a href="#" className="text-secondary hover:text-primary text-2xl transition-colors"><FaFacebook /></a>
                                <a href="#" className="text-secondary hover:text-primary text-2xl transition-colors"><FaInstagram /></a>
                                <a href="#" className="text-secondary hover:text-primary text-2xl transition-colors"><FaTwitter /></a>
                                <a href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-primary text-2xl transition-colors"><FaWhatsapp /></a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full md:w-2/3 bg-gray-50 p-8 rounded-lg"
                    >
                        <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="John Doe" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                    <input type="email" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="john@example.com" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                <textarea rows="4" className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Tell us about your stay requirements..."></textarea>
                            </div>
                            <Button variant="primary" className="w-full md:w-auto">Send Message</Button>
                        </form>
                    </motion.div>
                </div>

                {/* Map Placeholder */}
                <div className="mt-16 w-full h-[400px] bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
                    <p>Google Map Integration Placeholder</p>
                </div>
            </div>
        </section>
    );
};

export default Contact;
