"use client";
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

// React Icons imports
import { 
  FiShoppingBag, FiX, FiMenu, FiPhone, FiMapPin, FiClock, FiStar,
  FiChevronRight, FiPlus, FiMinus, FiHeart, FiSend, FiTruck,
  FiAward, FiCoffee, FiArrowRight, FiCheckCircle, FiInfo,
  FiAlertCircle, FiCreditCard, FiHome, FiMaximize2, FiMinimize2,
  FiZap, FiThumbsUp, FiUsers, FiCalendar, FiMail, FiChevronDown,
  FiExternalLink, FiSearch, FiFilter, FiGrid, FiList, FiTag,
  FiPercent, FiShield, FiHeadphones, FiGift, FiClock as FiClockIcon,
  FiEye, FiShare2, FiMessageCircle, FiNavigation, FiUser,
  FiLogIn, FiLogOut, FiSettings, FiHelpCircle, FiPlusCircle,
  FiMinusCircle, FiXCircle, FiCheck, FiChevronUp, FiAlertTriangle,
  FiSmartphone, FiUpload
} from 'react-icons/fi';

import { 
  FaFacebook, FaInstagram, FaTwitter, FaYoutube 
} from 'react-icons/fa';

import { FaCartShopping } from 'react-icons/fa6';

import ShoppingCartIcon from '@iconify-react/fa-solid/shopping-cart';

import { 
  BsBuilding,  
} from 'react-icons/bs';

import { 
  IoFlameOutline, IoPhonePortraitOutline 
} from 'react-icons/io5';

import { 
  MdLocalPizza
} from 'react-icons/md';

import { 
  RiBankCardLine, RiBankLine 
} from 'react-icons/ri';

// ============================================
// TYPES & INTERFACES
// ============================================

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  popular?: boolean;
  new?: boolean;
  vegetarian?: boolean;
  spicy?: boolean;
}

interface CartItem extends Product {
  quantity: number;
  notes?: string;
}

interface OrderForm {
  name: string;
  phone: string;
  email: string;
  address: string;
  area: string;
  landmark: string;
  notes: string;
  paymentMethod: 'easypaisa' | 'jazzcash' | 'bank' | 'cod';
}

// ============================================
// BUSINESS DATA
// ============================================

const BUSINESS_INFO = {
  name: 'RH Pizza',
  tagline: "Karachi's Own · Model Colony",
  description: 'Hand-tossed pizzas, loaded sides and ice-cold drinks — made to order at our Model Colony kitchen and on their way to you in minutes.',
  phone: '+92 311-1766393',
  phoneLink: '+923111766393',
  whatsapp: '+923111766393',
  address: 'Plot # 13/3 , sheet 21, Model Colony Malir, Karachi, 75100, Pakistan',
  hours: 'Open daily, 05:00 PM – 02:00 AM',
  deliveryTime: '30 min',
  rating: '4.7',
  areas: ['Model Colony', 'Malir', 'Shah Faisal', 'Malir Cantt', 'Airport', 'Quaidabad', 'Gulshan-e-Iqbal',],
  social: {
    facebook: '#',
    instagram: '#',
    twitter: '#',
    youtube: '#'
  },
  paymentMethods: ['easypaisa', 'jazzcash', 'bank', 'cod'],
  deliveryFee: 150,
  freeDeliveryThreshold: 1500,
  taxRate: 0.0,
};

// ============================================
// PRODUCTS WITH LOCAL IMAGES
// ============================================

const PRODUCTS: Product[] = [
  // Pizzas
  {
    id: 1,
    name: 'Creamy Tikka',
    description: 'Our legendary creamy tikka pizza with tender chicken tikka, cream cheese, and special herbs.',
    price: 1200,
    category: 'pizza',
    image: '/1] Creamy Tikka.png',
    popular: true,
    spicy: false,
  },
  {
    id: 2,
    name: 'RH Special',
    description: 'The crowd-favorite loaded with pepperoni, chicken, bell peppers, onions, and extra cheese.',
    price: 1500,
    category: 'pizza',
    image: '/2] RH Special.png',
    popular: true,
    vegetarian: false,
  },
  {
    id: 3,
    name: 'Fajita Sensation',
    description: 'Spicy fajita chicken, onions, bell peppers, and jalapenos with a zesty sauce.',
    price: 1300,
    category: 'pizza',
    image: '/3] Fajita Sensation.png',
    spicy: true,
  },
  {
    id: 4,
    name: 'Margherita',
    description: 'Classic Italian with fresh mozzarella, tomato sauce, and basil leaves.',
    price: 900,
    category: 'pizza',
    image: '/4] Margherita.png',
   
  },
  {
    id: 5,
    name: 'Pepperoni Feast',
    description: 'Double pepperoni, extra cheese, and a hint of oregano.',
    price: 1400,
    category: 'pizza',
    image: '/5] Pepperoni Feast.png',
    popular: true,
  },
  {
    id: 6,
    name: 'Chicken Supreme',
    description: 'Grilled chicken, mushrooms, olives, and red onions on a creamy base.',
    price: 1350,
    category: 'pizza',
    image: '/6] Chicken Supreme.png',
  },
  // Sides
  {
    id: 7,
    name: 'Garlic Bread',
    description: 'Freshly baked bread with garlic butter, herbs, and a sprinkle of cheese.',
    price: 400,
    category: 'sides',
    image: '/Garlic Bread.png',
   
  },
  {
    id: 8,
    name: 'Cheesy Fries',
    description: 'Crispy fries topped with melted cheddar, mozzarella, and bacon bits.',
    price: 500,
    category: 'sides',
    image: '/Cheesy Fries Test 2.PNG',
  },
  {
    id: 9,
    name: 'Chicken Wings',
    description: 'Spicy or BBQ chicken wings served with ranch dip.',
    price: 700,
    category: 'sides',
    image: '/Chicken Wings.PNG',
    spicy: true,
  },
  // Desserts
  {
    id: 10,
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with a gooey molten center.',
    price: 350,
    category: 'dessert',
    image: '/1] Chocolate Lava Cake.PNG',
   
  },
  // Drinks
  {
    id: 11,
    name: 'Coca Cola',
    description: 'Ice-cold Pepsi, 7Up, or Miranda to complement your meal.',
    price: 150,
    category: 'drinks',
    image: '/1] Coca Cola.PNG',
  
  },
  {
    id: 12,
    name: 'Sprite',
    description: 'Ice-cold Pepsi, 7Up, or Miranda to complement your meal.',
    price: 150,
    category: 'drinks',
    image: '/2] Sprite.PNG',
  
  },
  {
    id: 13,
    name: 'Fanta',
    description: 'Ice-cold Pepsi, 7Up, or Miranda to complement your meal.',
    price: 150,
    category: 'drinks',
    image: '/3] Fanta.PNG',
  
  },
  {
    id: 14,
    name: 'Water Bottle 500ml',
    description: 'Stay hydrated with our chilled 500ml bottled water.',
    price: 60,
    category: 'drinks',
    image: '/Water Bottle Small.PNG',
  
  },  
  {
    id: 15,
    name: 'Water Bottle 1.5 Litre',
    description: 'Stay hydrated with our chilled 500ml bottled water.',
    price: 100,
    category: 'drinks',
    image: '/Water Bottle Large.PNG',
  
  },
];

