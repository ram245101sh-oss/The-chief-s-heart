/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  Float, 
  PresentationControls, 
  ContactShadows, 
  PerspectiveCamera,
  MeshDistortMaterial,
  MeshWobbleMaterial,
  Environment
} from '@react-three/drei';
import * as THREE from 'three';
import { 
  ShoppingBag, 
  Menu as MenuIcon, 
  X, 
  Instagram, 
  Facebook, 
  MapPin, 
  Phone, 
  Clock,
  ChevronRight,
  Star,
  Cake as CakeIcon,
  Croissant,
  Coffee,
  ArrowRight
} from 'lucide-react';

// --- 3D Components ---

const FloatingElements = () => {
  return (
    <>
      {[...Array(15)].map((_, i) => (
        <Float
          key={i}
          speed={1 + Math.random()}
          rotationIntensity={2}
          floatIntensity={2}
          position={[
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 5
          ]}
        >
          <mesh rotation={[Math.random(), Math.random(), 0]}>
            <boxGeometry args={[0.1, 0.1, 0.1]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#5A5A40" : "#F5F5F0"} />
          </mesh>
        </Float>
      ))}
    </>
  );
};

const FloatingCake = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <group position={[0, -0.5, 0]}>
      {/* Cake Base */}
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[1.5, 1.5, 1.2, 64]} />
        <meshStandardMaterial color="#F5F5F0" roughness={0.2} metalness={0.1} />
      </mesh>
      
      {/* Cake Middle Layer (Chocolate/Filling) */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1.51, 1.51, 0.1, 64]} />
        <meshStandardMaterial color="#3D2B1F" />
      </mesh>

      {/* Cake Top Layer */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <cylinderGeometry args={[1.2, 1.2, 0.8, 64]} />
        <meshStandardMaterial color="#5A5A40" roughness={0.4} />
      </mesh>

      {/* Decorative "Cream" swirls */}
      {[...Array(12)].map((_, i) => (
        <group key={i} rotation={[0, (i / 12) * Math.PI * 2, 0]}>
          <mesh position={[1.1, 1.2, 0]}>
            <sphereGeometry args={[0.18, 16, 16]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.1} />
          </mesh>
          {/* Small berry on each swirl */}
          <mesh position={[1.1, 1.4, 0]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color="#FF1493" emissive="#FF1493" emissiveIntensity={0.5} />
          </mesh>
        </group>
      ))}

      {/* Large Central Berry */}
      <mesh position={[0, 1.3, 0]} castShadow>
        <sphereGeometry args={[0.25, 32, 32]} />
        <meshStandardMaterial color="#FF4444" emissive="#FF4444" emissiveIntensity={0.3} roughness={0} />
      </mesh>

      {/* Gold Leaf Accents */}
      {[...Array(20)].map((_, i) => (
        <mesh 
          key={i} 
          position={[
            Math.cos(i) * 1.3,
            Math.random() * 1.5,
            Math.sin(i) * 1.3
          ]}
          rotation={[Math.random(), Math.random(), Math.random()]}
        >
          <planeGeometry args={[0.05, 0.05]} />
          <meshStandardMaterial color="#FFD700" metalness={1} roughness={0} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
};

const Scene3D = () => {
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 6], fov: 45 }}>
      <ambientLight intensity={0.7} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1.5} castShadow />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#5A5A40" />
      <directionalLight position={[0, 5, 5]} intensity={0.5} />
      
      <PresentationControls
        global
        snap
        rotation={[0, 0.3, 0]}
        polar={[-Math.PI / 4, Math.PI / 4]}
        azimuth={[-Math.PI / 2, Math.PI / 2]}
      >
        <Float rotationIntensity={1} floatIntensity={1.5} speed={1.5}>
          <FloatingCake />
        </Float>
        <FloatingElements />
      </PresentationControls>
      
      <ContactShadows position={[0, -2.5, 0]} opacity={0.5} scale={15} blur={3} far={5} />
      <Environment preset="lobby" />
    </Canvas>
  );
};

