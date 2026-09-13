import { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { Navbar } from './components/Navbar';
import { Banner } from './components/Banner';
import { TechCard } from './components/TechCard';
import { YourStack } from './components/YourStack';
import { Footer } from './components/Footer';
import type { Technology } from './types';

export function App() {
  const [technologies, setTechnologies] = useState<Technology[]>([]);
  const [stack, setStack] = useState<Technology[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Fetch JSON Data
  useEffect(() => {
    fetch('/technologies.json')
      .then((res) => res.json())
      .then((data) => {
        setTechnologies(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching data:', err);
        setLoading(false);
      });
  }, []);

  // Add to Stack Functionality
  const handleAddToStack = (tech: Technology) => {
    const isExist = stack.some((item) => item.id === tech.id);
    if (isExist) {
      toast.warning(`${tech.name} is already in your stack!`);
      return;
    }
    setStack([...stack, tech]);
    toast.success(`Added ${tech.name} to your stack!`);
  };

  // Remove single item
  const handleRemoveFromStack = (id: string) => {
    const itemToRemove = stack.find((item) => item.id === id);
    setStack(stack.filter((item) => item.id !== id));
    if (itemToRemove) {
      toast.info(`Removed ${itemToRemove.name} from stack.`);
    }
  };

  // Clear all items
  const handleClearAll = () => {
    setStack([]);
    toast.error('Cleared all technologies from your stack!');
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col font-sans text-slate-800 antialiased">
      <ToastContainer position="bottom-right" autoClose={3000} />

      <Navbar />
      <Banner />

      {/* Main Content Area */}
      <main id="technologies" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Explore the{' '}
            <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              Technologies
            </span>
          </h2>
          <p className="text-sm text-slate-500 mt-1">Pick one technology per category to build your ideal stack.</p>
        </div>

        {/* Loading Spinner */}
        {loading ? (
          <div className="py-24 flex flex-col items-center justify-center">
            <div className="w-10 h-10 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
            <p className="text-sm font-medium text-slate-500 mt-4">Loading technologies...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Tech Grid (3 Columns on Large Screens) */}
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {technologies.map((tech) => (
                <TechCard
                  key={tech.id}
                  tech={tech}
                  isSelected={stack.some((item) => item.id === tech.id)}
                  onAddToStack={handleAddToStack}
                />
              ))}
            </div>

            {/* Sidebar (1 Column) */}
            <div className="lg:col-span-1">
              <YourStack
                stack={stack}
                onRemoveFromStack={handleRemoveFromStack}
                onClearAll={handleClearAll}
              />
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;