// ============================================
// TESTIMONIALS, FAQS, FEATURES
// ============================================

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Ahmed Khan',
    rating: 5,
    text: 'The Creamy Tikka pizza is absolutely legendary! Best pizza in Karachi, hands down. Always fresh and delivered hot.',
    date: '2025-07-15',
    verified: true,
  },
  {
    id: 2,
    name: 'Sana Ali',
    rating: 4.5,
    text: 'RH Special is my go-to order. Loaded with toppings and the cheese pull is incredible. Highly recommend!',
    date: '2025-07-12',
    verified: true,
  },
  {
    id: 3,
    name: 'Usman Raza',
    rating: 5,
    text: 'Finally found a pizza place that delivers late night cravings. Service is quick and the pizza is always piping hot.',
    date: '2025-07-10',
    verified: true,
  },
  {
    id: 4,
    name: 'Fatima Noor',
    rating: 4.5,
    text: 'Love the Fajita Sensation! Perfect amount of spice. The garlic bread is a must-try too.',
    date: '2025-07-08',
    verified: true,
  },
];

const FAQS = [
  {
    question: 'What are your delivery hours?',
    answer: 'We are open daily from 05:00 PM to 02:00 AM. Our kitchen stays fired up late for your cravings.'
  },
  {
    question: 'Which areas do you deliver to?',
    answer: 'We deliver to Model Colony, Malir, Gulshan-e-Maymar, Safoora, Gulzar-e-Hijri, Korangi, Landhi, Shah Faisal, Malir Cantt, Airport, Quaidabad, Sohrab Goth, Gulshan-e-Iqbal, Johar, and North Karachi.'
  },
  {
    question: 'What is your delivery fee?',
    answer: 'Our standard delivery fee is Rs. 150. Orders over Rs. 1,500 qualify for free delivery.'
  },
  {
    question: 'Do you accept online payments?',
    answer: 'Yes, we accept EasyPaisa, JazzCash, Bank Transfer, and Cash on Delivery.'
  },
  {
    question: 'How long does delivery take?',
    answer: 'Our average delivery time is 30 minutes from order confirmation.'
  },
  {
    question: 'Can I customize my pizza?',
    answer: 'Absolutely! You can add extra toppings, request light or extra cheese, and make other customizations in the order notes.'
  },
];

const FEATURES = [
  {
    icon: IoFlameOutline,
    title: 'Hand-Tossed Fresh',
    description: 'Every pizza is hand-tossed and fire-baked to perfection using premium ingredients.'
  },
  {
    icon: FiTruck,
    title: 'Lightning Fast Delivery',
    description: 'Hot and fresh pizza delivered to your doorstep in under 30 minutes, guaranteed.'
  },
  {
    icon: FiAward,
    title: 'Karachi\'s Finest',
    description: 'Proudly serving Model Colony since 2022 with thousands of happy customers.'
  },
  {
    icon: FiCoffee,
    title: 'Late Night Cravings',
    description: 'Open until 2 AM, we\'ve got your midnight pizza fix covered.'
  }
];

// ============================================
// CUSTOM HOOKS & HELPERS
// ============================================

const useLocalStorage = <T,>(key: string, initialValue: T) => {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) setStoredValue(JSON.parse(item));
    } catch (error) {
      console.log(error);
    }
  }, [key]);
  const setValue = (value: T) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.log(error);
    }
  };
  return [storedValue, setValue] as const;
};

