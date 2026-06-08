import { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft, ChevronRight,
  Zap, Cpu, Plane, Package, Settings, Wrench,
  Shirt, ShoppingBag, Truck, Home, Pill,
  Monitor, Car, Beef, Droplets, HardDrive,
  Battery, Thermometer, Radio, Box, Leaf,
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

// Exported so AdminDashboard can reference the same list
export const DEFAULT_PRODUCTS = [
  { name: 'Surge Arrester',         category: 'Electrical',   icon: Zap,         color: 'from-yellow-500 to-orange-600' },
  { name: 'Power Transformer',      category: 'Electrical',   icon: Cpu,         color: 'from-blue-500 to-blue-700' },
  { name: 'Solar Panels',           category: 'Energy',       icon: Battery,     color: 'from-yellow-400 to-yellow-600' },
  { name: 'Generators',             category: 'Energy',       icon: Zap,         color: 'from-orange-500 to-red-600' },
  { name: 'Electrical Cables',      category: 'Electrical',   icon: HardDrive,   color: 'from-red-500 to-red-700' },
  { name: 'Industrial Drone',       category: 'Technology',   icon: Plane,       color: 'from-purple-500 to-indigo-700' },
  { name: 'Computers & Laptops',    category: 'Electronics',  icon: Monitor,     color: 'from-slate-500 to-slate-700' },
  { name: 'Phones & Accessories',   category: 'Electronics',  icon: Radio,       color: 'from-cyan-500 to-cyan-700' },
  { name: 'Security Cameras',       category: 'Technology',   icon: Cpu,         color: 'from-indigo-500 to-indigo-700' },
  { name: 'Heavy Machinery',        category: 'Equipment',    icon: Settings,    color: 'from-gray-500 to-gray-700' },
  { name: 'Mining Equipment',       category: 'Mining',       icon: Wrench,      color: 'from-stone-500 to-stone-700' },
  { name: 'Agricultural Tools',     category: 'Agriculture',  icon: Leaf,        color: 'from-lime-500 to-green-700' },
  { name: 'Water Pumps',            category: 'Equipment',    icon: Droplets,    color: 'from-sky-500 to-blue-600' },
  { name: 'Air Compressors',        category: 'Equipment',    icon: Thermometer, color: 'from-teal-500 to-teal-700' },
  { name: 'Construction Materials', category: 'Building',     icon: Package,     color: 'from-amber-500 to-amber-700' },
  { name: 'Steel & Iron Products',  category: 'Building',     icon: Box,         color: 'from-zinc-500 to-zinc-700' },
  { name: 'Tools & Hardware',       category: 'Hardware',     icon: Wrench,      color: 'from-teal-500 to-teal-700' },
  { name: 'Plumbing Supplies',      category: 'Building',     icon: Droplets,    color: 'from-blue-400 to-blue-600' },
  { name: 'Clothing & Apparel',     category: 'Fashion',      icon: Shirt,       color: 'from-pink-500 to-rose-600' },
  { name: 'Household Goods',        category: 'Home',         icon: Home,        color: 'from-emerald-500 to-emerald-700' },
  { name: 'Food & Groceries',       category: 'Food',         icon: Beef,        color: 'from-green-500 to-green-700' },
  { name: 'Bags & Luggage',         category: 'Fashion',      icon: ShoppingBag, color: 'from-fuchsia-500 to-purple-600' },
  { name: 'Pharmaceuticals',        category: 'Health',       icon: Pill,        color: 'from-red-400 to-rose-600' },
  { name: 'Auto Spare Parts',       category: 'Automotive',   icon: Car,         color: 'from-gray-600 to-gray-800' },
  { name: 'Tyres & Wheels',         category: 'Automotive',   icon: Settings,    color: 'from-neutral-500 to-neutral-700' },
  { name: 'Transport Equipment',    category: 'Logistics',    icon: Truck,       color: 'from-blue-600 to-indigo-700' },
];

function ProductCard({ product, index, imgSrc }) {
  const Icon = product.icon;
  return (
    <div className="relative flex-shrink-0 w-64 h-72 rounded-2xl overflow-hidden shadow-lg">
      {imgSrc ? (
        <img src={imgSrc} alt={product.name} className="w-full h-full object-cover" />
      ) : (
        <div className={`w-full h-full bg-gradient-to-br ${product.color} flex flex-col items-center justify-center`}>
          <Icon size={52} className="text-white/60 mb-3" />
          <p className="text-white font-bold text-lg text-center px-4">{product.name}</p>
          <p className="text-white/60 text-xs mt-1">{product.category}</p>
        </div>
      )}
      {/* Label bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
        <p className="text-white font-bold text-sm">{product.name}</p>
        <p className="text-gray-300 text-xs">{product.category}</p>
      </div>
    </div>
  );
}

export default function ProductCarousel() {
  const { productImages } = useAdmin();
  const [current, setCurrent] = useState(0);
  const autoRef = useRef();
  const visible = 3;
  const max = DEFAULT_PRODUCTS.length - visible;

  const next = () => setCurrent(c => (c >= max ? 0 : c + 1));
  const prev = () => setCurrent(c => (c <= 0 ? max : c - 1));

  useEffect(() => {
    autoRef.current = setInterval(next, 3000);
    return () => clearInterval(autoRef.current);
  }, [max]);

  return (
    <section className="py-20 bg-gray-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-green-400 font-bold text-sm tracking-widest uppercase">Products We Source</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-2">
              From Factory to <span className="text-green-400">Your Door</span>
            </h2>
            <p className="text-gray-500 mt-2 text-sm">{DEFAULT_PRODUCTS.length} product categories available</p>
          </div>
          <div className="flex gap-2">
            <button onClick={prev}
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-green-600 text-white flex items-center justify-center transition-colors">
              <ChevronLeft size={18} />
            </button>
            <button onClick={next}
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-green-600 text-white flex items-center justify-center transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            className="flex gap-4 transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(calc(-${current} * (16rem + 1rem)))` }}
          >
            {DEFAULT_PRODUCTS.map((product, i) => (
              <ProductCard key={i} product={product} index={i} imgSrc={productImages[i]} />
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: Math.min(max + 1, 10) }).map((_, i) => (
            <button key={i} onClick={() => setCurrent(i * Math.ceil((max + 1) / 10))}
              className={`h-1.5 rounded-full transition-all ${
                Math.floor(current / Math.ceil((max + 1) / 10)) === i
                  ? 'w-6 bg-green-500' : 'w-1.5 bg-white/20'
              }`} />
          ))}
        </div>
      </div>
    </section>
  );
}
