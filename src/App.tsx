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

  // Fetch JSON Data on mount
  useEffect(() => {
    let ignore = false;

    fetch(`${import.meta.env.BASE_URL}technologies.json`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to fetch technologies (${res.status})`);
        }
        return res.json();
      })
      .then((data: Technology[]) => {
        if (!ignore) {
          setTechnologies(data);
        }
      })
      .catch((err) => {
        console.error('Error fetching data:', err);
        if (!ignore) {
          toast.error('Could not load technologies. Please refresh the page.');
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  // Add to Stack Functionality
  const handleAddToStack = (tech: Technology) => {
    const isExist = stack.some((item) => item.id === tech.id);
    if (isExist) {
      toast.warning(`${tech.name} is already in your stack!`);
      return;
    }
    setStack((prev) => [...prev, tech]);
    toast.success(`Added ${tech.name} to your stack!`);
  };

  // Remove single item
  const handleRemoveFromStack = (id: string) => {
    const itemToRemove = stack.find((item) => item.id === id);
    setStack((prev) => prev.filter((item) => item.id !== id));
    if (itemToRemove) {
      toast.info(`Removed ${itemToRemove.name} from your stack.`);
    }
  };

  // Clear all items
  const handleClearAll = () => {
    if (stack.length === 0) return;
    setStack([]);
    toast.info('Removed all technologies from your stack.');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-slate-800 antialiased">
      <ToastContainer position="top-right" autoClose={2600} />

      <Navbar />
      <Banner />

      {/* Main Content Area */}
      <main id="technologies" className="bg-[#fcfcfe] border-t border-slate-100 flex-1 w-full py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Explore the <span className="text-brand">Technologies</span>
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Pick one technology per category to build your ideal stack.
            </p>
          </div>

          {/* Loading Spinner */}
          {loading ? (
            <div className="py-24 flex flex-col items-center justify-center bg-white rounded-2xl border border-slate-200/80">
              <div className="w-10 h-10 border-4 border-pink-100 border-t-pink-500 rounded-full animate-spin" />
              <p className="text-sm font-medium text-slate-500 mt-4">Loading technologies...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[minmax(0,1fr)_310px] gap-6 xl:gap-8 items-start">
              {/* Tech Grid: 1 col mobile, 2 cols tablet, 3 cols desktop */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 xl:gap-6">
                {technologies.map((tech) => (
                  <TechCard
                    key={tech.id}
                    tech={tech}
                    isSelected={stack.some((item) => item.id === tech.id)}
                    onAddToStack={handleAddToStack}
                  />
                ))}
              </div>

              {/* Sidebar */}
              <YourStack
                stack={stack}
                onRemoveFromStack={handleRemoveFromStack}
                onClearAll={handleClearAll}
              />
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;