// Smooth scroll function
const smoothScrollTo = (elementId: string) => {
  const element = document.getElementById(elementId);
  if (element) {
    const navbarHeight = 80;
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - navbarHeight;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
};

// ============================================
// MAIN COMPONENT
// ============================================

export default function Home() {
  // ============================================
  // STATE
  // ============================================
  
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [locationModalOpen, setLocationModalOpen] = useState(true);
  const [location, setLocation] = useState<{ mode: 'delivery' | 'pickup' | null; area: string }>({
    mode: null,
    area: '',
  });
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderForm, setOrderForm] = useState<OrderForm>({
    name: '',
    phone: '',
    email: '',
    address: '',
    area: '',
    landmark: '',
    notes: '',
    paymentMethod: 'cod',
  });
  const [paymentStep, setPaymentStep] = useState(0);
  const [paymentScreenshot, setPaymentScreenshot] = useState<File | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // ============================================
  // CART FUNCTIONS
  // ============================================

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        if (newQty <= 0) return null;
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = location.mode === 'delivery' ? 
    (cartTotal >= BUSINESS_INFO.freeDeliveryThreshold ? 0 : BUSINESS_INFO.deliveryFee) : 0;
  const tax = cartTotal * BUSINESS_INFO.taxRate;
  const grandTotal = cartTotal + deliveryFee + tax;

  // ============================================
  // LOCATION MODAL
  // ============================================

  const handleLocationSubmit = () => {
    if (location.mode === 'delivery' && !location.area) {
      alert('Please select your delivery area.');
      return;
    }
    localStorage.setItem('rh-pizza-location', JSON.stringify(location));
    setLocationModalOpen(false);
  };

  // ============================================
  // CHECKOUT
  // ============================================

  const handleCheckout = () => {
    setShowCheckout(true);
    setIsCartOpen(false);
  };

  const handlePlaceOrder = () => {
    alert('Order placed successfully! You will receive a confirmation call shortly.');
    setCart([]);
    setShowCheckout(false);
    setPaymentStep(0);
    setPaymentScreenshot(null);
  };

  // ============================================
  // SMOOTH SCROLL HANDLERS
  // ============================================

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    smoothScrollTo(sectionId);
    setIsMenuOpen(false);
  };

  // ============================================
  // RENDER
  // ============================================

  return (
    <div className="min-h-screen bg-background text-white overflow-x-hidden">
      

      
      {/* ========================================== */}
      {/* LOCATION MODAL */}
      {/* ========================================== */}
      {locationModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-card/90 backdrop-blur-xl border border-zinc-800/50 rounded-3xl p-8 max-w-md w-full shadow-2xl shadow-primary/10 animate-in zoom-in-95 duration-300">
            <div className="text-center mb-8">
              <div className="inline-block p-3 bg-primary/10 rounded-full mb-4">
                <FiMapPin className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold font-display">Choose Your Location</h2>
              <p className="text-zinc-400 mt-2 text-sm font-body">Select delivery or pickup for accurate service</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setLocation(prev => ({ ...prev, mode: 'delivery' }))}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    location.mode === 'delivery' 
                      ? 'border-primary bg-primary/10' 
                      : 'border-zinc-700 hover:border-zinc-500'
                  }`}
                >
                  <FiTruck className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-sm font-medium font-body">Delivery</span>
                </button>
                <button
                  onClick={() => setLocation(prev => ({ ...prev, mode: 'pickup' }))}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    location.mode === 'pickup' 
                      ? 'border-primary bg-primary/10' 
                      : 'border-zinc-700 hover:border-zinc-500'
                  }`}
                >
                  <BsBuilding className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-sm font-medium font-body">Pickup</span>
                </button>
              </div>

              {location.mode === 'delivery' && (
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2 font-body">Select Area</label>
                  <select
                    value={location.area}
                    onChange={(e) => setLocation(prev => ({ ...prev, area: e.target.value }))}
                    className="w-full p-3 bg-zinc-800/50 border border-zinc-700 rounded-xl text-white focus:ring-2 focus:ring-[#FBDA00] focus:border-transparent font-body"
                  >
                    <option value="">Select your area</option>
                    {BUSINESS_INFO.areas.map((area) => (
                      <option key={area} value={area}>{area}</option>
                    ))}
                  </select>
                  {location.area && (
                    <div className="mt-3 text-sm text-zinc-400 flex items-center gap-2 font-body">
                      <FiTruck className="w-4 h-4 text-primary" />
                      Delivery Fee: {cartTotal >= BUSINESS_INFO.freeDeliveryThreshold ? 'FREE' : `Rs. ${BUSINESS_INFO.deliveryFee}`}
                      {cartTotal >= BUSINESS_INFO.freeDeliveryThreshold && ' (Free delivery on orders over Rs. 1,500)'}
                    </div>
                  )}
                </div>
              )}

              <button
                onClick={handleLocationSubmit}
                className="w-full py-3 bg-gradient-to-r from-primary to-primary-dark text-black font-bold rounded-xl hover:scale-[1.02] transition-all shadow-lg shadow-primary/30 font-display"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}

{/* ========================================== */}
{/* PREMIUM NAVBAR */}
{/* ========================================== */}

