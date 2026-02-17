# Part 2: Code Explanation (Line-by-Line Concepts)

This section explains the core logic of the application's key files.

## 1. `src/main.jsx` (Entry Point)
```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```
- **ReactDOM.createRoot**: This attaches the React application to the HTML element with id `root` (found in `index.html`).
- **React.StrictMode**: A development tool that highlights potential problems in the application.

## 2. `src/App.jsx` (The Assembler)
This is the root component that structures the entire page.
```javascript
function App() {
  return (
    <div className="font-sans text-secondary">
      <Navbar /> {/* The sticky header */}
      <main>
        <Hero /> {/* The top banner */}
        <About />
        {/* ...other sections... */}
      </main>
      <Footer />
    </div>
  );
}
```
- It imports and renders all section components in order.
- It applies global font classes (`font-sans`) to the wrapper.

## 3. `src/components/layout/Navbar.jsx` (Smart Navigation)
```javascript
useEffect(() => {
  const handleScroll = () => {
    if (window.scrollY > 50) setScrolled(true);
    else setScrolled(false);
  };
  window.addEventListener('scroll', handleScroll);
  // ...cleanup...
}, []);
```
- **useEffect**: React Hook that runs code after rendering. Here, it adds a scroll listener.
- **window.scrollY**: Checks how far the user has scrolled. If > 50px, it changes the state `scrolled` to true, which triggers the CSS change (white background vs transparent).

## 4. `src/components/sections/Hero.jsx` (The Carousel)
```javascript
const [currentImage, setCurrentImage] = useState(0);

useEffect(() => {
  const timer = setInterval(() => {
    setCurrentImage((prev) => (prev + 1) % heroImages.length);
  }, 5000);
  return () => clearInterval(timer);
}, []);
```
- **setInterval**: Automatically runs every 5000ms (5 seconds).
- **(prev + 1) % length**: A modulo operation. If we have 3 images (0, 1, 2):
  - 0 -> 1
  - 1 -> 2
  - 2 -> 0 (loops back to start).

## 5. `src/components/ui/Button.jsx` (Reusable UI)
```javascript
const variants = {
  primary: 'bg-primary text-white...',
  outline: 'border-2 border-white...',
};
```
- Uses a **props pattern** (`variant`) to allow one component to look different in different places (e.g., "Book Now" is primary, "View Map" is outline).

## 6. Tailwind CSS Concepts
- **`flex justify-between items-center`**: Creates a Flexbox container where items are spaced out (left/right) and vertically centered.
- **`hover:scale-105`**: On hover, scale the element up by 5%.
- **`md:grid-cols-3`**: On medium screens (tablet/desktop), allow 3 columns. On mobile (default), it's 1 column. This is the core of **Responsive Design**.