// --- Types ---

interface Product {
  id: number;
  name: string;
  category: 'Cakes' | 'Pastries' | 'Breads';
  price: string;
  description: string;
  image: string;
}

// --- Mock Data ---

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Velvet Rose Cake",
    category: "Cakes",
    price: "$45.00",
    description: "Light sponge with organic rose extract and vanilla bean cream.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    name: "Artisan Sourdough",
    category: "Breads",
    price: "$8.50",
    description: "36-hour fermented wild yeast bread with a crisp, dark crust.",
    image: "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    name: "Pistachio Croissant",
    category: "Pastries",
    price: "$6.00",
    description: "Flaky, buttery layers filled with house-made pistachio praline.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    name: "Lemon Meringue Tart",
    category: "Pastries",
    price: "$7.50",
    description: "Zesty lemon curd topped with toasted Italian meringue.",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    name: "Dark Chocolate Ganache",
    category: "Cakes",
    price: "$52.00",
    description: "70% Valrhona chocolate layers with a silky smooth finish.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 6,
    name: "Honey Walnut Loaf",
    category: "Breads",
    price: "$9.00",
    description: "Sweet and nutty whole grain loaf perfect for morning toast.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800"
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Menu', href: '#menu' },
    { name: 'Our Story', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-brand-cream/80 backdrop-blur-xl py-4 shadow-lg' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
        <a href="#" className="text-3xl font-serif font-bold tracking-tighter text-brand-ink group">
          The Chief Magic<span className="text-brand-olive italic group-hover:translate-x-1 inline-block transition-transform">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-12">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-xs font-bold uppercase tracking-[0.2em] hover:text-brand-olive transition-all relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-olive transition-all group-hover:w-full" />
            </a>
          ))}
          <button className="bg-brand-ink text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-brand-olive transition-all transform hover:scale-105 active:scale-95">
            Order Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-brand-ink p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 bg-brand-cream/95 backdrop-blur-2xl border-t border-brand-ink/5 overflow-hidden md:hidden shadow-2xl"
          >
            <div className="flex flex-col p-8 space-y-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-3xl font-serif italic hover:text-brand-olive transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-brand-olive text-white w-full py-4 rounded-full font-bold uppercase tracking-widest text-sm">
                Order Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-cream">
      {/* 3D Canvas Background/Side */}
      <div className="absolute right-0 top-0 w-full lg:w-1/2 h-full z-0 opacity-80 lg:opacity-100">
        <Suspense fallback={null}>
          <Scene3D />
        </Suspense>
      </div>

      <div className="max-w-7xl mx-auto px-8 relative z-10 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="inline-flex items-center space-x-3 mb-6">
              <span className="w-12 h-px bg-brand-olive" />
              <span className="text-brand-olive font-bold uppercase tracking-[0.4em] text-[10px]">
                The Art of Baking
              </span>
            </div>
            <h1 className="text-8xl md:text-[11rem] font-serif leading-[0.85] mb-10 tracking-tighter">
              Pure <br />
              <span className="italic text-brand-olive">Delight.</span>
            </h1>
            <p className="text-xl text-brand-ink/60 max-w-lg mb-12 leading-relaxed font-medium">
              Where traditional French techniques meet modern organic ingredients. Every creation is a masterpiece of texture and taste.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <button className="bg-brand-olive text-white px-12 py-5 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:shadow-2xl hover:shadow-brand-olive/40 transition-all transform hover:-translate-y-1 flex items-center justify-center group">
                Explore Menu
                <ArrowRight className="ml-3 w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </button>
              <button className="bg-white text-brand-ink px-12 py-5 rounded-full text-xs font-bold uppercase tracking-[0.2em] border border-brand-ink/10 hover:bg-brand-ink hover:text-white transition-all transform hover:-translate-y-1">
                Our Story
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 opacity-30"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
        <div className="w-px h-12 bg-brand-ink" />
      </motion.div>
    </section>
  );
};