<nav className="fixed top-0 left-0 right-0 z-50 bg-black/45 backdrop-blur-2xl border-b border-primary/10 shadow-[0_8px_40px_rgba(0,0,0,0.45)]">

  <div className="max-w-7xl mx-auto px-6 lg:px-8">

    <div className="h-20 flex items-center justify-between">

      {/* ====================================== */}
      {/* LOGO */}
      {/* ====================================== */}

      <a
        href="#"
        className="flex items-center gap-3 group"
      >
        <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-primary/40 bg-zinc-900 transition-all duration-300 group-hover:scale-110 group-hover:border-primary group-hover:shadow-[0_0_18px_rgba(255,204,0,0.35)]">

          <Image
            src="/rhlogo.PNG"
            alt="RH Pizza Logo"
            fill
            className="object-cover"
            sizes="44px"
          />

        </div>

        <div className="text-3xl font-black tracking-wide select-none">

          RH <span className="text-primary">PIZZA</span>

        </div>
      </a>

      {/* ====================================== */}
      {/* DESKTOP LINKS */}
      {/* ====================================== */}

      <div className="hidden md:flex items-center gap-10">

        <a
          href="#menu"
          onClick={(e) => handleNavClick(e, "menu")}
          className="group relative uppercase tracking-[2px] text-[14px] font-semibold text-white/80 hover:text-primary transition-all duration-300"
        >
          Menu

          <span className="absolute left-0 -bottom-2 h-[2px] w-0 rounded-full bg-primary transition-all duration-300 group-hover:w-full"></span>

        </a>

        <a
          href="#reviews"
          onClick={(e) => handleNavClick(e, "reviews")}
          className="group relative uppercase tracking-[2px] text-[14px] font-semibold text-white/80 hover:text-primary transition-all duration-300"
        >
          Reviews

          <span className="absolute left-0 -bottom-2 h-[2px] w-0 rounded-full bg-primary transition-all duration-300 group-hover:w-full"></span>

        </a>

        <a
          href="#about"
          onClick={(e) => handleNavClick(e, "about")}
          className="group relative uppercase tracking-[2px] text-[14px] font-semibold text-white/80 hover:text-primary transition-all duration-300"
        >
          About

          <span className="absolute left-0 -bottom-2 h-[2px] w-0 rounded-full bg-primary transition-all duration-300 group-hover:w-full"></span>

        </a>

        <a
          href="#contact"
          onClick={(e) => handleNavClick(e, "contact")}
          className="group relative uppercase tracking-[2px] text-[14px] font-semibold text-white/80 hover:text-primary transition-all duration-300"
        >
          Contact

          <span className="absolute left-0 -bottom-2 h-[2px] w-0 rounded-full bg-primary transition-all duration-300 group-hover:w-full"></span>

        </a>

      </div>

      {/* ====================================== */}
      {/* RIGHT SIDE */}
      {/* ====================================== */}

      <div className="flex items-center gap-3">

        {/* Cart */}

        <button
          onClick={() => setIsCartOpen(true)}
          className="relative flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 bg-white/5 transition-all duration-300 hover:border-primary hover:bg-primary hover:text-black hover:shadow-[0_0_20px_rgba(255,204,0,0.45)]"
        >

          <ShoppingCartIcon className="w-5 h-5" />

          {cart.length > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 bg-primary text-black text-[10px] font-bold rounded-full flex items-center justify-center">

              {cart.reduce((sum, item) => sum + item.quantity, 0)}

            </span>
          )}

        </button>

        {/* Mobile Button */}

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 bg-white/5 hover:bg-primary hover:text-black transition-all duration-300"
        >

          <FiMenu className="w-5 h-5" />

        </button>

      </div>

    </div>

  </div>

  {/* Gold Bottom Glow */}

  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"></div>

  {/* ====================================== */}
  {/* MOBILE MENU */}
  {/* ====================================== */}

  {isMenuOpen && (

    <div className="md:hidden bg-black/95 backdrop-blur-3xl border-t border-primary/10">

      <div className="px-6 py-6 space-y-3">

        <a
          href="#menu"
          onClick={(e) => handleNavClick(e, "menu")}
          className="block rounded-xl border border-transparent px-4 py-3 uppercase tracking-wider text-sm font-semibold text-white/80 transition-all duration-300 hover:border-primary/20 hover:bg-primary/10 hover:text-primary"
        >
          Menu
        </a>

        <a
          href="#reviews"
          onClick={(e) => handleNavClick(e, "reviews")}
          className="block rounded-xl border border-transparent px-4 py-3 uppercase tracking-wider text-sm font-semibold text-white/80 transition-all duration-300 hover:border-primary/20 hover:bg-primary/10 hover:text-primary"
        >
          Reviews
        </a>

        <a
          href="#about"
          onClick={(e) => handleNavClick(e, "about")}
          className="block rounded-xl border border-transparent px-4 py-3 uppercase tracking-wider text-sm font-semibold text-white/80 transition-all duration-300 hover:border-primary/20 hover:bg-primary/10 hover:text-primary"
        >
          About
        </a>

        <a
          href="#contact"
          onClick={(e) => handleNavClick(e, "contact")}
          className="block rounded-xl border border-transparent px-4 py-3 uppercase tracking-wider text-sm font-semibold text-white/80 transition-all duration-300 hover:border-primary/20 hover:bg-primary/10 hover:text-primary"
        >
          Contact
        </a>

      </div>

    </div>

  )}

