import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import FoodCategories from './components/sections/FoodCategories';
import Catering from './components/sections/Catering';
import BranchLocations from './components/sections/BranchLocations';
import Contact from './components/sections/Contact';

function App() {
  return (
    <div className="font-sans text-secondary overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <FoodCategories />
        <div className="py-10 bg-primary/5">
          <div className="container mx-auto text-center">
            <h3 className="font-serif text-3xl mb-2">Special of the Day</h3>
            <p className="text-xl text-primary font-bold">Grilled Lobster with Truffle Butter - 50% Off</p>
          </div>
        </div>
        <Catering />
        <BranchLocations />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