const ProductCard = ({ product }: { product: Product }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX: rotate.x, rotateY: rotate.y }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
      className="bg-white rounded-[40px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.05)] group cursor-pointer"
    >
      <div className="h-80 overflow-hidden relative" style={{ transform: "translateZ(60px)" }}>
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
        <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black tracking-[0.2em] uppercase text-brand-ink shadow-lg" style={{ transform: "translateZ(40px)" }}>
          {product.category}
        </div>
      </div>
      <div className="p-10" style={{ transform: "translateZ(100px)" }}>
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-3xl font-serif leading-tight" style={{ transform: "translateZ(30px)" }}>{product.name}</h3>
          <span className="text-brand-olive font-bold text-lg" style={{ transform: "translateZ(20px)" }}>{product.price}</span>
        </div>
        <p className="text-brand-ink/50 text-sm leading-relaxed mb-8 font-medium" style={{ transform: "translateZ(15px)" }}>
          {product.description}
        </p>
        <button className="w-full py-4 bg-brand-cream rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] text-brand-ink hover:bg-brand-olive hover:text-white transition-all transform active:scale-95 shadow-sm" style={{ transform: "translateZ(40px)" }}>
          Add to Box
        </button>
      </div>
    </motion.div>
  );
};

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Cakes' | 'Pastries' | 'Breads'>('All');
  
  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const categories: ('All' | 'Cakes' | 'Pastries' | 'Breads')[] = ['All', 'Cakes', 'Pastries', 'Breads'];

  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section id="menu" className="py-40 bg-brand-cream relative">
      <div className="max-w-7xl mx-auto px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-8"
        >
          <motion.div variants={itemVariants} className="max-w-2xl">
            <span className="text-brand-olive font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">
              Seasonal Selection
            </span>
            <h2 className="text-6xl md:text-8xl font-serif tracking-tighter">Freshly Baked <br /> <span className="italic">Every Morning.</span></h2>
          </motion.div>
          
          {/* Filter */}
          <motion.div variants={itemVariants} className="flex space-x-3 bg-white/50 backdrop-blur-md p-2 rounded-full border border-brand-ink/5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
                  activeCategory === cat 
                    ? 'bg-brand-ink text-white shadow-xl' 
                    : 'text-brand-ink/40 hover:text-brand-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </motion.div>

        {/* Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                variants={itemVariants}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 10]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -10]);

  return (
    <section id="about" className="py-40 bg-white overflow-hidden relative" style={{ perspective: "2000px" }}>
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
          <div className="relative flex gap-6" style={{ transformStyle: "preserve-3d" }}>
            <motion.div style={{ y: y1, rotateY: rotate1 }} className="w-1/2 space-y-6">
              <img 
                src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600" 
                alt="Baking" 
                className="rounded-[60px] w-full h-[500px] object-cover shadow-[20px_20px_60px_rgba(0,0,0,0.1)]"
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&q=80&w=600" 
                alt="Bakery" 
                className="rounded-[60px] w-full h-[300px] object-cover shadow-[20px_20px_60px_rgba(0,0,0,0.1)]"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div style={{ y: y2, rotateY: rotate2 }} className="w-1/2 pt-24 space-y-6">
              <img 
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600" 
                alt="Bread" 
                className="rounded-[60px] w-full h-[400px] object-cover shadow-[20px_20px_60px_rgba(0,0,0,0.1)]"
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600" 
                alt="Cake" 
                className="rounded-[60px] w-full h-[400px] object-cover shadow-[20px_20px_60px_rgba(0,0,0,0.1)]"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          <div className="relative z-10">
            <span className="text-brand-olive font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block">
              Our Philosophy
            </span>
            <h2 className="text-7xl md:text-9xl font-serif mb-12 leading-[0.85] tracking-tighter">
              Slow Food <br />
              <span className="italic text-brand-olive">Fast Joy.</span>
            </h2>
            <div className="space-y-8 text-brand-ink/60 leading-relaxed text-xl font-medium">
              <p>
                At The Chief Magic, we believe that the secret to perfect baking is patience. Our sourdough starters have been nurtured for over a decade, and our pastry dough undergoes a meticulous 72-hour lamination process.
              </p>
              <p>
                We don't just bake; we craft experiences. From the crunch of a perfectly caramelized crust to the airy lightness of a cloud-like sponge, every detail is intentional.
              </p>
            </div>
            
            <div className="flex gap-12 mt-16">
              <div>
                <div className="text-5xl font-serif mb-2 tracking-tighter">100%</div>
                <div className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">Organic Flour</div>
              </div>
              <div>
                <div className="text-5xl font-serif mb-2 tracking-tighter">72h</div>
                <div className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">Fermentation</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-40 bg-brand-ink text-white relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-olive/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-12">
            {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-6 h-6 fill-brand-olive text-brand-olive mx-1" />)}
          </div>
          <blockquote className="text-4xl md:text-7xl font-serif italic leading-[1.1] mb-16 tracking-tighter">
            "The Chief Magic isn't just a bakery; it's a sanctuary for the senses. Their attention to detail is unparalleled in the city."
          </blockquote>
          <div className="flex flex-col items-center">
            <img 
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150" 
              alt="Customer" 
              className="w-20 h-20 rounded-full object-cover mb-6 border-2 border-brand-olive p-1"
              referrerPolicy="no-referrer"
            />
            <div className="font-black uppercase tracking-[0.4em] text-xs mb-1">Sophia Sterling</div>
            <div className="text-xs italic text-white/40">Renowned Food Critic</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-40 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div>
            <span className="text-brand-olive font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block">
              Get in Touch
            </span>
            <h2 className="text-7xl md:text-9xl font-serif mb-12 tracking-tighter leading-[0.85]">Say <br /> <span className="italic">Bonjour.</span></h2>
            
            <div className="space-y-12">
              <div className="flex items-start space-x-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-xl">
                  <MapPin className="text-brand-olive" />
                </div>
                <div>
                  <div className="font-black uppercase tracking-[0.3em] text-[10px] mb-2 opacity-40">Visit Us</div>
                  <div className="text-2xl font-serif italic">123 Baker Street, Flour District<br />San Francisco, CA 94103</div>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-xl">
                  <Clock className="text-brand-olive" />
                </div>
                <div>
                  <div className="font-black uppercase tracking-[0.3em] text-[10px] mb-2 opacity-40">Opening Hours</div>
                  <div className="text-2xl font-serif italic">Mon - Fri: 7am - 6pm<br />Sat - Sun: 8am - 4pm</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[60px] p-12 md:p-20 shadow-[0_50px_100px_rgba(0,0,0,0.05)]">
            <form className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">Your Name</label>
                  <input type="text" className="w-full bg-brand-cream/50 rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-brand-olive/20 transition-all font-medium" placeholder="Jean Doe" />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">Email Address</label>
                  <input type="email" className="w-full bg-brand-cream/50 rounded-2xl px-6 py-4 outline-none focus:ring-2 ring-brand-olive/20 transition-all font-medium" placeholder="jean@example.com" />
                </div>
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40">What's on your mind?</label>
                <textarea rows={5} className="w-full bg-brand-cream/50 rounded-3xl px-6 py-4 outline-none focus:ring-2 ring-brand-olive/20 transition-all font-medium resize-none" placeholder="I'd love to order a custom wedding cake..."></textarea>
              </div>
              <button className="w-full bg-brand-ink text-white py-6 rounded-full font-black uppercase tracking-[0.4em] text-xs hover:bg-brand-olive transition-all transform hover:-translate-y-1 shadow-xl">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white py-32 border-t border-brand-ink/5">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-2">
            <a href="#" className="text-4xl font-serif font-bold tracking-tighter text-brand-ink mb-8 block">
              The Chief Magic<span className="text-brand-olive italic">.</span>
            </a>
            <p className="text-brand-ink/50 max-w-sm leading-relaxed font-medium text-lg">
              Crafting moments of pure delight through the art of artisanal baking. Join us on a journey of flavor and tradition.
            </p>
          </div>
          
          <div>
            <div className="font-black uppercase tracking-[0.3em] text-[10px] mb-8 opacity-40">Navigation</div>
            <ul className="space-y-4 font-medium">
              <li><a href="#" className="hover:text-brand-olive transition-colors">Home</a></li>
              <li><a href="#menu" className="hover:text-brand-olive transition-colors">Menu</a></li>
              <li><a href="#about" className="hover:text-brand-olive transition-colors">Our Story</a></li>
              <li><a href="#contact" className="hover:text-brand-olive transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <div className="font-black uppercase tracking-[0.3em] text-[10px] mb-8 opacity-40">Social</div>
            <ul className="space-y-4 font-medium">
              <li><a href="#" className="hover:text-brand-olive transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-brand-olive transition-colors">Facebook</a></li>
              <li><a href="#" className="hover:text-brand-olive transition-colors">Pinterest</a></li>
              <li><a href="#" className="hover:text-brand-olive transition-colors">Twitter</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-16 border-t border-brand-ink/5 text-brand-ink/30 text-[10px] font-black uppercase tracking-[0.4em]">
          <div>© 2024 The Chief Magic. All Rights Reserved.</div>
          <div className="mt-8 md:mt-0 flex space-x-10">
            <a href="#" className="hover:text-brand-ink transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-ink transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-olive selection:text-white">
      <Navbar />
      <main>
        <Hero />
        
        {/* Features Bar */}
        <section className="bg-white py-20 border-y border-brand-ink/5 overflow-hidden">
          <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-16">
            <motion.div 
              whileHover={{ scale: 1.05, rotateY: 15 }}
              style={{ transformStyle: "preserve-3d" }}
              className="flex items-center space-x-6 group cursor-default"
            >
              <div className="w-20 h-20 bg-brand-cream rounded-[30px] flex items-center justify-center text-brand-olive shadow-lg transform group-hover:translateZ(30px) transition-transform duration-500">
                <CakeIcon size={32} />
              </div>
              <div style={{ transform: "translateZ(20px)" }}>
                <div className="font-black uppercase tracking-[0.3em] text-[10px] mb-1">Custom Cakes</div>
                <div className="text-sm font-medium text-brand-ink/50">Tailored for your special moments</div>
              </div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05, rotateY: -15 }}
              style={{ transformStyle: "preserve-3d" }}
              className="flex items-center space-x-6 group cursor-default"
            >
              <div className="w-20 h-20 bg-brand-cream rounded-[30px] flex items-center justify-center text-brand-olive shadow-lg transform group-hover:translateZ(30px) transition-transform duration-500">
                <Croissant size={32} />
              </div>
              <div style={{ transform: "translateZ(20px)" }}>
                <div className="font-black uppercase tracking-[0.3em] text-[10px] mb-1">Fresh Daily</div>
                <div className="text-sm font-medium text-brand-ink/50">Baked every morning at 3 AM</div>
              </div>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05, rotateY: 15 }}
              style={{ transformStyle: "preserve-3d" }}
              className="flex items-center space-x-6 group cursor-default"
            >
              <div className="w-20 h-20 bg-brand-cream rounded-[30px] flex items-center justify-center text-brand-olive shadow-lg transform group-hover:translateZ(30px) transition-transform duration-500">
                <Coffee size={32} />
              </div>
              <div style={{ transform: "translateZ(20px)" }}>
                <div className="font-black uppercase tracking-[0.3em] text-[10px] mb-1">Artisan Coffee</div>
                <div className="text-sm font-medium text-brand-ink/50">Ethically sourced micro-roasts</div>
              </div>
            </motion.div>
          </div>
        </section>

        <MenuSection />
        <AboutSection />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