</nav>
      {/* ========================================== */}
      {/* HERO SECTION */}
      {/* ========================================== */}
      <section id="hero" className="relative min-h-screen flex items-center pt-10 pb-16 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-black/10 to-black/10 z-10" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center scale-105" />
        </div>

        <div className="relative z-10 max-w-7xl lg:ml-10 sm:ml-1 px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <h1 className="text-5xl mt-20 sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[1.1] tracking-tight font-display">
              <span className="block text-primary">HOT, CHEESY</span>
              <span className="block mt-2">& FRESH</span>
              <span className="block mt-2">OFF THE</span>
              <span className="block mt-2">OVEN</span>
            </h1>

            <p className="mt-6 text-lg text-zinc-300 max-w-xl font-body">
              {BUSINESS_INFO.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#menu"
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollTo('menu');
                }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-primary-dark text-black font-bold rounded-full hover:scale-105 transition-all shadow-lg shadow-primary/30 font-display"
              >
                Explore Menu <FiArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 rounded-full hover:bg-white/5 transition-all backdrop-blur-sm font-body font-medium"
              >
                <FiMessageCircle className="w-4 h-4" /> Order on WhatsApp
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8">
              <div>
                <div className="text-2xl font-bold text-primary font-display">{BUSINESS_INFO.deliveryTime}</div>
                <div className="text-sm text-zinc-400 font-body">Avg. Delivery</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary font-display">{BUSINESS_INFO.rating} ★</div>
                <div className="text-sm text-zinc-400 font-body">Customer Rating</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary font-display">{BUSINESS_INFO.areas.length}+</div>
                <div className="text-sm text-zinc-400 font-body">Areas Covered</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* FEATURES / WHY CHOOSE US */}
      {/* ========================================== */}
      <section id="about" className="py-20 bg-black border-t border-white/5 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider font-body">Why Choose Us</span>
            <h2 className="text-4xl md:text-5xl font-extrabold mt-2 font-display">The RH Pizza Experience</h2>
            <p className="text-zinc-400 mt-4 max-w-2xl mx-auto font-body">
              Premium ingredients, perfect craftsmanship, and a passion for pizza that shines through in every bite.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feature, index) => (
              <div
                key={index}
                className="group p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-zinc-800/50 hover:border-primary/30 transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 font-display">{feature.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed font-body">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* MENU / PRODUCTS */}
      {/* ========================================== */}
        <section id="menu" className="py-20 bg-surface border-t border-white/5 scroll-mt-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
        <div>
          <span className="text-primary text-sm font-semibold uppercase tracking-wider font-body">
            Our Menu
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 font-display">
            Featured Pizzas & More
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {['all', 'pizza', 'sides', 'dessert', 'drinks'].map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 font-body ${
                selectedCategory === category
                  ? 'bg-primary text-black'
                  : 'bg-card text-zinc-400 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {PRODUCTS.filter(
          (p) => selectedCategory === 'all' || p.category === selectedCategory
        ).map((product) => (
          <div
            key={product.id}
            className="
              group
              relative
              aspect-[4/5]
              rounded-3xl
              overflow-hidden
              bg-[#181818]
              border border-white/5
              transition-all
              duration-400
              ease-out
              hover:-translate-y-3
              hover:scale-[1.025]
              hover:border-primary/30
              hover:shadow-[0_30px_60px_rgba(0,0,0,0.55)]
            "
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="
                object-cover
                transition-transform
                duration-500
                ease-out
                group-hover:scale-110
              "
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />

            <div
              className="
                absolute inset-0
                bg-gradient-to-t
                from-black
                via-black/55
                to-transparent
                transition-all
                duration-500
                group-hover:via-black/45
              "
            />

            <div
              className="
                absolute
                inset-0
                opacity-0
                group-hover:opacity-100
                transition-opacity
                duration-500
                bg-gradient-to-br
                from-primary/5
                via-transparent
                to-transparent
              "
            />

            <div
              className="
                absolute
                bottom-0
                inset-x-0
                p-5
                transition-all
                duration-300
                group-hover:-translate-y-1
              "
            >
              <h3 className="text-lg font-bold text-white font-display transition-colors duration-300 group-hover:text-primary">
                {product.name}
              </h3>

              <p className="text-zinc-300 text-sm mt-1.5 line-clamp-2 font-body">
                {product.description}
              </p>

              <div className="flex items-center justify-between mt-3">
                <span className="text-xl font-bold text-primary font-display">
                  Rs. {product.price}
                </span>

                <button
                  onClick={() => addToCart(product)}
                  className="
                    w-9
                    h-9
                    flex
                    items-center
                    justify-center
                    flex-shrink-0
                    rounded-full
                    bg-[#242007]
                    text-primary
                    transition-all
                    duration-300
                    hover:bg-primary
                    hover:text-black
                    hover:rotate-90
                    group-hover:scale-110
                  "
                >
                  <FiPlus className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>

      {/* ========================================== */}
      {/* TESTIMONIALS */}
      {/* ========================================== */}
      <section id="reviews" className="py-20 bg-black border-t border-white/5 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider font-body">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 font-display">What Our Customers Say</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map((testimonial) => (
              <div
                key={testimonial.id}
                className="p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-zinc-800/50 hover:border-primary/30 transition-all hover:-translate-y-1"
              >
                <div className="flex items-center gap-1 text-primary mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FiStar key={i} className={`w-4 h-4 ${i < Math.floor(testimonial.rating) ? 'fill-primary' : 'fill-zinc-600'}`} />
                  ))}
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed font-body">&ldquo;{testimonial.text}&rdquo;</p>
                <div className="mt-4 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm font-display">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium font-display">{testimonial.name}</p>
                    {testimonial.verified && (
                      <p className="text-xs text-green-400 font-body">✓ Verified Order</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* FAQ */}
      {/* ========================================== */}
      <section className="py-20 bg-surface border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider font-body">FAQ</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 font-display">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <details
                key={index}
                className="group bg-card/50 backdrop-blur-sm border border-zinc-800/50 rounded-2xl overflow-hidden transition-all hover:border-primary/30"
              >
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                  <span className="font-semibold text-lg font-display">{faq.question}</span>
                  <FiChevronDown className="w-5 h-5 text-zinc-500 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-6 pb-6 text-zinc-400 leading-relaxed border-t border-white/5 pt-4 font-body">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* CONTACT / FIND US */}
      {/* ========================================== */}
      <section id="contact" className="py-20 bg-black border-t border-white/5 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <span className="text-primary text-sm font-semibold uppercase tracking-wider font-body">Contact</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-2 font-display">Find Us</h2>
              <p className="text-zinc-400 mt-4 max-w-md font-body">
                Visit our kitchen in Model Colony or reach out to us anytime.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <FiMapPin className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="font-medium font-display">Location</p>
                    <p className="text-zinc-400 text-sm font-body">{BUSINESS_INFO.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <FiPhone className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="font-medium font-display">Call Us</p>
                    <a href={`tel:${BUSINESS_INFO.phoneLink}`} className="text-zinc-400 text-sm hover:text-primary transition-colors font-body">
                      {BUSINESS_INFO.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <FiClock className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="font-medium font-display">Working Hours</p>
                    <p className="text-zinc-400 text-sm font-body">{BUSINESS_INFO.hours}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-5">
              
                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden inline-flex items-center gap-3 px-7 py-3 rounded-full bg-gradient-to-r from-green-600 to-green-500 text-white font-semibold shadow-lg shadow-green-600/20 transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(34,197,94,0.45)]"
                >
                  <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  <span className="absolute -left-16 top-0 h-full w-12 rotate-12 bg-white/30 blur-md opacity-0 group-hover:opacity-100 group-hover:translate-x-[260px] transition-all duration-700"></span>
              
                  <FiMessageCircle className="w-5 h-5 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
                  <span className="relative z-10">WhatsApp</span>
                </a>
              
                {/* Call */}
                <a
                  href={`tel:${BUSINESS_INFO.phoneLink}`}
                  className="group relative overflow-hidden inline-flex items-center gap-3 px-7 py-3 rounded-full bg-zinc-800 border border-zinc-700 text-white font-semibold transition-all duration-300 hover:bg-zinc-700 hover:border-primary/40 hover:scale-105 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(255,106,0,0.35)]"
                >
                  <span className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  <span className="absolute -left-16 top-0 h-full w-12 rotate-12 bg-white/20 blur-md opacity-0 group-hover:opacity-100 group-hover:translate-x-[260px] transition-all duration-700"></span>
              
                  <FiPhone className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125" />
                  <span className="relative z-10">Call Now</span>
                </a>
              
                {/* Directions */}
                <a
                  href="https://maps.google.com/?q=Plot+13%2F3+sheet+21+Model+Colony+Malir+Karachi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden inline-flex items-center gap-3 px-7 py-3 rounded-full bg-gradient-to-r from-orange-500 to-primary text-white font-semibold shadow-lg shadow-orange-500/20 transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(255,106,0,0.45)]"
                >
                  <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  <span className="absolute -left-16 top-0 h-full w-12 rotate-12 bg-white/30 blur-md opacity-0 group-hover:opacity-100 group-hover:translate-x-[260px] transition-all duration-700"></span>
              
                  <FiNavigation className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:rotate-12" />
                  <span className="relative z-10">Directions</span>
                </a>
              
              </div>
            </div>

            <div className="h-80 lg:h-auto rounded-2xl overflow-hidden bg-zinc-800/50 border border-zinc-800/50">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.943!2d67.2234!3d24.8235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33b6e8f2a2c2b%3A0x2b2b2b2b2b2b2b2b!2sModel%20Colony%20Malir%2C%20Karachi!5e0!3m2!1sen!2s!4v1641234567890!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="filter invert-[0.1] brightness-[0.8]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* FOOTER */}
      {/* ========================================== */}
      <footer className="border-t border-white/5 py-12 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-primary/30 flex-shrink-0 bg-zinc-800">
                  <Image
                    src="/rhlogo.PNG"
                    alt="RH Pizza Logo"
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div className="text-2xl font-black tracking-tight font-display">
                  RH <span className="text-primary">PIZZA</span>
                </div>
              </div>
              <p className="text-sm text-zinc-500 mt-1 font-body">{BUSINESS_INFO.tagline}</p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-sm">
            
              <a
                href="#menu"
                onClick={(e) => handleNavClick(e, "menu")}
                className="group relative uppercase tracking-[2px] font-semibold text-zinc-400 hover:text-primary transition-all duration-300"
              >
                Menu
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-primary rounded-full transition-all duration-300 group-hover:w-full"></span>
              </a>
            
              <span className="text-primary/40">•</span>
            
              <a
                href="#reviews"
                onClick={(e) => handleNavClick(e, "reviews")}
                className="group relative uppercase tracking-[2px] font-semibold text-zinc-400 hover:text-primary transition-all duration-300"
              >
                Reviews
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-primary rounded-full transition-all duration-300 group-hover:w-full"></span>
              </a>
            
              <span className="text-primary/40">•</span>
            
              <a
                href="#about"
                onClick={(e) => handleNavClick(e, "about")}
                className="group relative uppercase tracking-[2px] font-semibold text-zinc-400 hover:text-primary transition-all duration-300"
              >
                About
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-primary rounded-full transition-all duration-300 group-hover:w-full"></span>
              </a>
            
              <span className="text-primary/40">•</span>
            
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="group relative uppercase tracking-[2px] font-semibold text-zinc-400 hover:text-primary transition-all duration-300"
              >
                Contact
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-primary rounded-full transition-all duration-300 group-hover:w-full"></span>
              </a>
            
            </div>

          <div className="flex items-center gap-4">
            <a
              href={BUSINESS_INFO.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-11 h-11 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-zinc-500 hover:bg-[#1877F2]/15 hover:border-[#1877F2]/40 hover:text-[#1877F2] hover:scale-110 hover:-translate-y-1 hover:rotate-6 hover:shadow-[0_0_25px_rgba(24,119,242,0.45)] transition-all duration-300"
            >
              <FaFacebook className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
            </a>
          
            <a
              href={BUSINESS_INFO.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-11 h-11 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-zinc-500 hover:bg-pink-500/15 hover:border-pink-500/40 hover:text-pink-400 hover:scale-110 hover:-translate-y-1 hover:-rotate-6 hover:shadow-[0_0_25px_rgba(236,72,153,0.45)] transition-all duration-300"
            >
              <FaInstagram className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
            </a>
          
            <a
              href={BUSINESS_INFO.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-11 h-11 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-zinc-500 hover:bg-sky-500/15 hover:border-sky-500/40 hover:text-sky-400 hover:scale-110 hover:-translate-y-1 hover:rotate-6 hover:shadow-[0_0_25px_rgba(14,165,233,0.45)] transition-all duration-300"
            >
              <FaTwitter className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
            </a>
          
            <a
              href={BUSINESS_INFO.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-11 h-11 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-zinc-500 hover:bg-red-500/15 hover:border-red-500/40 hover:text-red-500 hover:scale-110 hover:-translate-y-1 hover:-rotate-6 hover:shadow-[0_0_25px_rgba(239,68,68,0.45)] transition-all duration-300"
            >
              <FaYoutube className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
            </a>
          </div>
          </div>
          <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between text-sm text-zinc-500 font-body">
            <p>&copy; {new Date().getFullYear()} RH Pizza. All rights reserved.</p>
            <p>Hand-tossed • Fire-baked • Karachi</p>
          </div>
        </div>
      </footer>

      {/* ========================================== */}
      {/* FLOATING WHATSAPP BUTTON */}
      {/* ========================================== */}
      <a
        href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=Hello%2C%20I'd%20like%20to%20place%20an%20order.`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 z-50 p-4 bg-green-600 hover:bg-green-700 rounded-full shadow-lg shadow-green-500/30 transition-all hover:scale-110"
        aria-label="Order on WhatsApp"
      >
        <FiMessageCircle className="w-6 h-6 text-white" />
      </a>

      {/* ========================================== */}
      {/* CART DRAWER */}
      {/* ========================================== */}
      <div
        className={`fixed inset-0 z-[60] transition-all duration-300 ${
          isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsCartOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 h-full w-full max-w-md bg-card border-l border-white/5 shadow-2xl transition-transform duration-300 ${
            isCartOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <h2 className="text-xl font-bold font-display">Your Cart</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-white/5 rounded-full transition-colors"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <FaCartShopping className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
                  <p className="text-zinc-400 font-body">Your cart is empty</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="mt-4 text-primary hover:text-primary transition-colors font-body"
                  >
                    Start ordering
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4 bg-zinc-800/50 rounded-xl">
                    <div className="w-16 h-16 rounded-lg bg-zinc-700 flex-shrink-0 overflow-hidden relative">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm font-display">{item.name}</h4>
                      <p className="text-primary font-semibold font-display">Rs. {item.price}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-6 h-6 rounded-full bg-zinc-700 hover:bg-zinc-600 flex items-center justify-center transition-colors"
                        >
                          <FiMinus className="w-3 h-3" />
                        </button>
                        <span className="text-sm font-medium w-6 text-center font-body">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-6 h-6 rounded-full bg-zinc-700 hover:bg-zinc-600 flex items-center justify-center transition-colors"
                        >
                          <FiPlus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-zinc-500 hover:text-red-400 transition-colors"
                    >
                      <FiX className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-white/5 p-6 space-y-4">
                <div className="space-y-2 text-sm font-body">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Subtotal</span>
                    <span className="font-medium">Rs. {cartTotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Delivery Fee</span>
                    <span className="font-medium">{deliveryFee === 0 ? 'FREE' : `Rs. ${deliveryFee}`}</span>
                  </div>
                  {tax > 0 && (
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Tax</span>
                      <span className="font-medium">Rs. {tax}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-bold pt-2 border-t border-white/5">
                    <span className="font-body">Total</span>
                    <span className="text-primary font-display">Rs. {grandTotal}</span>
                  </div>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full py-3 bg-gradient-to-r from-primary to-primary-dark text-black font-bold rounded-xl hover:scale-[1.02] transition-all shadow-lg shadow-primary/30 font-display"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ========================================== */}
      {/* CHECKOUT MODAL */}
      {/* ========================================== */}
      {showCheckout && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-card rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-zinc-800/50 shadow-2xl shadow-primary/10">
            <div className="sticky top-0 bg-card/95 backdrop-blur-sm p-6 border-b border-white/5 flex items-center justify-between z-10">
              <h2 className="text-2xl font-bold font-display">Checkout</h2>
              <button
                onClick={() => {
                  setShowCheckout(false);
                  setPaymentStep(0);
                }}
                className="p-2 hover:bg-white/5 rounded-full transition-colors"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {paymentStep === 0 ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={orderForm.name}
                      onChange={(e) => setOrderForm({ ...orderForm, name: e.target.value })}
                      className="p-3 bg-zinc-800/50 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:ring-2 focus:ring-[#FBDA00] focus:border-transparent font-body"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={orderForm.phone}
                      onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                      className="p-3 bg-zinc-800/50 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:ring-2 focus:ring-[#FBDA00] focus:border-transparent font-body"
                    />
                    <input
                      type="email"
                      placeholder="Email (optional)"
                      value={orderForm.email}
                      onChange={(e) => setOrderForm({ ...orderForm, email: e.target.value })}
                      className="p-3 bg-zinc-800/50 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:ring-2 focus:ring-[#FBDA00] focus:border-transparent md:col-span-2 font-body"
                    />
                  </div>

                  {orderType === 'delivery' && (
                    <>
                      <input
                        type="text"
                        placeholder="Delivery Address"
                        value={orderForm.address}
                        onChange={(e) => setOrderForm({ ...orderForm, address: e.target.value })}
                        className="w-full p-3 bg-zinc-800/50 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:ring-2 focus:ring-[#FBDA00] focus:border-transparent font-body"
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="text"
                          placeholder="Area"
                          value={orderForm.area}
                          onChange={(e) => setOrderForm({ ...orderForm, area: e.target.value })}
                          className="p-3 bg-zinc-800/50 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:ring-2 focus:ring-[#FBDA00] focus:border-transparent font-body"
                        />
                        <input
                          type="text"
                          placeholder="Landmark"
                          value={orderForm.landmark}
                          onChange={(e) => setOrderForm({ ...orderForm, landmark: e.target.value })}
                          className="p-3 bg-zinc-800/50 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:ring-2 focus:ring-[#FBDA00] focus:border-transparent font-body"
                        />
                      </div>
                    </>
                  )}

                  <textarea
                    placeholder="Order Notes (e.g., extra cheese, no onions)"
                    value={orderForm.notes}
                    onChange={(e) => setOrderForm({ ...orderForm, notes: e.target.value })}
                    rows={3}
                    className="w-full p-3 bg-zinc-800/50 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:ring-2 focus:ring-[#FBDA00] focus:border-transparent resize-none font-body"
                  />

                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2 font-body">Payment Method</label>
                    <div className="grid grid-cols-2 gap-3">
                      {BUSINESS_INFO.paymentMethods.map((method) => (
                        <button
                          key={method}
                          onClick={() => setOrderForm({ ...orderForm, paymentMethod: method as any })}
                          className={`p-3 rounded-xl border-2 transition-all text-sm font-medium font-body ${
                            orderForm.paymentMethod === method
                              ? 'border-primary bg-primary/10 text-primary'
                              : 'border-zinc-700 text-zinc-400 hover:border-zinc-500'
                          }`}
                        >
                          {method === 'easypaisa' && 'EasyPaisa'}
                          {method === 'jazzcash' && 'JazzCash'}
                          {method === 'bank' && 'Credit/Debit Card'}
                          {method === 'cod' && 'Cash on Delivery'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      if (orderForm.paymentMethod !== 'cod') {
                        setPaymentStep(1);
                      } else {
                        handlePlaceOrder();
                      }
                    }}
                    className="w-full py-3 bg-gradient-to-r from-primary to-primary-dark text-black font-bold rounded-xl hover:scale-[1.02] transition-all shadow-lg shadow-primary/30 font-display"
                  >
                    {orderForm.paymentMethod !== 'cod' ? 'Continue to Payment' : 'Place Order'}
                  </button>
                </>
              ) : (
                <>
                  <div className="text-center py-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <RiBankCardLine className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold font-display">Complete Payment</h3>
                    <p className="text-zinc-400 text-sm mt-1 font-body">
                      Send payment to the following account and upload the screenshot
                    </p>
                  </div>

                  <div className="bg-zinc-800/50 rounded-xl p-4 space-y-2 text-sm font-body">
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Account</span>
                      <span className="font-medium">
                        {orderForm.paymentMethod === 'easypaisa' ? 'EasyPaisa: 03XX-XXXXXXX' : 
                         orderForm.paymentMethod === 'jazzcash' ? 'JazzCash: 03XX-XXXXXXX' : 
                         'Bank: HBL A/C 1234-5678-9'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Amount</span>
                      <span className="font-bold text-primary font-display">Rs. {grandTotal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Reference</span>
                      <span className="font-mono text-xs text-zinc-500">RH-{Date.now().toString().slice(-6)}</span>
                    </div>
                  </div>

                  <div className="border-2 border-dashed border-zinc-700 rounded-xl p-6 text-center">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setPaymentScreenshot(e.target.files?.[0] || null)}
                      className="hidden"
                      id="screenshot"
                    />
                    <label
                      htmlFor="screenshot"
                      className="cursor-pointer flex flex-col items-center gap-2 text-zinc-400 hover:text-primary transition-colors font-body"
                    >
                      <FiUpload className="w-8 h-8" />
                      <span className="text-sm">Click to upload payment screenshot</span>
                      {paymentScreenshot && (
                        <span className="text-green-400 text-sm">✓ File uploaded</span>
                      )}
                    </label>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setPaymentStep(0)}
                      className="flex-1 py-3 border border-zinc-700 rounded-xl hover:bg-white/5 transition-colors font-body"
                    >
                      Back
                    </button>
                    <button
                      onClick={handlePlaceOrder}
                      className="flex-1 py-3 bg-gradient-to-r from-primary to-primary-dark text-black font-bold rounded-xl hover:scale-[1.02] transition-all shadow-lg shadow-primary/30 font-display"
                    >
                      Confirm Order
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}