/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Search,
  MoreVertical,
  Heart,
  Share2,
  Bookmark,
  ChevronRight,
  TrendingUp,
  Leaf,
  Timer,
  Plus,
  Star,
  ShoppingCart,
  MessageCircle,
  Clock,
  UtensilsCrossed,
  Flame,
  Award,
  History,
  Settings,
  Mail,
  Shield,
  Trash2,
  Camera,
  X,
  Sparkles,
  BookOpen,
  ChevronLeft,
  Check,
  Play,
  Pause,
  RotateCcw,
  ChefHat,
  PartyPopper,
  Bell
} from "lucide-react";

import { Recipe, Post, Achievement, UserProfile } from "./types";
import { initialRecipes, initialPosts, initialAchievements, initialFlourTips } from "./data";

// Doodle sketch-style line-art SVGs for premium hand-drawn sweet styling (No colored emojis)
const DoodleCake = ({ className = "w-5 h-5 inline-block text-current" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={`${className} transform hover:scale-110 hover:rotate-3 transition-transform duration-200 inline-block align-middle`}>
    <circle cx="12" cy="4" r="2" />
    <path d="M12 6c-3.1 0-6 2.2-6 5.5v3c0 2 2.5 3.5 6 3.5s6-1.5 6-3.5v-3C18 8.2 15.1 6 12 6Z" fill="#ffb7a8" fillOpacity="0.15" />
    <path d="M6 14.5c3.5 1 8.5 1 12 0" />
    <path d="M10 20c1 .5 3 .5 4 0" />
  </svg>
);

const DoodleCookie = ({ className = "w-5 h-5 inline-block text-current" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={`${className} transform hover:scale-110 hover:-rotate-3 transition-transform duration-200 inline-block align-middle`}>
    <circle cx="12" cy="12" r="9" fill="#fdd835" fillOpacity="0.1" />
    <path d="M8.5 10c0-.3-.2-.5-.5-.5s-.5.2-.5.5.2.5.5.5.5-.2.5-.5M15.5 11c0-.3-.2-.5-.5-.5s-.5.2-.5.5.2.5.5.5.5-.2.5-.5M11.5 15c0-.3-.2-.5-.5-.5s-.5.2-.5.5.2.5.5.5.5-.2.5-.5" strokeWidth="3" />
    <path d="M12 3a9 9 0 0 1 7.2 3.6M15 18h.01" />
  </svg>
);

const DoodleCupcake = ({ className = "w-5 h-5 inline-block text-current" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={`${className} transform hover:scale-110 hover:translate-y-[-2px] transition-transform duration-200 inline-block align-middle`}>
    <path d="M6 15l1.5 6.5C7.7 22.3 8.5 23 9.5 23h5c1 0 1.8-.7 2-1.5L18 15" fill="#e5c158" fillOpacity="0.1" />
    <path d="M9 15v8 M12 15v8 M15 15v8" strokeWidth="1.2" strokeDasharray="2 2" />
    <path d="M5.5 15c-1 0-1.5-1-1.2-2 .5-1.5 1.7-2.5 3.2-2.5.5-.8 1.5-1.5 2.5-1.5s2 .7 2.5 1.5c1.5 0 2.7 1 3.2 2.5.3 1-.2 2-1.2 2H5.5Z" fill="#ff8e9e" fillOpacity="0.15" />
    <circle cx="12" cy="6" r="2.5" />
  </svg>
);

const DoodlePie = ({ className = "w-5 h-5 inline-block text-current" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={`${className} transform hover:scale-110 transition-transform duration-200 inline-block align-middle`}>
    <path d="M3 13h18 M5 13l1.5 6.5c.2 1 1 1.5 2 1.5h7c1 0 1.8-.5 2-1.5L19 13" fill="#ffe0b2" fillOpacity="0.15" />
    <path d="M12 13v8 M8.5 13l1 8 M15.5 13l-1 8" strokeWidth="1.2" />
    <path d="M3 13c1-1.5 3-1.5 4.5 0s3.5-1.5 4.5 0 3.5-1.5 4.5 0 3.5-1.5 4.5 0" />
    <path d="M10 6s1-2 2-2 2 2 2 2M12 7V4" strokeWidth="1.5" />
  </svg>
);

const DoodleStar = ({ className = "w-4 h-4 inline-block text-current" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={`${className} animate-pulse inline-block align-middle`}>
    <path d="M12 2l2.5 6.5s.5.5 1 .5l6.5.5-5 4.5s-.2.8 0 1.2l1.5 6.3-6.5-3.5s-.6 0-1 0l-6.5 3.5 1.5-6.3c.2-.4 0-1.2 0-1.2l-5-4.5 6.5-.5c.5 0 1-.5 1-.5L12 2z" />
  </svg>
);

const DoodleSparkle = ({ className = "w-4 h-4 inline-block text-current" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={`${className} inline-block align-middle`}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
    <path d="M6.3 6.3l2.9 2.9M14.8 14.8l2.9 2.9M6.3 17.7l2.9-2.9M14.8 9.2l2.9-2.9" strokeWidth="1.5" />
  </svg>
);

const DoodleTrophy = ({ className = "w-5 h-5 inline-block text-current" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={`${className} inline-block align-middle`}>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M6 4h12v7c0 3-2 6-6 6s-6-3-6-6V4Z" fill="#fff9eb" fillOpacity="0.2" />
    <path d="M12 17v4M9 21h6" />
  </svg>
);

const DoodleMap = ({ className = "w-5 h-5 inline-block text-current" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={`${className} inline-block align-middle`}>
    <path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" />
    <path d="M9 3v15M15 6v15" />
  </svg>
);

const DoodlePhoto = ({ className = "w-5 h-5 inline-block text-current" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={`${className} inline-block align-middle`}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="12" cy="11" r="4" />
    <circle cx="12" cy="11" r="1.5" />
    <circle cx="18" cy="7" r="1" />
  </svg>
);

const DoodleHeart = ({ className = "w-5 h-5 inline-block text-current" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={`${className} inline-block align-middle`}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" fill="#ff8e9e" fillOpacity="0.15" />
  </svg>
);

// Helper function to render ingredient icon dynamically using custom hand-drawn vector doodle components
const renderIngredientIcon = (emoji: string, name: string) => {
  if (name.includes("黄油") || name.includes("芝士") || name.includes("奶酪") || name.includes("乳酪") || emoji === "🧈") {
    return <DoodlePie className="w-5 h-5 text-amber-700/80" />;
  }
  if (name.includes("奶") || name.includes("乳") || name.includes("霜") || emoji === "🥛") {
    return <DoodleCupcake className="w-5 h-5 text-rose-300" />;
  }
  if (name.includes("粉") || name.includes("麦") || emoji === "🌾") {
    return <DoodleCookie className="w-5 h-5 text-amber-800/80" />;
  }
  if (name.includes("糖") || emoji === "🍬") {
    return <DoodleStar className="w-5 h-5 text-[#ffb74d]" />;
  }
  if (name.includes("莓") || emoji === "🍓") {
    return <DoodleCake className="w-5 h-5 text-strawberry-jam" />;
  }
  if (name.includes("柠檬") || emoji === "🍋") {
    return <DoodleSparkle className="w-5 h-5 text-honey-glaze animate-pulse" />;
  }
  return <DoodleHeart className="w-5 h-5 text-strawberry-jam animate-pulse" />;
};

// Web Audio API Synthesizer for Baking Sound Effects
let audioCtx: AudioContext | null = null;

const initAudio = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
};

export const playBakingSound = (type: "crisp" | "puffy" | "ding" | "rustle" | "sweet" | "click" | "cookie" | "cream" | "flour" | "like" | "achievement") => {
  try {
    const ctx = initAudio();
    if (!ctx) return;

    const now = ctx.currentTime;

    if (type === "crisp" || type === "cookie") {
      // Crisp cookie / crunchy bite
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.type = "triangle";
      osc.frequency.setValueAtTime(580, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.12);

      gainNode.gain.setValueAtTime(0.12, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    } else if (type === "puffy" || type === "cream") {
      // Soft airy cream / soufflé / rise sound
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(440, now + 0.3);

      gainNode.gain.setValueAtTime(0.01, now);
      gainNode.gain.linearRampToValueAtTime(0.12, now + 0.12);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === "ding") {
      // Crystal clear oven chime "Ding!" when bake is complete
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc1.type = "sine";
      osc1.frequency.setValueAtTime(1200, now);
      osc1.frequency.exponentialRampToValueAtTime(800, now + 0.8);

      osc2.type = "sine";
      osc2.frequency.setValueAtTime(1500, now);
      osc2.frequency.exponentialRampToValueAtTime(1000, now + 0.8);

      gainNode.gain.setValueAtTime(0.15, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

      osc1.connect(gainNode);
      osc2.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.8);
      osc2.stop(now + 0.8);
    } else if (type === "rustle" || type === "flour") {
      // Cozy short slide / puff noise (wheat dust / flour shaking)
      const osc = ctx.createOscillator();
      const biquad = ctx.createBiquadFilter();
      const gainNode = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(90, now);
      osc.frequency.exponentialRampToValueAtTime(280, now + 0.22);

      biquad.type = "bandpass";
      biquad.frequency.setValueAtTime(450, now);
      biquad.Q.setValueAtTime(12, now);

      gainNode.gain.setValueAtTime(0.15, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

      osc.connect(biquad);
      biquad.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.22);
    } else if (type === "sweet" || type === "like") {
      // Sweet heart chime (loving pink pop)
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(1100, now + 0.22);

      gainNode.gain.setValueAtTime(0.14, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.22);
    } else if (type === "click") {
      // UI feedback pop
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(750, now);
      osc.frequency.exponentialRampToValueAtTime(350, now + 0.05);

      gainNode.gain.setValueAtTime(0.06, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === "achievement") {
      // Cheerful and encouraging ascending chime chord (with Sparkle)
      const freqs = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 (Major triad, high notes)
      freqs.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        osc.type = "sine";
        // Stagger the start times to make a beautiful arpeggio
        const startTime = now + index * 0.08;
        const duration = 0.45 - index * 0.05;
        
        osc.frequency.setValueAtTime(freq, startTime);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.05, startTime + duration); // lovely slight upward pitch glide

        gainNode.gain.setValueAtTime(0.001, startTime);
        gainNode.gain.linearRampToValueAtTime(0.12, startTime + 0.04);
        gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

        osc.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        osc.start(startTime);
        osc.stop(startTime + duration);
      });
    }
  } catch (e) {
    console.warn("Web Audio failed:", e);
  }
};

export default function App() {
  // --- Navigation & Core States ---
  const [activeTab, setActiveTab] = useState<"home" | "category" | "publish" | "community" | "my">("home");
  
  // Dynamic collections from initial constants
  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    const saved = localStorage.getItem("baking_recipes");
    return saved ? JSON.parse(saved) : initialRecipes;
  });
  
  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem("baking_posts");
    return saved ? JSON.parse(saved) : initialPosts;
  });

  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    const saved = localStorage.getItem("baking_achievements");
    return saved ? JSON.parse(saved) : initialAchievements;
  });

  // User profile state
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem("baking_profile");
    if (saved) return JSON.parse(saved);
    return {
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQVCYIOg-qG_eFsl9g3bO1jOmpnYqzaxP_RiUhw7dkRW2TEQEdBTKqSb6AsiAV2JiEFBEPgI3uUYp7XaZ5zHN4-likoaxM8bshIjXC02HG86xK1iEjo0_JD82_8Hr3ly3zejk0SMYb1j9xxYCroVRJBrTeq3BYzuGWIF1ol47NosUJ6LdoYgsIAxFjPTL54_BVWUU_DznYQjgZRQHQOUFtdGDfLbLveOvwVq-JkRYSwupg5fOZ4rB9XVVjf7-J6FPjVUEQ2Riuu073",
      nickname: "香草戚风酱",
      bio: "在烤箱的香气中寻找生活的小确幸。专注于天然酵母面包和法式甜品。",
      level: "资深面点师",
      publicProfile: true,
      notifications: false
    };
  });

  // Bookmark list (saved recipes)
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem("baking_bookmarks");
    return saved ? JSON.parse(saved) : ["r1", "r2", "r4"];
  });

  // Search History
  const [searchHistory, setSearchHistory] = useState<string[]>(() => {
    const saved = localStorage.getItem("baking_search_history");
    return saved ? JSON.parse(saved) : ["天然酵母面包", "抹茶拿铁", "柠檬塔"];
  });

  // App state controls
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [showFlourDetail, setShowFlourDetail] = useState<boolean>(false);
  const [showAchievements, setShowAchievements] = useState<boolean>(false);
  const [selectedFlourIndex, setSelectedFlourIndex] = useState<number>(0);
  const [showEditProfile, setShowEditProfile] = useState<boolean>(false);

  // Follow-along Mode state
  const [followActive, setFollowActive] = useState<boolean>(false);
  const [followCurrentStep, setFollowCurrentStep] = useState<number>(0);
  const [followTimer, setFollowTimer] = useState<number>(300); // default 5 mins
  const [followTimerActive, setFollowTimerActive] = useState<boolean>(false);
  const [showCelebration, setShowCelebration] = useState<boolean>(false);
  const [showTodayDessert, setShowTodayDessert] = useState<boolean>(false);
  const [guessSeed, setGuessSeed] = useState<number>(0);

  // Follow-along Mode timer effect
  useEffect(() => {
    let interval: any = null;
    if (followTimerActive && followTimer > 0) {
      interval = setInterval(() => {
        setFollowTimer(prev => {
          if (prev <= 1) {
            setFollowTimerActive(false);
            if (typeof showToast === "function") {
              showToast("⏱️ 计时倒计时完成！快看看您的成品情况吧！");
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [followTimerActive, followTimer]);
  
  // Search Overlay Control
  const [searchQuery, setSearchQuery] = useState("");
  const [searchActive, setSearchActive] = useState(false);
  const [searchFilteredRecipes, setSearchFilteredRecipes] = useState<Recipe[]>([]);

  // Community Feed Tab selection: "得意大作品" (Masterpiece) or "翻车俱乐部" (Epic Fail Club)
  const [communityTab, setCommunityTab] = useState<"masterpiece" | "fail">("masterpiece");

  // Category filter state
  const [recipeCategoryFilter, setRecipeCategoryFilter] = useState<"全部" | "蛋糕" | "面包" | "饼干">("全部");
  const [catSearchQuery, setCatSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("全部");

  // Navigation state overlays
  const [showFavorites, setShowFavorites] = useState<boolean>(false);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [showFootprint, setShowFootprint] = useState<boolean>(false);
  const [showRefrigerator, setShowRefrigerator] = useState<boolean>(false);

  // --- Dynamic datasets ---
  // Refrigerator Ingredients
  const [refrigeratorIngredients, setRefrigeratorIngredients] = useState(() => {
    const saved = localStorage.getItem("baking_fridge");
    if (saved) return JSON.parse(saved);
    return [
      { id: "ing1", name: "发酵无盐黄油", category: "冷藏", expireDays: 3, freshnessPercent: 30, emoji: "🧈", unit: "200g" },
      { id: "ing2", name: "总统淡奶油", category: "冷藏", expireDays: 6, freshnessPercent: 65, emoji: "🥛", unit: "250ml" },
      { id: "ing3", name: "日本宇治大福粉", category: "干货", expireDays: 120, freshnessPercent: 95, emoji: "🌾", unit: "1.5kg" },
      { id: "ing4", name: "新鲜红颜草莓", category: "果蔬", expireDays: 2, freshnessPercent: 20, emoji: "🍓", unit: "400g" },
      { id: "ing5", name: "细白砂糖", category: "干货", expireDays: 80, freshnessPercent: 88, emoji: "🍬", unit: "500g" },
      { id: "ing6", name: "香草荚豆蔻", category: "干货", expireDays: 45, freshnessPercent: 75, emoji: "🫛", unit: "5支" },
      { id: "ing7", name: "极润全脂鲜奶", category: "冷藏", expireDays: 4, freshnessPercent: 40, emoji: "🥛", unit: "1L" },
      { id: "ing8", name: "进口香水柠檬", category: "果蔬", expireDays: 14, freshnessPercent: 80, emoji: "🍋", unit: "3个" }
    ];
  });

  // Persist fridge state
  useEffect(() => {
    localStorage.setItem("baking_fridge", JSON.stringify(refrigeratorIngredients));
  }, [refrigeratorIngredients]);

  // Baking History list
  const [bakingHistory, setBakingHistory] = useState(() => {
    const saved = localStorage.getItem("baking_history_list");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: "h1",
        recipeTitle: "熔岩黑巧克力蛋糕",
        date: "2026-06-10",
        rating: 5,
        comment: "流心效果简直无敌了！勺子一挖浓郁丝滑的热巧浆就流淌出来，幸福感直接拉满，搭配新鲜红桑葚口感更丰富！",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&auto=format&fit=crop&q=80",
        tag: "顶级杰作",
        difficulty: "中等难度",
        time: "45分钟"
      },
      {
        id: "h2",
        recipeTitle: "草莓云朵纸杯蛋糕",
        date: "2026-06-08",
        rating: 4,
        comment: "做成送闺蜜的小礼盒了，轻柔的小纸杯口感像云朵般蓬松，可惜裱花有点歪，不过乳酪霜超级鲜甜！🍓🎈",
        image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=400&auto=format&fit=crop&q=80",
        tag: "完美出炉",
        difficulty: "简单",
        time: "30分钟"
      },
      {
        id: "h3",
        recipeTitle: "小山园抹茶曲奇",
        date: "2026-06-02",
        rating: 2,
        comment: "烤箱底温好像过高了，底部有一圈带了微黑色焦边，抹茶的翠绿也有些发暗，吃起来略苦，下次调低10度再试～🍵",
        image: "https://images.unsplash.com/photo-1558961312-50346c09988b?w=400&auto=format&fit=crop&q=80",
        tag: "微微翻车 💔",
        difficulty: "简单",
        time: "25分钟"
      }
    ];
  });

  // Persist history state
  useEffect(() => {
    localStorage.setItem("baking_history_list", JSON.stringify(bakingHistory));
  }, [bakingHistory]);

  // Footprint Landmarks / Checkpoints list
  const [footprints, setFootprints] = useState([
    { id: "fp1", name: "巴黎可颂圣殿", city: "巴黎", completedCount: 3, checked: true, story: "解锁金黄折叠千层可颂秘法，完美酥焦，蓬松多孔。", icon: "croissant" },
    { id: "fp2", name: "东京抹茶静地", city: "东京", completedCount: 5, checked: true, story: "掌握高纯宇治抹茶过筛、水洗与特调霜烘焙火候，微苦回甘。", icon: "matcha" },
    { id: "fp3", name: "静冈红颜果园", city: "静冈", completedCount: 2, checked: true, story: "亲手熬制草莓乳酪玫瑰霜，将香甜揉进雪白松软的蛋糕胚。", icon: "strawberry" },
    { id: "fp4", name: "慕尼黑麦香村舍", city: "慕尼黑", completedCount: 4, checked: true, story: "自制古法低温鲁邦种，在漫长的低温熟成中捕获风味的弧度。", icon: "wheat" },
    { id: "fp5", name: "布鲁塞尔泡芙港", city: "布鲁塞尔", completedCount: 0, checked: false, story: "尚未打卡。解锁‘爆浆奶油修女泡芙’或‘闪电酥皮泡芙’挑战即可解锁地标！", icon: "puff" },
  ]);

  // Fridge specific top level UI states
  const [fridgeLightWarm, setFridgeLightWarm] = useState<boolean>(true);
  const [newIngName, setNewIngName] = useState<string>("");
  const [newIngCategory, setNewIngCategory] = useState<string>("冷藏");
  const [newIngExpiry, setNewIngExpiry] = useState<number>(7);
  const [newIngUnit, setNewIngUnit] = useState<string>("150g");

  // Guess Likes Memo List using guessSeed
  const guessLikesList = React.useMemo(() => {
    const total = recipes.length;
    const items = [...recipes];
    const startIndex = (guessSeed * 2) % total;
    const selected = [];
    for (let i = 0; i < Math.min(total, 4); i++) {
      selected.push(items[(startIndex + i) % total]);
    }
    return selected;
  }, [recipes, guessSeed]);

  // Publish form state
  const [newPostContent, setNewPostContent] = useState("");
  const [newPostTags, setNewPostTags] = useState("");
  const [selectedPublishImage, setSelectedPublishImage] = useState(
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDExFAF_cEq1rxJni0sl3WS7TZpc0OsB5YtjAMevEzmsJKd12rpNmFsG3mYkXnjdaT13SdIHdZfRJllvKFzBn7bSbcLMg0oFb_6SgILcJR5keBe1XE3ySB4QemSilGh151xte6YiWXvdWEoM12aHI-p8E8QV4dpL36ot4xdel2waxbXuG7pc1O5sM7Bxt1YGTuE4Kf5nu8uH6hgxD0bmKjkUSJU0T4FueoBvdl-CHiAn5rmUIZ2H-_p-VuePFXlV6YypNJKT41vlYrP"
  );
  const [isEpicFailPost, setIsEpicFailPost] = useState(false);

  // General Toast notifications
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Confetti particles for achievements screen
  const [confettiList, setConfettiList] = useState<{ id: number; left: string; color: string; delay: string; duration: string }[]>([]);

  const createConfetti = () => {
    const colors = ["#E57373", "#FFB74D", "#81C784", "#64B5F6", "#BA68C8"];
    const newList = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: `${Math.random() * 1.5}s`,
      duration: `${2 + Math.random() * 2.5}s`
    }));
    setConfettiList(newList);
    setTimeout(() => {
      setConfettiList([]);
    }, 5000);
  };

  // --- Sync storage changes ---
  useEffect(() => {
    localStorage.setItem("baking_recipes", JSON.stringify(recipes));
  }, [recipes]);

  useEffect(() => {
    localStorage.setItem("baking_posts", JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem("baking_achievements", JSON.stringify(achievements));
  }, [achievements]);

  useEffect(() => {
    localStorage.setItem("baking_profile", JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem("baking_bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem("baking_search_history", JSON.stringify(searchHistory));
  }, [searchHistory]);

  // Handle Confetti spawn
  useEffect(() => {
    if (showAchievements) {
      const colors = ["#E57373", "#A5D6A7", "#FFB74D", "#FBC02D", "#F06292", "#4FC3F7"];
      const particles = Array.from({ length: 60 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: `${Math.random() * 1.5}s`,
        duration: `${2 + Math.random() * 2.5}s`
      }));
      setConfettiList(particles);
    } else {
      setConfettiList([]);
    }
  }, [showAchievements]);

  // Toast dispatch
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  // Recipe Category and search combinations
  const handleSearchSubmit = (queryStr: string) => {
    const normalized = queryStr.trim().toLowerCase();
    if (!normalized) {
      setSearchFilteredRecipes([]);
      return;
    }
    // Record history
    if (!searchHistory.includes(queryStr)) {
      setSearchHistory(prev => [queryStr, ...prev.slice(0, 7)]);
    }
    // Filter recipes
    const filtered = recipes.filter(
      r =>
        r.title.toLowerCase().includes(normalized) ||
        r.intro.toLowerCase().includes(normalized) ||
        r.category.toLowerCase().includes(normalized)
    );
    setSearchFilteredRecipes(filtered);
    setSearchQuery(queryStr);
  };

  // Clear search state safely
  const clearSearch = () => {
    setSearchQuery("");
    setSearchFilteredRecipes([]);
  };

  const handleLikePost = (postId: string) => {
    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const likedByMeNow = !p.likedByByMe;
          if (likedByMeNow) {
            playBakingSound("sweet");
          } else {
            playBakingSound("click");
          }
          return {
            ...p,
            likedByByMe: likedByMeNow,
            likes: likedByMeNow ? p.likes + 1 : p.likes - 1
          };
        }
        return p;
      })
    );
  };

  const toggleBookmarkRecipe = (recipeId: string) => {
    let newBookmarks = [...bookmarks];
    if (newBookmarks.includes(recipeId)) {
      newBookmarks = newBookmarks.filter(id => id !== recipeId);
      showToast("已从我的收藏和日记笔记中移除");
      playBakingSound("click");
    } else {
      newBookmarks.push(recipeId);
      showToast("已成功收藏到我的烘焙日记笔记 📝");
      playBakingSound("sweet");
      
      // Update achievements
      setAchievements(prev =>
        prev.map(ach => {
          if (ach.id === "a1" && !ach.unlocked) {
            return { ...ach, currentProgress: 1, unlocked: true };
          }
          return ach;
        })
      );
    }
    setBookmarks(newBookmarks);
  };

  // Profile Edit fields intermediate states values
  const [editNickname, setEditNickname] = useState(userProfile.nickname);
  const [editBio, setEditBio] = useState(userProfile.bio);
  const [editLevel, setEditLevel] = useState(userProfile.level);
  const [editPublicProfile, setEditPublicProfile] = useState(userProfile.publicProfile);
  const [editNotifications, setEditNotifications] = useState(userProfile.notifications);

  const startEditingProfile = () => {
    setEditNickname(userProfile.nickname);
    setEditBio(userProfile.bio);
    setEditLevel(userProfile.level);
    setEditPublicProfile(userProfile.publicProfile);
    setEditNotifications(userProfile.notifications);
    setShowEditProfile(true);
  };

  const saveProfileChanges = () => {
    setUserProfile({
      avatar: userProfile.avatar,
      nickname: editNickname,
      bio: editBio,
      level: editLevel,
      publicProfile: editPublicProfile,
      notifications: editNotifications
    });
    setShowEditProfile(false);
    showToast("个人资料已更新");
  };

  const [activeStepIngredients, setActiveStepIngredients] = useState<{ [key: string]: boolean }>({});

  const handleToggleIngredient = (recipeId: string, idx: number) => {
    const key = `${recipeId}-${idx}`;
    setActiveStepIngredients(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Publish a Post
  const handlePublishPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) {
      showToast("请说点什么吧，分享你的甜美灵感！");
      return;
    }

    const tagsArray = newPostTags
      .split(/[\s,#，#]+/)
      .filter(t => t.trim().length > 0)
      .map(t => t.replace(/^#/, ""));

    const newPostItem: Post = {
      id: `p-${Date.now()}`,
      username: userProfile.nickname,
      userAvatar: userProfile.avatar,
      timeAgo: "刚刚",
      content: newPostContent,
      images: [selectedPublishImage],
      tags: tagsArray.length > 0 ? tagsArray : ["烘焙时光", "我的得意作"],
      likes: 1,
      commentsCount: 0,
      likedByByMe: true
    };

    setPosts([newPostItem, ...posts]);
    // Reset publish input
    setNewPostContent("");
    setNewPostTags("");
    showToast("分享成功！已同步至烘焙圈");
    
    // Auto shift to community feed
    setCommunityTab(isEpicFailPost ? "fail" : "masterpiece");
    setActiveTab("community");
  };

  const sampleFoodImagesForPublish = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCYmWSbfdprrxl7g6vS6VD1L5FjUHeIcXICNSGUmZn-KScVAJEmv32iH5Sqbhl85G3GeM-7tvPDSRv0fd0p7HL5HoPJWsH56_IGl3SaOl02ImnN3GLwOKOLOSFb6xBnyh1mkNGscQx24s-3rricKMcWfg-izORax633rW5bAAXObU-Tj5b4a_PQC0omeKMuooy7iloE8dpo-xNzHfSzskRdp4gk_jfqZqj1AsQbN79DxmeNDS026M23-_ws4O1D70eT00PrxFxMjwhb",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDyy459laLXshebI6iiacFUTtjZplhlaDXOCQDcuFp8syCtzuIwrsZcOcs_TIZaMvr-ifYlfdZU8dsVE7B3-Syq0V7i-hzOSaBgCS9SYng_rBk0o0-3h1uY1JO5nJylSpKTVs0wjF8iNI3TI33JjxjPnzRrgJX28FjaSzXShqkFBjw3RNC76Y1Md1WPbrC7kkPABud8DwdNizYUXHOmSfFN8zYxeS7jDyudKOlBqhhoNgHwbW3PcjUdBxk1Re_zPCCuJY9212tkPVEY",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD5_2pdb8ugQ4LFe_NQFWk6Xb_d-zQTRMV1PPhsPiLskyPsnYgK_lRjQqJ7hEM0I8sACwabIX_4d9t2_4mnmXJauhjUgR4DBa81JX-HSiZfhGhXZ9HCdui-NGLW_OGqqHmL3BJHOtwq9TDCz20BGgJcVh30z4lFVEqajPpx1oqFsMNV5EgCHlPGeb-JZZYFvlm1UV6L2yxfsnBi3O1WHdKlqJtpNFMCtLS_ehbbI__q-6dvDztj6L_-KnqPOIn81Jv_g2yVukhRiIkG",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuANLo7IH93vo5r9GIiF5PCRXM9bzXomL5Qb7Av5tPM4gRG9fhw96a9XHYkPekjXdh8TwXSPuT938HlKnXoSLilF68WBe8axqxukCkGcdzC0nYyn9uPsqw-IIQM7eDybvtF1piT95Az9m5KIcXHTN4n_nhGT5zMlsfpll4-IUzSvu_vNvrWnnSpwAgd0UGp7bbyZtle-M7byBH-8TF1iEYahnrlKp53t9KwRbWkA9Amj2Qox9ELr401E_01L9DbTIX4B4nXjd4oH1ms8",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCT_Cn8d62tuzvhStG8bYWnHeiofYAvFeDAeK48h0LOQFiGd6Bxj4ZDBikl0a3JaMW7dyEAhznxUG9dya2LGTr5vQIlp7HLDcPDgcQnbPhpb3EsPXXOX74n0Hh27pPB9Vtn7fmePTw_t6k52R33dOX4HPyP3YxNDX3Jom4osBp8ClC3H-z1Q6WKmDF4I7ctxiDkpR7HK-BBH93qYZDP1SG92PfYqam3n9oMuGAKOCTWL251ksLEFB-IF1uV6-GJKLjMwCFYMQNQczSd",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDExFAF_cEq1rxJni0sl3WS7TZpc0OsB5YtjAMevEzmsJKd12rpNmFsG3mYkXnjdaT13SdIHdZfRJllvKFzBn7bSbcLMg0oFb_6SgILcJR5keBe1XE3ySB4QemSilGh151xte6YiWXvdWEoM12aHI-p8E8QV4dpL36ot4xdel2waxbXuG7pc1O5sM7Bxt1YGTuE4Kf5nu8uH6hgxD0bmKjkUSJU0T4FueoBvdl-CHiAn5rmUIZ2H-_p-VuePFXlV6YypNJKT41vlYrP"
  ];

  return (
    <div className="min-h-screen flex items-center justify-center py-4 bg-gradient-to-tr from-[#ffe4e0] via-[#fffbf6] to-[#ffdcb3] bg-pastry-dots p-2 overflow-x-hidden font-vietnam relative">
      
      {/* Universal Floating Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-10 z-999 bg-[#5c4037] text-[#fff9eb] border border-[#ffdad4]/30 px-6 py-3 rounded-full shadow-bubble-lg flex items-center gap-2 font-medium tracking-tight text-sm"
          >
            <Sparkles className="w-4 h-4 text-strawberry-jam animate-bounce" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main phone frame container */}
      <div className="w-[390px] h-[844px] bg-pastry-dots text-on-surface rounded-[44px] shadow-bubble-lg border-[10px] border-[#ffd9d4] overflow-hidden flex flex-col relative shrink-0">
        
        {/* Top Status Bar Decoration */}
        <div className="h-6 w-full bg-[#fff9f6]/95 flex items-center justify-between px-6 text-xs text-on-surface-variant font-quicksand font-bold relative z-30 select-none">
          <span className="flex items-center">09:41 <DoodleCake className="w-3.5 h-3.5 ml-1 text-[#ff8e9e]" /></span>
          <div className="w-[100px] h-4 bg-[#ffd9d4] rounded-full absolute left-1/2 -translate-x-1/2 top-1.5 flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-[#ffb7a8] rounded-full mr-1.5"></div>
            <div className="w-10 h-0.5 bg-[#fffdf9]/50 rounded-full"></div>
          </div>
          <div className="flex items-center gap-1.5 text-[#8d6e63]">
            <span className="material-symbols-outlined text-xs">signal_cellular_4_bar</span>
            <span className="material-symbols-outlined text-[#E57373] text-xs">wifi</span>
            <span className="material-symbols-outlined text-xs">battery_charging_full</span>
          </div>
        </div>

        {/* Dynamic Decorative Baking Rain Layer on Main Tabs */}
        {["home", "category", "community", "my"].includes(activeTab) && !(showFavorites || showHistory || showFootprint || showRefrigerator || showEditProfile || showAchievements || showTodayDessert || showFlourDetail || selectedRecipe || searchActive) && (
          <div className="absolute inset-x-0 pointer-events-none overflow-hidden select-none z-[5]" style={{ top: "24px", bottom: "80px" }}>
            <style>{`
              @keyframes cookieFall {
                0% {
                  transform: translateY(-80px);
                }
                100% {
                  transform: translateY(860px);
                }
              }
              @keyframes cookieSway {
                0%, 100% {
                  transform: translateX(-8px) rotate(-10deg);
                }
                50% {
                  transform: translateX(8px) rotate(10deg);
                }
              }
            `}</style>
            {[
              // 4 rows of 4 items = 16 items total
              // Row 0
              { left: "10%", delay: "0s", scale: 0.9, dur: "2.8s" },
              { left: "35%", delay: "0.4s", scale: 1.1, dur: "3.2s" },
              { left: "60%", delay: "0.2s", scale: 0.8, dur: "2.6s" },
              { left: "85%", delay: "0.5s", scale: 1.0, dur: "3.0s" },
              // Row 1
              { left: "15%", delay: "1.5s", scale: 1.1, dur: "3.1s" },
              { left: "40%", delay: "1.9s", scale: 0.85, dur: "2.7s" },
              { left: "65%", delay: "1.7s", scale: 1.0, dur: "3.4s" },
              { left: "90%", delay: "2.1s", scale: 0.95, dur: "2.9s" },
              // Row 2
              { left: "8%", delay: "3.0s", scale: 0.85, dur: "2.5s" },
              { left: "33%", delay: "3.4s", scale: 1.05, dur: "3.3s" },
              { left: "58%", delay: "3.2s", scale: 0.9, dur: "2.8s" },
              { left: "83%", delay: "3.6s", scale: 1.1, dur: "3.1s" },
              // Row 3
              { left: "12%", delay: "4.5s", scale: 1.0, dur: "3.2s" },
              { left: "38%", delay: "4.9s", scale: 0.9, dur: "2.6s" },
              { left: "63%", delay: "4.7s", scale: 1.1, dur: "3.0s" },
              { left: "88%", delay: "5.1s", scale: 0.85, dur: "3.4s" }
            ].map((item, idx) => {
              // Determine what type of baking graphic to render based on activeTab
              let type: "cookie" | "croissant" | "cake" = "cookie";
              if (activeTab === "category") {
                type = "croissant";
              } else if (activeTab === "community") {
                type = "cake";
              } else if (activeTab === "my") {
                // Combination of three (cyclic mix)
                const types: ("cookie" | "croissant" | "cake")[] = ["cookie", "croissant", "cake"];
                type = types[idx % 3];
              }

              return (
                <div
                  key={idx}
                  className="absolute"
                  style={{
                    left: item.left,
                    animation: `cookieFall 7s linear infinite`,
                    animationDelay: item.delay,
                    top: "-50px"
                  }}
                >
                  <div
                    style={{
                      animation: `cookieSway ${item.dur} ease-in-out infinite alternate`,
                      transform: `scale(${item.scale})`
                    }}
                  >
                    {type === "cookie" && (
                      <svg width="34" height="34" viewBox="0 0 42 42" fill="none" className="opacity-45 select-none pointer-events-none">
                        <circle cx="21" cy="21" r="18" stroke="#8d5d4e" strokeWidth="2.2" strokeDasharray="4 2" fill="rgba(253, 226, 220, 0.15)" />
                        <circle cx="21" cy="21" r="15.5" stroke="#8d5d4e" strokeWidth="1.2" fill="none" />
                        <circle cx="15" cy="15" r="1.5" fill="#8d5d4e" />
                        <circle cx="27" cy="15" r="1.5" fill="#8d5d4e" />
                        <circle cx="21" cy="21" r="1.5" fill="#8d5d4e" />
                        <circle cx="15" cy="27" r="1.5" fill="#8d5d4e" />
                        <circle cx="27" cy="27" r="1.5" fill="#8d5d4e" />
                      </svg>
                    )}
                    {type === "croissant" && (
                      <svg width="34" height="34" viewBox="0 0 42 42" fill="none" className="opacity-45 select-none pointer-events-none">
                        <path d="M7 26C7 16 14 10 24 10C34 10 37 18 35 24C33 30 26 32 20 32C14 32 7 30 7 26Z" stroke="#8d5d4e" strokeWidth="2.2" fill="rgba(253, 226, 220, 0.15)" strokeLinejoin="round" />
                        <path d="M14 13C16 18 19 23 20 29" stroke="#8d5d4e" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M21 10C23 16 26 21 27 28" stroke="#8d5d4e" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M28 12C29 17 31 22 31 26" stroke="#8d5d4e" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    )}
                    {type === "cake" && (
                      <svg width="34" height="34" viewBox="0 0 42 42" fill="none" className="opacity-45 select-none pointer-events-none">
                        <circle cx="21" cy="9" r="2.5" fill="#8d5d4e" />
                        <path d="M21 9 C22 5 25 4 26 4" stroke="#8d5d4e" strokeWidth="1.2" strokeLinecap="round"/>
                        <path d="M12 22 C11 18 14 14 21 14 C28 14 31 18 30 22 C29 24 13 24 12 22 Z" stroke="#8d5d4e" strokeWidth="2" fill="rgba(253, 226, 220, 0.15)" strokeLinejoin="round" />
                        <path d="M14 24 L16 34 C16.5 36 17.5 36 18 36 L24 36 C24.5 36 25.5 36 26 34 L28 24 Z" stroke="#8d5d4e" strokeWidth="2" fill="none" strokeLinejoin="round" />
                        <line x1="18.5" y1="24" x2="19.5" y2="35.5" stroke="#8d5d4e" strokeWidth="1.5" />
                        <line x1="23.5" y1="24" x2="22.5" y2="35.5" stroke="#8d5d4e" strokeWidth="1.5" />
                      </svg>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* --- DYNAMIC VIEWPORT SCENE --- */}
        <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar pb-28 relative bg-transparent z-10">
          
          <AnimatePresence mode="wait">

            {/* SCREEN: TODAY DESSERT CURATION (今日甜品) */}
            {showTodayDessert && (
              <motion.div
                key="today-dessert-overlay"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 180 }}
                className="absolute inset-x-0 top-0 bottom-0 z-50 bg-pastry-dots flex flex-col overflow-y-auto no-scrollbar"
              >
                {/* Today Dessert App-bar */}
                <header className="sticky top-0 bg-[#fff9f6]/95 backdrop-blur-md z-45 flex items-center justify-between px-5 py-3 border-b border-[#ffe2dd]/40">
                  <button
                    onClick={() => setShowTodayDessert(false)}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#fff0ee] active:scale-95 transition-all text-on-surface"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <h1 className="font-plus-jakarta font-black text-lg text-strawberry-jam flex items-center gap-1">今日甜品特选 <DoodleStar className="w-5 h-5 text-honey-glaze" /></h1>
                  <button
                    onClick={() => {
                      createConfetti();
                      showToast("🎉 已将今日大厨巧思甜品清单推荐给好友！");
                    }}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#fff0ee] active:scale-95 transition-all text-strawberry-jam"
                  >
                    <Share2 className="w-5 h-5 text-[#70585b]" />
                  </button>
                </header>

                <div className="px-5 pb-32 pt-4">
                  {/* Atmospheric Top Banner */}
                  <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-strawberry-jam/10 via-honey-glaze/5 to-[#fff8f6] p-6 border-2 border-dashed border-[#ffe2dd] shadow-sm mb-6 text-center">
                    <span className="inline-block px-3 py-1 bg-strawberry-jam text-white font-bold text-[10px] rounded-full mb-2 shadow-sm uppercase tracking-wide">
                      Chef's Daily Choice
                    </span>
                    <h2 className="text-xl font-black text-[#5c423f] tracking-tight">「今日甜品 · 治愈之选」</h2>
                    <p className="text-xs text-[#755d5f] leading-relaxed mt-2">
                      “生活太匆忙，唯有甜品与手作不可辜负。今日主厨为您特别推荐以下经典烘焙，带来舌尖上的美妙惊喜。”
                    </p>
                    <div className="absolute -bottom-10 -right-8 w-24 h-24 bg-honey-glaze/10 rounded-full blur-lg"></div>
                  </div>

                  {/* Feature Dessert 1: Rose Raspberry Lemon Tart */}
                  <div className="mb-6 bg-white rounded-3xl border border-[#ffe2dd] overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="h-44 relative bg-on-surface/5">
                      <img
                        className="w-full h-full object-cover"
                        src="https://images.unsplash.com/photo-1519869325930-281384150729?w=600&auto=format&fit=crop&q=80"
                        alt="Rose Lemon Tart"
                      />
                      <div className="absolute bottom-3 left-4 bg-black/50 backdrop-blur-xs px-2.5 py-1 rounded-full text-[10px] font-black text-white flex items-center gap-1">
                        <DoodleCupcake className="w-3.5 h-3.5 text-[#ff8e9e]" /> 主打精品 • 全程大师级教学
                      </div>
                    </div>
                    <div className="p-4.5 space-y-2">
                       <div className="flex justify-between items-center">
                        <h3 className="font-plus-jakarta font-black text-base text-[#5c423f]">玫瑰玫瑰法式柠檬塔</h3>
                        <span className="text-xs font-bold text-strawberry-jam flex items-center gap-0.5"><DoodleStar className="w-3.5 h-3.5 text-honey-glaze fill-honey-glaze/15" /> 4.9分</span>
                      </div>
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        酸甜可口的清新柠檬奶油，结合法式酥脆派底，表层点缀栩栩如生的玫瑰蛋白糖片，散发幽雅玫瑰花香。
                      </p>
                      <div className="pt-3 border-t border-[#ffe2dd]/45 flex justify-between items-center">
                        <span className="text-[10px] text-[#755d5f] font-semibold">🕒 制作时长 90分钟 | 中等难度</span>
                        <button
                          onClick={() => {
                            const target = recipes[1];
                            setSelectedRecipe(target);
                            setShowTodayDessert(false);
                            showToast("已为您载入今日推荐：草莓纸杯蛋糕！");
                          }}
                          className="px-4 py-1.5 bg-[#E57373] hover:bg-strawberry-jam text-white rounded-full font-bold text-xs shadow-md active:scale-95 transition-all text-center shrink-0"
                        >
                          开始制作
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Feature Dessert 2: Warm Molten Lava Muffins */}
                  <div className="mb-6 bg-white rounded-3xl border border-[#ffe2dd] overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="h-44 relative bg-on-surface/5">
                      <img
                        className="w-full h-full object-cover"
                        src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80"
                        alt="Cheesy Lava Muffin"
                      />
                      <div className="absolute bottom-3 left-4 bg-black/50 backdrop-blur-xs px-2.5 py-1 rounded-full text-[10px] font-black text-white flex items-center gap-1">
                        <DoodleCake className="w-3.5 h-3.5 text-[#ff8e9e]" /> 爆浆轻怡 • 低脂代糖推荐
                      </div>
                    </div>
                    <div className="p-4.5 space-y-2">
                      <div className="flex justify-between items-center">
                        <h3 className="font-plus-jakarta font-black text-base text-[#5c423f]">微火海盐爆浆芝士马芬</h3>
                        <span className="text-xs font-bold text-strawberry-jam flex items-center gap-0.5"><DoodleStar className="w-3.5 h-3.5 text-honey-glaze fill-honey-glaze/15" /> 4.8分</span>
                      </div>
                      <p className="text-xs text-on-surface-variant leading-relaxed">
                        采用天然代糖与海盐，加热后内藏香滑醇厚的芝士爆浆呼之欲出，外脆内蓬松，一口倾心无负担。
                      </p>
                      <div className="pt-3 border-t border-[#ffe2dd]/45 flex justify-between items-center">
                        <span className="text-[10px] text-[#755d5f] font-semibold">🕒 制作时长 40分钟 | 基础级</span>
                        <button
                          onClick={() => {
                            const target = recipes[0];
                            setSelectedRecipe(target);
                            setShowTodayDessert(false);
                            showToast("已为您载入今日推荐：熔岩黑巧蛋糕！");
                          }}
                          className="px-4 py-1.5 bg-[#E57373] hover:bg-strawberry-jam text-white rounded-full font-bold text-xs shadow-md active:scale-95 transition-all text-center shrink-0"
                        >
                          立即体验
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Culinary Tip card */}
                  <div className="bg-baking-primary-container p-4 rounded-2xl border border-baking-outline-variant/20">
                    <div className="flex gap-2 text-xs">
                      <span className="text-base text-strawberry-jam">💭</span>
                      <div className="text-[#5c423f]">
                        <h4 className="font-bold mb-1">主厨今日悄悄话</h4>
                        <p className="leading-relaxed opacity-90">烘焙时蛋白打发的完美状态是硬性发酵（提起打蛋器呈直立的小尖角），这是保证法式马卡龙和纸杯蛋糕完美起伏的关键细节哦！加油！</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCREEN: FLOUR SECRETS DETAIL */}
            {showFlourDetail && (
              <motion.div
                key="flour-detail"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 180 }}
                className="absolute inset-x-0 top-0 bottom-0 z-50 bg-pastry-dots flex flex-col overflow-y-auto no-scrollbar"
              >
                {/* Flour Header */}
                <header className="sticky top-0 bg-[#fff9f6]/95 backdrop-blur-md z-40 flex items-center justify-between px-5 py-3 border-b-2 border-[#ffd9d4]">
                  <button
                    onClick={() => setShowFlourDetail(false)}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#fff0ee] active:scale-90 transition-all text-on-surface"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <h1 className="font-plus-jakarta font-bold text-lg text-[#70585b] italic">烘焙日记 • 智库</h1>
                  <button
                    onClick={() => toggleBookmarkRecipe("flour-secrets")}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#fff0ee] active:scale-90 transition-all text-strawberry-jam"
                  >
                    <Share2 className="w-5 h-5 text-on-surface" />
                  </button>
                </header>

                <div className="px-5 pb-24">
                  {/* Hero banner */}
                  <div className="mt-4 relative overflow-hidden rounded-3xl bg-baking-primary-container p-6 border border-baking-outline-variant/30 shadow-sm">
                    <div className="relative z-10 text-center flex flex-col items-center">
                      <span className="inline-block px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed font-quicksand font-bold text-xs rounded-full mb-3">
                        烘焙百科 • 基础篇
                      </span>
                      <h2 className="font-plus-jakarta text-3xl font-extrabold text-[#2b1613] leading-tight mb-3">
                        面粉的奥秘
                      </h2>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        面粉是烘焙的灵魂。了解不同蛋白质含量背后的科学，是迈向完美烘焙的第一步。
                      </p>
                    </div>
                    {/* Background blob decorations */}
                    <div className="absolute -top-12 -right-12 w-32 h-32 bg-strawberry-jam/10 organic-shape-1 animate-pulse"></div>
                    <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-honey-glaze/10 organic-shape-2"></div>
                  </div>

                  {/* Intro Bento section */}
                  <div className="mt-6 bg-white rounded-2xl border border-[#cac6bc]/30 p-6 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="material-symbols-outlined text-3xl text-strawberry-jam">bakery_dining</span>
                      <h3 className="font-plus-jakarta font-bold text-lg text-on-surface">什么是面粉筋度？</h3>
                    </div>
                    
                    <div className="space-y-3 text-sm text-on-surface-variant leading-relaxed">
                      <p>面粉的“筋度”本质上是由其所含的<b>谷物蛋白质比例</b>决定的。当面粉加水润湿并经过揉捏捶打，面团内的麦谷蛋白和麦胶蛋白就会彼此交织，构筑出富有弹力和延伸性的蜂窝网状构造，即我们俗称的“面筋”。</p>
                      <p>各种甜品面食对这种蛋白骨架的需求大不相同：有的向往骨架坚实、极富咬劲（如欧包吐司）；有的则崇尚入口松化、软糯无骨（如重油蛋糕、泡芙）。</p>
                    </div>

                    <div className="mt-6 grid grid-cols-3 gap-3">
                      <div className="text-center p-3.5 bg-[#fff0ee] rounded-xl border border-[#ffe2dd]/40">
                        <span className="block text-xl font-bold font-plus-jakarta text-strawberry-jam">12.5%+</span>
                        <span className="text-xs text-on-surface font-semibold">高筋</span>
                      </div>
                      <div className="text-center p-3.5 bg-[#fffdf4] rounded-xl border border-[#fef9e7]/40">
                        <span className="block text-xl font-bold font-plus-jakarta text-honey-glaze">9.5-11.5%</span>
                        <span className="text-xs text-on-surface font-semibold">中筋</span>
                      </div>
                      <div className="text-center p-3.5 bg-[#f1fcf2] rounded-xl border border-[#e8f5e9]/40">
                        <span className="block text-xl font-bold font-plus-jakarta text-matcha-green">7.0-9.0%</span>
                        <span className="text-xs text-on-surface font-semibold">低筋</span>
                      </div>
                    </div>
                  </div>

                  {/* Horizontal index for selecting details */}
                  <div className="mt-8 flex items-center justify-between border-b border-[#cac6bc]/30 pb-2">
                    <h3 className="font-bold text-base text-on-surface">面粉三巨头大解密</h3>
                    <span className="text-xs text-on-surface-variant font-medium">(点击下方小牌查看详情介绍)</span>
                  </div>

                  <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar py-1">
                    {initialFlourTips.map((tip, idx) => (
                      <button
                        key={tip.id}
                        onClick={() => setSelectedFlourIndex(idx)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold shrink-0 transition-all border ${
                          selectedFlourIndex === idx
                            ? "bg-[#615f51] text-white border-transparent shadow-md scale-102"
                            : "bg-[#white] text-on-surface-variant border-[#cac6bc]/30 hover:bg-[#fff0ee]"
                        }`}
                      >
                        {tip.name}
                      </button>
                    ))}
                  </div>

                  {/* Active Selected Flour Tip Detail */}
                  <motion.div
                    key={selectedFlourIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 bg-white p-5 rounded-2xl border border-[#cac6bc]/30 shadow-sm"
                  >
                    <div className="h-40 rounded-xl overflow-hidden mb-4 relative">
                      <img
                        className="w-full h-full object-cover"
                        src={initialFlourTips[selectedFlourIndex].image}
                        alt="flour-preview"
                      />
                      <div className="absolute top-3 left-3 bg-[#422a26]/80 backdrop-blur-sm px-3 py-1 rounded-full text-white text-[10px] font-bold">
                        {initialFlourTips[selectedFlourIndex].badge} • 推荐度 ⭐️⭐️⭐️⭐️⭐️
                      </div>
                    </div>

                    <h4 className="text-lg font-bold text-on-surface mb-1">
                      {initialFlourTips[selectedFlourIndex].title}
                    </h4>
                    <p className="text-xs text-strawberry-jam font-semibold mb-3">
                      蛋白比: {selectedFlourIndex === 0 ? "12.5%+" : selectedFlourIndex === 1 ? "9.5% - 11.5%" : "7.0% - 9.0%"}
                    </p>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {initialFlourTips[selectedFlourIndex].description}
                    </p>

                    <div className="mt-5">
                      <span className="text-xs font-bold text-on-surface block mb-2">经典点心搭档:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {initialFlourTips[selectedFlourIndex].tags.map(t => (
                          <span
                            key={t}
                            className="bg-[#ffe9e5] text-[#755d5f] text-xs px-3 py-1 rounded-full font-medium"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  {/* Side Card: Quick Tips */}
                  <div className="mt-6 bg-[#fbdbde]/40 border border-[#fbdbde]/60 rounded-2xl p-5 relative overflow-hidden">
                    <h4 className="font-quicksand font-bold text-xs uppercase text-[#755d5f] tracking-wider mb-3">
                      💡 烘焙日常小贴士
                    </h4>
                    <ul className="space-y-3 text-xs text-on-surface-variant leading-relaxed">
                      <li className="flex gap-2">
                        <span className="text-strawberry-jam">✦</span>
                        <span><b>面粉替代法:</b> 手头没有中筋粉？可以将高筋面粉与低筋面粉按 <b>1:1 比例</b> 充分混合。</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-strawberry-jam">✦</span>
                        <span><b>水分预留法:</b> 季节湿度变幻时，面粉的物理吸水率会有细微起伏，调面团时建议预留 10% 液体量增补。</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-strawberry-jam">✦</span>
                        <span><b>防潮秘诀:</b> 面粉极易吸收异味和水分，务必利用拉链扣或自封盒在阴凉处避光干燥存储。</span>
                      </li>
                    </ul>
                  </div>

                  {/* Call to action */}
                  <div className="mt-8 text-center bg-baking-primary-container p-6 rounded-2xl border border-baking-outline-variant/20">
                    <h3 className="font-bold text-sm text-[#2b1613] mb-2">准备好亲身实践面粉的奥秘了吗？</h3>
                    <p className="text-xs text-on-surface-variant mb-4">掌握面粉原理，你便掌握了烘焙成功率的半壁江山。</p>
                    <button
                      onClick={() => {
                        setShowFlourDetail(false);
                        setActiveTab("category");
                        showToast("已切换到分类，挑一款可口的制作吧！");
                      }}
                      className="inline-flex items-center gap-2 bg-strawberry-jam text-white px-6 py-2.5 rounded-full text-xs font-bold shadow-lg hover:scale-105 active:scale-95 transition-all"
                    >
                      <span>去瞧瞧相关食谱</span>
                      <BookOpen className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>

                {/* Fixed action button inside page */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50">
                  <button
                    onClick={() => {
                      showToast("面粉的奥秘已永久加入您的日记笔记");
                    }}
                    className="bg-[#2b1613] hover:bg-strawberry-jam text-white flex items-center gap-2.5 px-6 py-3 rounded-full shadow-xl transition-colors shrink-0 whitespace-nowrap active:scale-95 duration-200"
                  >
                    <Bookmark className="w-4 h-4 fill-white text-white" />
                    <span className="text-xs font-semibold tracking-tight">收藏到我的笔记</span>
                  </button>
                </div>
              </motion.div>
            )}

            {/* SCREEN: ACHIEVEMENTS LIST VIEW */}
            {showAchievements && (
              <motion.div
                key="achievements-page"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 23, stiffness: 150 }}
                className="absolute inset-x-0 top-0 bottom-0 z-50 bg-pastry-dots flex flex-col overflow-y-auto no-scrollbar"
              >
                {/* Confetti celebration render */}
                <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
                  {confettiList.map(p => (
                    <div
                      key={p.id}
                      className="absolute rounded-sm"
                      style={{
                        left: p.left,
                        top: "-20px",
                        width: "8px",
                        height: "8px",
                        backgroundColor: p.color,
                        opacity: 0.8,
                        animation: `fall ${p.duration} linear infinite`,
                        animationDelay: p.delay,
                        transform: `rotate(${Math.random() * 360}deg)`
                      }}
                    />
                  ))}
                  <style>{`
                    @keyframes fall {
                      to { transform: translateY(100vh) rotate(360deg); }
                    }
                  `}</style>
                </div>

                <header className="sticky top-0 bg-[#fff9f6]/95 backdrop-blur-md z-40 flex items-center justify-between px-5 py-3 border-b-2 border-[#ffd9d4]">
                  <button
                    onClick={() => setShowAchievements(false)}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#fff0ee] active:scale-90 transition-all text-on-surface"
                  >
                    <ArrowLeft className="w-5 h-5 text-[#8d6e63]" />
                  </button>
                  <h1 className="font-plus-jakarta font-black text-lg text-strawberry-jam flex items-center gap-1.5">
                    烘焙荣誉成就榜 <DoodleTrophy className="w-5 h-5 text-strawberry-jam" /><DoodleStar className="w-4 h-4 text-honey-glaze" />
                  </h1>
                  <div className="w-10"></div>
                </header>

                <div className="px-5 pb-24">
                  {/* Hero badge container */}
                  <div className="mt-4 bg-baking-primary-container border border-baking-outline-variant/30 rounded-3xl p-6 text-center flex flex-col items-center shadow-lg relative overflow-hidden">
                    <div className="w-20 h-20 bg-honey-glaze rounded-full flex items-center justify-center shadow-md relative z-10 mb-3 animate-bounce">
                      <Award className="w-10 h-10 text-on-surface" />
                      <div className="absolute -top-1.5 -right-1.5 bg-strawberry-jam text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Lv.12
                      </div>
                    </div>
                    <h2 className="text-xl font-bold text-[#2b1613]">面粉魔术师</h2>
                    <p className="text-xs text-on-surface-variant max-w-xs mt-1.5 leading-relaxed">
                      你在甜品发酵的世界里，掌握了独特的面粉筋度魔法，正朝着顶级糕点师挺进！
                    </p>

                    {/* Progress slider */}
                    <div className="w-full mt-5">
                      <div className="flex justify-between items-center text-xs text-[#2b1613] font-semibold mb-1">
                        <span>总进度达标率</span>
                        <span>85%</span>
                      </div>
                      <div className="w-full h-3 bg-[#white] rounded-full overflow-hidden border border-[#ffe2dd]">
                        <div className="h-full bg-strawberry-jam rounded-full transition-all duration-1000 w-[85%]"></div>
                      </div>
                    </div>
                  </div>

                  {/* Badges Grid */}
                  <div className="mt-6 flex justify-between items-center">
                    <h3 className="font-bold text-base text-on-surface">已解锁荣誉勋章 (4)</h3>
                    <span className="text-xs text-on-surface-variant">查看全部 (18)</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-3">
                    {achievements
                      .filter(a => a.unlocked)
                      .map(ach => (
                        <div
                          key={ach.id}
                          onClick={() => {
                            playBakingSound("achievement");
                            showToast(`🏅 [已解锁勋章] 「${ach.name}」：${ach.description}！太棒了，继续保持！🎂✨`);
                          }}
                          className="bg-white p-4 rounded-xl border border-[#cac6bc]/30 shadow-sm text-center flex flex-col items-center hover:shadow-md transition-all cursor-pointer hover:scale-[1.04] active:scale-95 select-none duration-250 hover:border-strawberry-jam/30 group"
                        >
                          <div className={`w-12 h-12 rounded-full ${ach.iconBgColor} flex items-center justify-center mb-2 group-hover:scale-110 transition-transform duration-300`}>
                            {ach.iconName === "cake" && <Sparkles className="w-6 h-6 text-strawberry-jam" />}
                            {ach.iconName === "cookie" && <Sparkles className="w-6 h-6 text-honey-glaze" />}
                            {ach.iconName === "eco" && <Leaf className="w-6 h-6 text-matcha-green" />}
                            {ach.iconName === "timer" && <Timer className="w-6 h-6 text-baking-primary" />}
                          </div>
                          <span className="text-sm font-bold text-on-surface block group-hover:text-strawberry-jam transition-colors">{ach.name}</span>
                          <span className="text-[10px] text-on-surface-variant mt-1 leading-snug">{ach.description}</span>
                        </div>
                      ))}
                  </div>

                  {/* Current ongoing challenges */}
                  <div className="mt-8">
                    <h3 className="font-bold text-base text-[#70585b] mb-3">挑战正当时</h3>
                    <div className="space-y-3">
                      {achievements
                        .filter(a => !a.unlocked)
                        .map(ach => (
                          <div
                            key={ach.id}
                            onClick={() => {
                              playBakingSound("sweet");
                              showToast(`🎯 [温情鼓励] 挑战「${ach.name}」正在进行中！目前进度为 ${Math.round((ach.currentProgress / ach.totalProgress) * 100)}%，完成后可享 ${ach.xpReward}！加油 🥐🌱`);
                            }}
                            className="bg-white p-4 rounded-2xl border border-[#cac6bc]/30 shadow-sm flex items-start gap-4 cursor-pointer hover:shadow-md hover:border-[#ffe2dd] transition-all hover:scale-[1.01] active:translate-y-0.5 select-none"
                          >
                            <div className="w-10 h-10 rounded-full bg-baking-primary-container flex items-center justify-center shrink-0">
                              <Award className="w-5 h-5 text-honey-glaze animate-spin" />
                            </div>
                            <div className="flex-1">
                              <div className="flex justify-between items-start mb-1">
                                <div>
                                  <h4 className="text-sm font-bold text-on-surface">{ach.name}</h4>
                                  <p className="text-[10px] text-on-surface-variant">{ach.description}</p>
                                </div>
                                <span className="bg-baking-secondary-container text-on-secondary-container px-2 py-0.5 rounded text-[10px] font-bold">
                                  {ach.xpReward}
                                </span>
                              </div>
                              <div className="mt-3">
                                <div className="flex justify-between text-[10px] font-bold text-[#755d5f] mb-1">
                                  <span>进度 ({ach.currentProgress}/{ach.totalProgress})</span>
                                  <span>{Math.round((ach.currentProgress / ach.totalProgress) * 100)}%</span>
                                </div>
                                <div className="w-full h-1.5 bg-[#fff0ee] rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-strawberry-jam"
                                    style={{ width: `${(ach.currentProgress / ach.totalProgress) * 100}%` }}
                                  ></div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* Tips Box */}
                  <div className="mt-6 bg-[#ffe9e5] p-4 rounded-xl text-xs text-[#755d5f] italic flex gap-2">
                    <span>💡</span>
                    <p><b>彩蛋贴士:</b> 在下一个制作中如果发布含有“抹茶”的甜品，能够有几率解锁森林隐秘系勋章哦！快去试试吧！</p>
                  </div>
                </div>

                {/* Footer anchor action on Achievement Page */}
                <div className="absolute bottom-6 left-0 right-0 px-6 z-40">
                  <button
                    onClick={() => {
                      createConfetti();
                      showToast("已成功为您生成勋章海螺，向圈子展示您的光辉吧！");
                    }}
                    className="w-full bg-[#E57373] hover:bg-strawberry-jam text-white flex items-center justify-center gap-2 py-3.5 rounded-full shadow-lg active:scale-95 duration-200 text-xs font-bold"
                  >
                    <Sparkles className="w-4 h-4 text-white" />
                    <span>分享我的大奖章与荣耀</span>
                  </button>
                </div>
              </motion.div>
            )}

            {/* SCREEN: MY FAVORITES OVERLAY */}
            {showFavorites && (
              <motion.div
                key="favorites-page"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 24, stiffness: 140 }}
                className="absolute inset-x-0 top-0 bottom-0 z-50 bg-pastry-dots flex flex-col overflow-y-auto no-scrollbar"
              >
                <header className="sticky top-0 bg-[#fff9f6]/95 backdrop-blur-md z-40 flex items-center justify-between px-5 py-3 border-b-2 border-[#ffd9d4]">
                  <button
                    onClick={() => setShowFavorites(false)}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#fff0ee] active:scale-90 transition-all text-on-surface"
                  >
                    <ArrowLeft className="w-5 h-5 text-[#8d6e63]" />
                  </button>
                  <h1 className="font-plus-jakarta font-black text-base text-strawberry-jam flex items-center gap-1">
                    我的甜点收藏集 <DoodleCake className="w-5 h-5 text-strawberry-jam" /><DoodleHeart className="w-4 h-4 text-[#ff8e9e]" />
                  </h1>
                  <div className="w-10"></div>
                </header>

                <div className="px-4 pb-24 pt-4 flex-1 flex flex-col">
                  {recipes.filter(r => bookmarks.includes(r.id)).length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center py-12 text-center my-auto">
                      <span className="text-4xl mb-3 animate-bounce">🥐</span>
                      <p className="text-xs font-black text-[#70585b]">您的收藏集空空如也</p>
                      <p className="text-[10px] text-on-surface-variant max-w-[240px] mt-1 leading-normal">
                        快去精选学堂或社区，搜寻你心仪的香甜甜点并点击收藏吧！
                      </p>
                      <button
                        onClick={() => {
                          setShowFavorites(false);
                          setActiveTab("category");
                        }}
                        className="mt-4 px-5 py-2 bg-strawberry-jam hover:bg-strawberry-jam/95 text-white font-bold text-xs rounded-full shadow-md active:scale-95 transition-all"
                      >
                        去开启烘焙探险
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex justify-between items-center px-1">
                        <span className="text-[10px] font-bold text-on-surface-variant">
                          共收藏 {recipes.filter(r => bookmarks.includes(r.id)).length} 款烘焙食谱
                        </span>
                        <span className="text-[8px] bg-strawberry-jam text-white font-black px-2 py-0.5 rounded-full">
                          最新收藏时间排序
                        </span>
                      </div>

                      {recipes
                        .filter(r => bookmarks.includes(r.id))
                        .map((r, idx) => (
                          <div
                            key={r.id + "-fav-" + idx}
                            className="w-full bg-white rounded-2xl border border-[#ffe2dd]/75 p-3 flex gap-3 shadow-3xs relative hover:shadow-2xs transition-shadow"
                          >
                            {/* Image Link Clickable */}
                            <div
                              onClick={() => {
                                setSelectedRecipe(r);
                                showToast(`开启「${r.title}」制作指导`);
                              }}
                              className="w-[70px] h-[70px] rounded-xl overflow-hidden shrink-0 bg-on-surface/5 relative cursor-pointer"
                            >
                              <img className="w-full h-full object-cover" src={r.image} alt={r.title} />
                              <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[7px] font-black px-1.5 py-0.5 rounded leading-none scale-90 origin-bottom-left">
                                {r.category}
                              </span>
                            </div>

                            {/* Info Text */}
                            <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                              <div
                                onClick={() => {
                                  setSelectedRecipe(r);
                                  showToast(`开启「${r.title}」制作指导`);
                                }}
                                className="cursor-pointer"
                              >
                                <h4 className="font-plus-jakarta font-black text-[11px] text-[#5c423f] truncate">
                                  {r.title}
                                </h4>
                                <p className="text-[9px] text-[#7a776e] line-clamp-1 mt-0.5 leading-normal">
                                  {r.intro || "烘焙秘籍，手把手倾心相授。"}
                                </p>
                              </div>

                              {/* Attributes and removal */}
                              <div className="flex items-center justify-between mt-1">
                                <div className="flex gap-1.5">
                                  <span className="bg-[#fff5ee] text-[#8d6e63] px-1 py-0.5 rounded text-[7.5px] font-bold leading-none">
                                    ⏱️ {r.time}
                                  </span>
                                  <span className="bg-baking-tertiary-container text-[#524433] px-1 py-0.5 rounded text-[7.5px] font-bold leading-none">
                                    ⭐ {r.rating || "4.8"}
                                  </span>
                                </div>

                                <button
                                  onClick={() => toggleBookmarkRecipe(r.id)}
                                  className="text-[8px] font-black border border-strawberry-jam/25 text-strawberry-jam bg-[#fff5ee] hover:bg-strawberry-jam/10 px-2 py-0.5 rounded-full flex items-center gap-0.5 active:scale-95 transition-all"
                                >
                                  <Trash2 className="w-2.5 h-2.5" />
                                  <span>移出</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* SCREEN: MY BAKING HISTORY OVERLAY */}
            {showHistory && (
              <motion.div
                key="history-page"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 24, stiffness: 140 }}
                className="absolute inset-x-0 top-0 bottom-0 z-50 bg-pastry-dots flex flex-col overflow-y-auto no-scrollbar"
              >
                <header className="sticky top-0 bg-[#fff9f6]/95 backdrop-blur-md z-40 flex items-center justify-between px-5 py-3 border-b-2 border-[#ffd9d4]">
                  <button
                    onClick={() => setShowHistory(false)}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#fff0ee] active:scale-90 transition-all text-on-surface"
                  >
                    <ArrowLeft className="w-5 h-5 text-[#8d6e63]" />
                  </button>
                  <h1 className="font-plus-jakarta font-black text-base text-strawberry-jam flex items-center gap-1">
                    烘焙手作温存图集 <DoodlePhoto className="w-5 h-5 text-strawberry-jam" /><DoodleCupcake className="w-4 h-4 text-strawberry-jam" />
                  </h1>
                  <div className="w-10"></div>
                </header>

                <div className="px-4 pb-24 pt-4">
                  {/* Summary bento box */}
                  <div className="bg-[#fffdfd] rounded-2.5xl p-3.5 border border-[#ffe2dd] shadow-3xs mb-4">
                    <h3 className="font-plus-jakarta font-black text-[11px] text-[#5c423f] flex items-center gap-1.5 mb-2.5">
                      <History className="w-3.5 h-3.5 text-honey-glaze" />
                      <span>我的烘焙生涯手作成绩单</span>
                    </h3>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="bg-[#fff9f6] p-2 rounded-xl border border-[#ffe2dd]/40">
                        <span className="block text-xs font-black text-strawberry-jam font-mono">{bakingHistory.length} 次</span>
                        <span className="text-[8px] text-on-surface-variant font-bold">总手作家珍</span>
                      </div>
                      <div className="bg-[#fff9f6] p-2 rounded-xl border border-[#ffe2dd]/40">
                        <span className="block text-xs font-black text-[#5c423f] font-mono">
                          {bakingHistory.filter((x: any) => x.tag.includes("杰") || x.tag.includes("美")).length} 次
                        </span>
                        <span className="text-[8px] text-on-surface-variant font-bold">高光完美率</span>
                      </div>
                      <div className="bg-[#fff9f6] p-2 rounded-xl border border-[#ffe2dd]/40">
                        <span className="block text-xs font-black text-[#8d6e63] font-mono">
                          {bakingHistory.filter((x: any) => x.tag.includes("翻")).length} 次
                        </span>
                        <span className="text-[8px] text-on-surface-variant font-bold">翻车历练</span>
                      </div>
                    </div>
                  </div>

                  {/* Add New History form */}
                  <details className="mb-4 bg-white rounded-2xl border border-[#ffe2dd]/80 overflow-hidden shadow-3xs group">
                    <summary className="p-3 bg-[#ffeef2]/60 text-[10.5px] font-black text-[#755d5f] cursor-pointer flex justify-between items-center group-open:bg-[#ffeef2]/80 transition-colors">
                      <span className="flex items-center gap-1.5 animate-pulse">
                        <Plus className="w-3.5 h-3.5 text-strawberry-jam" />
                        <span className="flex items-center gap-1">在此记录一次新的亲手烘焙 <DoodleCupcake className="w-3.5 h-3.5 text-strawberry-jam" /></span>
                      </span>
                      <span className="text-[8.5px] font-bold text-strawberry-jam/75">点击展开</span>
                    </summary>

                    <div className="p-3.5 space-y-3.5 border-t border-[#ffe2dd]/40 bg-white">
                      <div>
                        <label className="block text-[9.5px] font-bold text-[#5c423f] mb-1">精选甜品</label>
                        <select
                          id="new-history-recipe"
                          className="w-full p-2 bg-[#fffcfc] border border-[#ffe2dd] rounded-lg text-xs"
                        >
                          {recipes.map(r => (
                            <option key={r.id} value={r.title}>{r.title}</option>
                          ))}
                          <option value="提拉米苏狂想曲">梦幻雪域提拉米苏</option>
                          <option value="微醺爆浆舒芙蕾">自制微醺焦糖舒芙蕾</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[9.5px] font-bold text-[#5c423f] mb-1">手作状态评估</label>
                          <select
                            id="new-history-tag"
                            className="w-full p-2 bg-[#fffcfc] border border-[#ffe2dd] rounded-lg text-xs"
                          >
                            <option value="顶级杰作">顶级杰作</option>
                            <option value="完美出炉">完美出炉</option>
                            <option value="微微翻车">微调重试</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[9.5px] font-bold text-[#5c423f] mb-1">主打打分</label>
                          <select
                            id="new-history-stars"
                            className="w-full p-2 bg-[#fffcfc] border border-[#ffe2dd] rounded-lg text-xs"
                          >
                            <option value="5">✦✦✦✦✦ 5星满分</option>
                            <option value="4">✦✦✦✦ 4星给力</option>
                            <option value="3">✦✦✦ 3星不错</option>
                            <option value="2">✦✦ 2星加油</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[9.5px] font-bold text-[#5c423f] mb-1">烘焙手作日期</label>
                          <input
                            type="date"
                            id="new-history-date"
                            defaultValue="2026-06-12"
                            className="w-full p-2 bg-[#fffcfc] border border-[#ffe2dd] rounded-lg text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[9.5px] font-bold text-[#5c423f] mb-1">主厨用时</label>
                          <input
                            type="text"
                            id="new-history-time"
                            defaultValue="45分钟"
                            className="w-full p-2 bg-[#fffcfc] border border-[#ffe2dd] rounded-lg text-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[9.5px] font-bold text-[#5c423f] mb-1">手作心路体验与配方日记笔记</label>
                        <textarea
                          id="new-history-comment"
                          rows={2}
                          placeholder="例如：打发蛋白极其蓬松，烘焙过程令人感到温暖和幸福！"
                          className="w-full p-2 bg-[#fffcfc] border border-[#ffe2dd] rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-strawberry-jam"
                        />
                      </div>

                      <button
                        onClick={() => {
                          const rName = (document.getElementById("new-history-recipe") as HTMLSelectElement)?.value || "熔岩黑巧克力蛋糕";
                          const tagVal = (document.getElementById("new-history-tag") as HTMLSelectElement)?.value || "完美出炉";
                          const starsVal = Number((document.getElementById("new-history-stars") as HTMLSelectElement)?.value) || 5;
                          const dVal = (document.getElementById("new-history-date") as HTMLInputElement)?.value || "2026-06-12";
                          const tVal = (document.getElementById("new-history-time") as HTMLInputElement)?.value || "45分钟";
                          const commentVal = (document.getElementById("new-history-comment") as HTMLTextAreaElement)?.value || "亲手轻烘，温暖烘焙！香甜扑鼻！";

                          const newRec = {
                            id: "h-dyn-" + Date.now(),
                            recipeTitle: rName,
                            date: dVal,
                            rating: starsVal,
                            comment: commentVal,
                            image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=350&auto=format&fit=crop&q=80",
                            tag: tagVal,
                            difficulty: "中等",
                            time: tVal
                          };

                          setBakingHistory([newRec, ...bakingHistory]);
                          showToast(`烘焙日记「${rName}」记录成功！`);
                          
                          // Clear comment
                          const commentElem = document.getElementById("new-history-comment") as HTMLTextAreaElement;
                          if (commentElem) commentElem.value = "";
                        }}
                        className="w-full py-2 bg-strawberry-jam hover:bg-strawberry-jam/95 text-white font-black text-xs rounded-xl shadow-xs active:scale-95 transition-all text-center flex items-center justify-center gap-1.5"
                      >
                        <DoodlePhoto className="w-4 h-4 text-white" />
                        <span>写进主厨手作时光集面</span>
                      </button>
                    </div>
                  </details>

                  <div className="flex justify-between items-center px-1 mb-2.5">
                    <h3 className="font-plus-jakarta font-black text-xs text-[#2b1613]">烘焙回忆图卷 · 时间轴</h3>
                    <span className="text-[9px] text-[#7a776e]">手作温存共 {bakingHistory.length} 篇</span>
                  </div>

                  {/* Vertical Timeline List */}
                  <div className="relative border-l-2 border-[#ffe2dd]/80 pl-4 ml-2.5 space-y-5">
                    {bakingHistory.map((h: any, idx: number) => (
                      <div key={h.id + "-hist-" + idx} className="relative">
                        {/* Dot indicator */}
                        <div className={`absolute -left-[23.5px] top-1.5 w-3 h-3 rounded-full border-2 border-white shadow-3xs ${
                          h.tag.includes("翻") ? "bg-orange-400" : h.tag.includes("王") || h.tag.includes("杰") ? "bg-[#e57373]" : "bg-honey-glaze"
                        }`}></div>

                        <div className="bg-white rounded-2xl border border-[#ffe2dd]/70 overflow-hidden shadow-3xs p-2.5">
                          {/* Image & Stats */}
                          <div className="relative h-28 bg-[#fffaf8] rounded-xl overflow-hidden mb-2">
                            <img className="w-full h-full object-cover" src={h.image} alt={h.recipeTitle} />
                            <span className={`absolute top-2 left-2 text-[8px] font-black px-1.5 py-0.5 rounded text-white ${
                              h.tag.includes("翻") ? "bg-orange-500" : h.tag.includes("杰") ? "bg-[#e57373]" : "bg-[#d4af37]"
                            }`}>
                              {h.tag}
                            </span>
                            <span className="absolute bottom-2 right-2 bg-black/60 text-white text-[8px] px-1.5 py-0.5 rounded font-black">
                              📅 {h.date} | ⏱️ {h.time}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <h4 className="font-plus-jakarta font-black text-[11px] text-[#5c423f] truncate mr-1">
                              {h.recipeTitle}
                            </h4>
                            <div className="flex gap-[0.5px] shrink-0">
                              {Array.from({ length: 5 }).map((_, st) => (
                                <Star
                                  key={st}
                                  className={`w-2.5 h-2.5 ${
                                    st < h.rating ? "text-honey-glaze fill-honey-glaze" : "text-gray-200"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>

                          <p className="text-[9.5px] text-[#7a776e] font-medium leading-relaxed italic bg-[#fffaf8] mt-1.5 p-2 rounded-xl border border-[#ffe2dd]/30">
                            “{h.comment}”
                          </p>

                          <div className="mt-2 pt-1.5 border-t border-[#ffe2dd]/30 flex items-center justify-between text-[8px] text-[#7a776e]">
                            <span>烘焙时光积攒 +45 经验点</span>
                            <button
                              onClick={() => {
                                if (confirm(`确认要删除此篇关于「${h.recipeTitle}」的烘焙历史吗？`)) {
                                  setBakingHistory(bakingHistory.filter((x: any) => x.id !== h.id));
                                  showToast("已删除此篇手作回忆 🍃");
                                }
                              }}
                              className="text-[8px] font-black text-rose-500 hover:bg-rose-50 px-2 py-0.5 rounded transition-all"
                            >
                              抹去记录
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCREEN: MY FOOTPRINTS OVERLAY */}
            {showFootprint && (
              <motion.div
                key="footprints-page"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 24, stiffness: 140 }}
                className="absolute inset-x-0 top-0 bottom-0 z-50 bg-pastry-dots flex flex-col overflow-y-auto no-scrollbar"
              >
                <header className="sticky top-0 bg-[#fff9f6]/95 backdrop-blur-md z-40 flex items-center justify-between px-5 py-3 border-b-2 border-[#ffd9d4]">
                  <button
                    onClick={() => setShowFootprint(false)}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#fff0ee] active:scale-90 transition-all text-on-surface"
                  >
                    <ArrowLeft className="w-5 h-5 text-[#8d6e63]" />
                  </button>
                  <h1 className="font-plus-jakarta font-black text-lg text-strawberry-jam flex items-center gap-1">
                    烘焙打卡 · 寻味足迹 <DoodleMap className="w-5 h-5 text-strawberry-jam" /><DoodleCookie className="w-4 h-4 text-[#e57373]" />
                  </h1>
                  <div className="w-10"></div>
                </header>

                <div className="px-4 pb-24 pt-4">
                  <div className="bg-[#fffdfd] rounded-2.5xl p-4 border border-[#ffe2dd] shadow-3xs mb-4 text-center">
                    <span className="material-symbols-outlined text-honey-glaze text-2xl font-black mb-1">explore</span>
                    <h2 className="text-xs font-black text-[#5c423f] mb-1">大主厨的烘焙足迹地图</h2>
                    <p className="text-[9px] text-[#7a776e] max-w-[260px] mx-auto leading-relaxed mb-3">
                      面粉与发酵不仅是美味的诞生，更是一场打卡五湖四海地标的秘密旅行，看你解锁了哪些面包坊！
                    </p>

                    <div className="grid grid-cols-3 gap-2 border-t border-[#ffe2dd]/40 pt-2.5 mt-2">
                      <div>
                        <span className="block text-xs font-black text-strawberry-jam font-mono">{footprints.length} 个地标</span>
                        <span className="text-[8px] text-[#7a776e] font-bold">寻蜜广度</span>
                      </div>
                      <div>
                        <span className="block text-xs font-black text-[#5c423f] font-mono">14 次</span>
                        <span className="text-[8px] text-[#7a776e] font-bold">手作总计</span>
                      </div>
                      <div>
                        <span className="block text-xs font-black text-[#1976d2] font-mono">80%</span>
                        <span className="text-[8px] text-[#7a776e] font-bold">城市版图率</span>
                      </div>
                    </div>
                  </div>

                  {/* Whimsical visual route */}
                  <div className="bg-white rounded-2.5xl border border-[#ffe2dd]/80 p-4 shadow-3xs mb-4">
                    <h3 className="font-plus-jakarta font-black text-[11px] text-[#2b1613] mb-4 flex items-center gap-1">
                      <span>寻味世界烘焙店打卡路径 (手作解锁)</span>
                    </h3>

                    <div className="relative pl-5 space-y-5 py-2">
                      {/* Dotted path connector line */}
                      <div className="absolute left-[12px] top-1 bottom-1 w-[2px] border-l-2 border-dashed border-[#ffe2dd]"></div>

                      {footprints.map((fp, idx) => (
                        <div
                          key={fp.id}
                          className="relative flex items-start gap-3 group"
                        >
                          {/* Anchor Node */}
                          <div className={`absolute -left-[26px] top-0.5 w-6 h-6 rounded-full border-2 border-white shadow-sm flex items-center justify-center bg-white z-10 ${
                            fp.checked ? "border-[#ffdad4]" : "border-gray-200"
                          }`}>
                            {fp.checked ? (
                              fp.icon === "croissant" ? <DoodleCookie className="w-4 h-4 text-[#ff8e9e]" /> :
                              fp.icon === "matcha" ? <DoodleCupcake className="w-4 h-4 text-[#e57373]" /> :
                              fp.icon === "strawberry" ? <DoodleCake className="w-4 h-4 text-strawberry-jam" /> :
                              fp.icon === "wheat" ? <DoodlePie className="w-4 h-4 text-amber-700/80" /> :
                              <DoodleCupcake className="w-4 h-4 text-orange-400" />
                            ) : (
                              <span className="text-[9px] text-gray-400">🔒</span>
                            )}
                          </div>

                          {/* Info Panel block */}
                          <div className={`flex-1 p-3 rounded-2xl border transition-all ${
                            fp.checked ? "bg-white border-[#ffe2dd]/80" : "bg-gray-50 border-gray-100 opacity-60"
                          }`}>
                            <div className="flex items-center justify-between">
                              <h4 className="text-xs font-black text-[#5c423f] flex items-center gap-1">
                                <span>{fp.name}</span>
                                <span className="text-[8.5px] bg-[#fff0ee] text-strawberry-jam px-1 py-[1.5px] rounded scale-90 leading-none">
                                  {fp.city}
                                </span>
                              </h4>
                              {fp.checked ? (
                                <span className="text-[8px] font-black text-strawberry-jam bg-strawberry-jam/10 px-1.5 py-0.5 rounded leading-none">
                                  打卡 {fp.completedCount} 次
                                </span>
                              ) : (
                                <span className="text-[8px] font-black text-gray-400 bg-gray-200/50 px-1.5 py-0.5 rounded leading-none">
                                  未点亮
                                </span>
                              )}
                            </div>

                            <p className="text-[9px] text-on-surface-variant leading-relaxed mt-2">
                              {fp.story}
                            </p>

                            {fp.checked && (
                              <div className="mt-2.5 pt-2 border-t border-[#ffe2dd]/30 flex items-center justify-between text-[8px] text-on-surface-variant font-bold">
                                <span className="text-honey-glaze">★ 打卡星愿已达成</span>
                                <button
                                  onClick={() => {
                                    showToast(`「${fp.name}」打卡电子手帐印章盖印成功！`);
                                  }}
                                  className="bg-strawberry-jam text-white scale-90 px-2 py-0.5 rounded hover:bg-strawberry-jam/90 duration-150"
                                >
                                  盖印打卡印章
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 bg-[#e3f2fd]/50 border border-[#bbdefb] rounded-2xl flex items-center justify-between gap-3 shadow-3xs mb-4">
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[10px] font-black text-on-surface flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-[#1976d2] animate-pulse" />
                        <span>呼唤意式提拉米苏阁？</span>
                      </h4>
                      <p className="text-[8.5px] text-on-surface-variant leading-normal mt-0.5">
                        模拟您在意大利威尼斯运河边，亲手开启马斯卡彭慕斯挑战并打卡！
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        showToast("惊喜地标：‘威尼斯提拉米苏圣阁’已加入打卡！");
                        setFootprints(prev => {
                          if (prev.some(x => x.id === "fp6")) return prev;
                          return [
                            ...prev,
                            { id: "fp6", name: "威尼斯提拉米苏圣阁", city: "威尼斯", completedCount: 1, checked: true, story: "熟练掌握浓缩咖啡、海绵指饼与微醇马斯卡彭发酵奶酪配方！", icon: "puff" }
                          ];
                        });
                      }}
                      className="px-3 py-1 bg-gradient-to-r from-[#1976d2] to-[#1565c0] text-white font-bold text-[8.5px] rounded-full active:scale-95 duration-150"
                    >
                      打卡威尼斯地标
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCREEN: MY REFRIGERATOR COZY SKEUOMORPHIC VIEW */}
            {showRefrigerator && (
              <motion.div
                key="fridge-page"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 24, stiffness: 140 }}
                className="absolute inset-x-0 top-0 bottom-0 z-50 bg-pastry-dots flex flex-col overflow-y-auto no-scrollbar"
              >
                <header className="sticky top-0 bg-[#fff9f6]/95 backdrop-blur-md z-40 flex items-center justify-between px-5 py-3 border-b-2 border-[#ffd9d4] shadow-sm">
                  <button
                    onClick={() => setShowRefrigerator(false)}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#fff0ee] active:scale-90 transition-all text-on-surface"
                  >
                    <ArrowLeft className="w-5 h-5 text-[#8d6e63]" />
                  </button>
                  <div className="flex flex-col items-center">
                    <h1 className="font-plus-jakarta font-black text-sm text-[#e57373]">食材冰箱管家 ❄️🚪</h1>
                    <span className="text-[7.5px] font-black text-[#8d6e63] leading-none">RETRO SKEUOMORPHIC FRIDGE SECTOR</span>
                  </div>
                  <button
                    onClick={() => {
                      setFridgeLightWarm(!fridgeLightWarm);
                      showToast(fridgeLightWarm ? "💡 已切换到：冷光省电模式" : "💡 复古暖黄色保鲜灯已亮起！");
                    }}
                    className="w-10 h-10 flex items-center justify-center bg-[#ffeef2] hover:bg-[#ffdad4] rounded-full active:scale-90 text-strawberry-jam transition-transform shadow-2xs border border-[#ffe2dd]"
                  >
                    <span className="material-symbols-outlined text-base">
                      {fridgeLightWarm ? "lightbulb" : "lightbulb_outline"}
                    </span>
                  </button>
                </header>

                <div className={`flex-1 px-4 pb-28 pt-4 transition-colors duration-300 bg-transparent ${
                  fridgeLightWarm ? "bg-[#fff9f6]/40" : "bg-sky-900/5"
                }`}>
                  {/* Skeuomorphic Fridge Top Door/Cover Title Banner */}
                  <div className="bg-gradient-to-r from-[#dfd4b7] to-[#d0c5a3] rounded-2xl p-3 border border-[#bfae8a] relative shadow-md mb-5 flex items-center gap-3">
                    <div className="text-3xl select-none">🧊</div>
                    <div>
                      <h3 className="font-plus-jakarta font-black text-xs text-[#523e1b]">
                        冷柜恒温仓特写
                      </h3>
                      <p className="text-[8.5px] text-amber-900/60 leading-normal">
                        双门磁吸保温，开门暖灯光线照出食材新鲜状态。极润冷鲜，烘焙必选之物！
                      </p>
                    </div>
                    {/* Simulated hand bar pull lock on right */}
                    <div
                      onClick={() => showToast("滑动密封条极其坚固，阻尼手感极佳！🚪")}
                      className="absolute right-4 w-4 h-12 bg-gradient-to-r from-[#f5ecd4] to-[#ded4bd] border-r-2 border-b-2 border-black/20 rounded shadow-md cursor-pointer hover:bg-white active:scale-95"
                    />
                  </div>

                  {/* Add Grocery Box inside fridge */}
                  <div className="mb-5 p-3.5 bg-white/70 border-2 border-dashed border-[#cfc4a6] rounded-2.5xl shadow-3xs">
                    <h4 className="font-plus-jakarta font-black text-[10.5px] text-[#4e3629] mb-2 flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-xs">system_update_alt</span>
                      <span>码入新采购的食材物料：</span>
                    </h4>

                    <div className="space-y-2 text-[#4e3629] text-[10px]">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[8px] font-black mb-0.5 text-amber-950/80">食材物资物资名称</label>
                          <input
                            type="text"
                            placeholder="例如：安佳无盐黄油"
                            value={newIngName}
                            onChange={(e) => setNewIngName(e.target.value)}
                            className="w-full p-2 bg-[#fffdfa] border border-[#cfc4a6]/80 rounded-lg text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[8px] font-black mb-0.5 text-amber-950/80">存放保鲜分层</label>
                          <select
                            value={newIngCategory}
                            onChange={(e) => setNewIngCategory(e.target.value)}
                            className="w-full p-2 bg-[#fffdfa] border border-[#cfc4a6]/80 rounded-lg text-xs"
                          >
                            <option value="冷藏">冷藏层 (Dairy奶酪黄油)</option>
                            <option value="干货">干货层 (面粉糖粉抹茶)</option>
                            <option value="果蔬">果蔬层 (草莓鲜柠冷冻)</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[8px] font-black mb-0.5 text-amber-950/80">保质期限天数</label>
                          <input
                            type="number"
                            value={newIngExpiry}
                            onChange={(e) => setNewIngExpiry(Number(e.target.value))}
                            className="w-full p-2 bg-[#fffdfa] border border-[#cfc4a6]/80 rounded-lg text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[8px] font-black mb-0.5 text-amber-950/80">规格分量包装单位</label>
                          <input
                            type="text"
                            placeholder="比如: 250ml"
                            value={newIngUnit}
                            onChange={(e) => setNewIngUnit(e.target.value)}
                            className="w-full p-2 bg-[#fffdfa] border border-[#cfc4a6]/80 rounded-lg text-xs"
                          />
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          if (!newIngName.trim()) {
                            showToast("请输入食材物资的尊名噢！");
                            return;
                          }

                          let dynamicEmoji = "📦";
                          if (newIngName.includes("霜") || newIngName.includes("奶油") || newIngName.includes("牛奶") || newIngName.includes("乳")) {
                            dynamicEmoji = "🥛";
                          } else if (newIngName.includes("黄油") || newIngName.includes("芝士") || newIngName.includes("奶酪") || newIngName.includes("起司")) {
                            dynamicEmoji = "🧈";
                          } else if (newIngName.includes("粉") || newIngName.includes("麦")) {
                            dynamicEmoji = "🌾";
                          } else if (newIngName.includes("草莓") || newIngName.includes("桑葚") || newIngName.includes("莓")) {
                            dynamicEmoji = "🍓";
                          } else if (newIngName.includes("白糖") || newIngName.includes("砂糖") || newIngName.includes("糖")) {
                            dynamicEmoji = "🍬";
                          } else if (newIngName.includes("柠檬") || newIngName.includes("柑橘")) {
                            dynamicEmoji = "🍋";
                          } else if (newIngName.includes("巧") || newIngName.includes("可可")) {
                            dynamicEmoji = "🍫";
                          } else if (newIngName.includes("蛋")) {
                            dynamicEmoji = "🥚";
                          }

                          let activePct = 100;
                          if (newIngExpiry <= 3) activePct = 25;
                          else if (newIngExpiry <= 7) activePct = 60;

                          const newObj = {
                            id: "ing-dyn-" + Date.now(),
                            name: newIngName.trim(),
                            category: newIngCategory,
                            expireDays: newIngExpiry,
                            freshnessPercent: activePct,
                            emoji: dynamicEmoji,
                            unit: newIngUnit || "150g"
                          };

                          setRefrigeratorIngredients([newObj, ...refrigeratorIngredients]);
                          showToast(`已将「${newObj.name}」放进冰箱「${newIngCategory}」层！`);
                          setNewIngName("");
                        }}
                        className="w-full py-2 bg-gradient-to-r from-[#816544] to-[#684f32] hover:from-[#60492c] text-white font-black text-xs rounded-xl shadow-xs active:scale-95 duration-150 mt-1"
                      >
                        将该烘焙食材物资码入冰箱层
                      </button>
                    </div>
                  </div>

                  {/* Glass Shelves Grid */}
                  <div className="space-y-5">
                    {[
                      { type: "冷藏", title: "🧊 第一层：冷藏奶制品格 (Cream, Milk & Butter Shelf)", d: "发酵黄油及乳酪，保持浓郁发酵乳酸最顶峰" },
                      { type: "干货", title: "🌾 第二层：谷物干货密封仓 (Flour, Baking Sugar Box)", d: "日本高筋面粉、幼砂糖及抹茶大福粉，防潮长存" },
                      { type: "果蔬", title: "🍓 第三层：水果冷藏抽屉 (Crisper Berry & Lemon Drawer)", d: "红颜草莓和香水柠檬等烘焙常用提味果物，冰爽不失水分" }
                    ].map((sec) => {
                      const listItems = refrigeratorIngredients.filter(x => x.category === sec.type);
                      return (
                        <div key={sec.type} className="bg-gradient-to-b from-white to-[#fdfbfa] rounded-2xl border border-[#c2b79a] p-3 shadow-3xs relative">
                          <div className="mb-2">
                            <span className="block text-[11px] font-black text-[#523e1b] tracking-tight">{sec.title}</span>
                            <span className="block text-[8px] text-amber-900/50 leading-relaxed font-bold">{sec.d}</span>
                          </div>

                          {listItems.length === 0 ? (
                            <div className="py-5 text-center bg-[#fdfbf6]/40 rounded-xl border border-dashed border-[#cfc4a6]/40 text-gray-400">
                              <span className="text-[9px] font-black block">这层冰箱层空空如也</span>
                              <span className="text-[7.5px] block">没有储存此类烘焙食料物资噢。</span>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              {listItems.map((ing) => {
                                const isCriticalObj = ing.expireDays <= 3;
                                const isWarningObj = ing.expireDays > 3 && ing.expireDays <= 7;

                                let activeBadge = "bg-emerald-500 text-white";
                                let activeStr = "新鲜饱满";
                                let barBg = "bg-emerald-500";
                                if (isCriticalObj) {
                                  activeBadge = "bg-rose-500 text-white animate-pulse";
                                  activeStr = "临期 / 极速烘焙";
                                  barBg = "bg-rose-500";
                                } else if (isWarningObj) {
                                  activeBadge = "bg-amber-500 text-amber-950";
                                  activeStr = "正常 / 建议烤";
                                  barBg = "bg-amber-500";
                                }

                                return (
                                  <div
                                    key={ing.id}
                                    className="bg-white rounded-xl border border-[#cfc4a6]/30 p-2 flex items-center justify-between gap-2.5 shadow-3xs"
                                  >
                                    {/* Icon */}
                                    <div className="w-8 h-8 rounded-full bg-amber-50/50 border border-amber-900/10 flex items-center justify-center text-base shrink-0 select-none">
                                      {renderIngredientIcon(ing.emoji, ing.name)}
                                    </div>

                                    {/* Mid info progress bar */}
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center justify-between">
                                        <h5 className="text-[10.5px] font-black text-[#4e3629] truncate">
                                          {ing.name} <span className="text-[8.5px] text-[#4e3629]/50 font-bold">({ing.unit})</span>
                                        </h5>
                                        <span className={`text-[7.5px] font-black px-1 rounded scale-90 ${activeBadge} leading-none`}>
                                          {activeStr}
                                        </span>
                                      </div>

                                      {/* Freshness visual sliding progress line */}
                                      <div className="flex items-center gap-2 mt-1">
                                        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden border border-gray-200/50">
                                          <div
                                            className={`h-full rounded-full ${barBg}`}
                                            style={{ width: `${ing.freshnessPercent}%` }}
                                          ></div>
                                        </div>
                                        <span className="text-[7.5px] font-mono text-[#7a6a42] font-black shrink-0 tracking-tight">
                                          余 {ing.expireDays} 天
                                        </span>
                                      </div>
                                    </div>

                                    {/* Pick use out of fridge */}
                                    <button
                                      onClick={() => {
                                        setRefrigeratorIngredients(refrigeratorIngredients.filter(x => x.id !== ing.id));
                                        showToast(`食材「${ing.name}」已被取出制作甜点！`);
                                      }}
                                      className="p-1 rounded-full text-rose-500 hover:bg-rose-50 hover:text-rose-600 active:scale-90 transition-transform shrink-0"
                                      title="取出取用食材"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          {/* Glass shelf support glass handle visual */}
                          <div className="mt-3 h-1 bg-[#bae2ee]/30 rounded-full border-t border-white"></div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
            {/* SCREEN: RECIPE DETAIL FLOW */}
            {selectedRecipe && (
              <motion.div
                key="recipe-detail"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 180 }}
                className="absolute inset-x-0 top-0 bottom-0 z-50 bg-pastry-dots flex flex-col overflow-hidden"
              >
                {/* Floating overlay top app-bar */}
                <nav className="sticky top-0 bg-[#fff9f6]/95 backdrop-blur-md z-45 flex justify-between items-center px-5 py-3 border-b-2 border-[#ffd9d4]">
                  <button
                    onClick={() => setSelectedRecipe(null)}
                    className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm text-on-surface active:scale-90 transition-transform border border-[#ffe2dd]/45"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <h1 className="font-plus-jakarta font-bold text-on-surface truncate max-w-[180px]">
                    {selectedRecipe.title}
                  </h1>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        showToast("已生成精美分享海报大图 🎇");
                      }}
                      className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm text-on-surface active:scale-90 transition-transform border border-[#ffe2dd]/45"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => toggleBookmarkRecipe(selectedRecipe.id)}
                      className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm text-[#E57373] active:scale-90 transition-transform border border-[#ffe2dd]/45"
                    >
                      <Heart className={`w-4 h-4 ${bookmarks.includes(selectedRecipe.id) ? "fill-[#E57373]" : ""}`} />
                    </button>
                  </div>
                </nav>

                {/* Scrollable Container for Steps, Ingredients and Detailed content */}
                <div className="flex-1 overflow-y-auto no-scrollbar pb-32">
                  {/* Hero image and overlay detail section */}
                  <div className="relative w-full aspect-[5/4] overflow-hidden bg-on-surface/5">
                    <img
                      className="w-full h-full object-cover"
                      src={selectedRecipe.image}
                      alt={selectedRecipe.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#fff8f6] via-transparent to-transparent"></div>
                  </div>

                  <div className="px-5">
                    <div className="bg-white/80 backdrop-blur-xs rounded-3xl p-5 border border-[#ffe2dd] mt-4 mb-6 relative">
                    {/* Title block */}
                    <div className="mt-4">
                      <div className="flex justify-between items-start mb-2">
                        <h2 className="font-plus-jakarta text-2xl font-extrabold text-on-surface tracking-tight">
                          {selectedRecipe.title}
                        </h2>
                        <div className="flex items-center gap-1 bg-[#ffe9e5] px-2.5 py-0.5 rounded-full shrink-0">
                          <Star className="w-3.5 h-3.5 text-honey-glaze fill-honey-glaze" />
                          <span className="text-xs font-bold font-quicksand text-on-primary-container">
                            {selectedRecipe.rating || "4.9"}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-on-surface-variant italic leading-relaxed mb-4">
                        "{selectedRecipe.intro}"
                      </p>

                      {/* Chips panel */}
                      <div className="flex flex-wrap gap-2">
                        <div className="flex items-center gap-1 bg-tertiary-fixed text-on-surface px-3 py-1.5 rounded-xl border border-[#cac6bc]/20 text-xs">
                          <Timer className="w-3.5 h-3.5 text-strawberry-jam" />
                          <span>{selectedRecipe.time}</span>
                        </div>
                        <div className="flex items-center gap-1 bg-tertiary-fixed text-on-surface px-3 py-1.5 rounded-xl border border-[#cac6bc]/20 text-xs">
                          <UtensilsCrossed className="w-3.5 h-3.5 text-[#8d6e63]" />
                          <span>{selectedRecipe.difficulty}</span>
                        </div>
                        <div className="flex items-center gap-1 bg-tertiary-fixed text-on-surface px-3 py-1.5 rounded-xl border border-[#cac6bc]/20 text-xs">
                          <Flame className="w-3.5 h-3.5 text-honey-glaze" />
                          <span>{selectedRecipe.calories || "180kcal/枚"}</span>
                        </div>
                      </div>
                    </div>

                    <hr className="my-6 border-[#ffe2dd]" />

                    {/* Recipe Introduction Description */}
                    <div className="bg-[#fffdfb] p-4 rounded-xl border border-[#ffe2dd]/40 mb-6">
                      <p className="text-xs text-on-surface-variant leading-relaxed text-[#5c4a45]">
                        {selectedRecipe.description}
                      </p>
                    </div>

                    {/* Ingredients detailed item checkout */}
                    <div className="mb-6">
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="font-bold text-base text-on-surface flex items-center gap-2">
                          <span>所需食材清单</span>
                          <span className="text-xs text-on-surface-variant font-normal">
                            ({selectedRecipe.category === "饼干" ? "12枚量" : "家庭享用量"})
                          </span>
                        </h3>
                        <button
                          onClick={() => {
                            showToast("已成功为您生成「一键买齐清单」，快去准备吧 🧺");
                            playBakingSound("sweet");
                          }}
                          className="text-[#E57373] hover:text-strawberry-jam font-bold text-xs flex items-center gap-1 hover:underline text-rose-500"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>一键买齐</span>
                        </button>
                      </div>

                      <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#ffe2dd]/60 divide-y divide-[#ffe2dd]/20">
                        {selectedRecipe.ingredients.map((ing, idx) => {
                          const isChecked = !!activeStepIngredients[`${selectedRecipe.id}-${idx}`];
                          return (
                            <div
                              key={idx}
                              onClick={() => {
                                handleToggleIngredient(selectedRecipe.id, idx);
                                playBakingSound("crisp");
                              }}
                              className="flex items-center gap-3 py-3.5 cursor-pointer hover:bg-[#fffcfb]/60 transition-colors select-none first:pt-0 last:pb-0"
                            >
                              <div
                                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                                  isChecked
                                    ? "border-strawberry-jam bg-strawberry-jam text-white"
                                    : "border-[#cac6bc]/70 bg-white"
                                }`}
                              >
                                {isChecked && <span className="text-[10px] font-bold">✓</span>}
                              </div>
                              <div className="flex-1 flex justify-between text-sm transition-all text-[#2b1613]">
                                <span className={isChecked ? "line-through text-on-surface-variant/50 font-normal" : "font-medium"}>
                                  {ing.name}
                                </span>
                                <span className={isChecked ? "text-on-surface-variant/40" : "font-bold text-on-surface-variant"}>
                                  {ing.amount}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Preparation steps */}
                    <h3 className="font-bold text-base text-on-surface mb-4">手作烘焙步骤</h3>
                    <div className="space-y-6">
                      {selectedRecipe.steps && selectedRecipe.steps.length > 0 ? (
                        selectedRecipe.steps.map((st, sIdx) => (
                          <div key={sIdx} className="group relative">
                            {/* Top step sequence badge */}
                            <div className="flex items-center gap-3 mb-2">
                              <div className="w-7 h-7 rounded-full bg-strawberry-jam text-white flex items-center justify-center font-bold text-xs shadow-sm">
                                {st.stepNumber || sIdx + 1}
                              </div>
                              <h4 className="text-sm font-bold text-on-surface">
                                {st.title}
                              </h4>
                            </div>

                            {/* Image card if exists */}
                            {st.image ? (
                              <div className="rounded-xl overflow-hidden mb-2.5 border border-[#ffe2dd]/40 shadow-sm aspect-[16/9]">
                                <img
                                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                                  src={st.image}
                                  alt="Step detail"
                                />
                              </div>
                            ) : null}

                            <p className="text-xs text-on-surface-variant leading-relaxed pl-1">
                              {st.content}
                            </p>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-8 text-on-surface-variant bg-white border border-dashed border-[#cac6bc]/40 rounded-xl">
                          <p className="text-xs">该高级食谱需要基础基本功支撑</p>
                          <p className="text-[10px] font-bold text-strawberry-jam mt-1">请解锁面粉魔术师称号自研极速制作 ⭐️</p>
                        </div>
                      )}
                    </div>

                    {/* Precaution Box */}
                    <div className="mt-6 bg-[#fffbf9] p-4 rounded-xl border border-baking-outline-variant/30 flex gap-3 text-xs leading-relaxed">
                      <span className="text-strawberry-jam text-base">💡</span>
                      <div>
                        <h4 className="font-bold text-on-surface mb-0.5">大厨温情提示</h4>
                        <p className="text-on-surface-variant font-medium">出炉后，先不急着切开哟，让空气自然对流冷却5分钟，脆皮会更加松香苏沙，口味极佳！</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* FIXED EXCLUSIVE BUTTON: "进入跟做模式" */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#fff8f6] via-[#fff8f6]/95 to-transparent pt-8 pb-5 px-6 z-40 flex justify-center shadow-[0_-5px_12px_rgba(43,22,19,0.02)]">
                  <button
                    id="btn-enter-follow-mode"
                    onClick={() => {
                      setFollowActive(true);
                      setFollowCurrentStep(0);
                      // Start step timer (5 mins default equivalent)
                      setFollowTimer(300);
                      setFollowTimerActive(true);
                      createConfetti();
                      showToast("欢迎进入跟做模式，按提示一步步来吧");
                      playBakingSound("ding");
                    }}
                    className="w-11/12 max-w-[340px] bg-[#E57373] hover:bg-strawberry-jam text-white font-extrabold py-3.5 rounded-full shadow-2xl flex items-center justify-center gap-2 active:scale-95 transition-all text-sm tracking-wide"
                  >
                    <Sparkles className="w-4 h-4 text-white animate-pulse" />
                    <span>进入跟做模式</span>
                  </button>
                </div>

                {/* STEP INTERACTIVE IMMERSIVE COVER OVERLAY */}
                <AnimatePresence>
                  {followActive && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96, y: 15 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96, y: 15 }}
                      transition={{ type: "spring", damping: 25, stiffness: 200 }}
                      className="absolute inset-0 z-[60] bg-[#fffbf9] flex flex-col p-5"
                    >
                      {/* Step Header */}
                      <div className="flex items-center justify-between border-b border-[#ffe2dd]/60 pb-3 mb-4">
                        <button
                          onClick={() => {
                            setFollowActive(false);
                            setFollowTimerActive(false);
                            playBakingSound("click");
                          }}
                          className="text-[#755d5f] hover:text-strawberry-jam flex items-center gap-1 font-bold text-xs py-1.5 px-3 rounded-full bg-white border border-[#ffe2dd]/40 shadow-sm active:scale-95 transition-all"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>退出跟做</span>
                        </button>
                        <span className="font-plus-jakarta font-extrabold text-xs text-strawberry-jam px-3 py-1 bg-[#ffe9e5] rounded-full">
                          步骤 {followCurrentStep + 1} / {selectedRecipe?.steps?.length || 1}
                        </span>
                        <button
                          onClick={() => {
                            setFollowTimer(300);
                            setFollowTimerActive(true);
                            showToast("⏱️ 计时器已重置为 5 分钟");
                            playBakingSound("rustle");
                          }}
                          className="text-[#755d5f] hover:text-strawberry-jam text-xs font-semibold flex items-center gap-1 bg-white border border-[#ffe2dd]/30 py-1 px-2.5 rounded-lg"
                        >
                          <RotateCcw className="w-3 h-3 text-strawberry-jam" />
                          <span>重设时间</span>
                        </button>
                      </div>

                      {/* Step content scrollable wrapper */}
                      <div className="flex-1 overflow-y-auto no-scrollbar space-y-4 pb-6">
                        {/* Step title */}
                        <div className="bg-[#ffe9e5]/30 p-3.5 rounded-2xl border border-baking-outline-variant/10">
                          <span className="text-[10px] font-extrabold text-strawberry-jam bg-white px-2 py-0.5 rounded-full inline-block mb-1.5 shadow-sm">
                            第 {followCurrentStep + 1} 步目标
                          </span>
                          <h3 className="text-lg font-black text-[#2b1613] leading-snug tracking-tight">
                            {selectedRecipe?.steps?.[followCurrentStep]?.title || "开始准备"}
                          </h3>
                        </div>

                        {/* Step image if exists, else recipe main image */}
                        <div className="rounded-2xl overflow-hidden border border-[#ffe2dd]/50 shadow-md aspect-[16/10] relative bg-on-surface/5">
                          <img
                            className="w-full h-full object-cover"
                            src={selectedRecipe?.steps?.[followCurrentStep]?.image || selectedRecipe?.image}
                            alt="Step Visual"
                          />
                          <div className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-white text-[10px] font-bold tracking-wider">
                            {selectedRecipe?.title} • 主厨演示
                          </div>
                        </div>

                        {/* Step detailed text */}
                        <div className="bg-white p-5 rounded-2xl border border-[#ffe2dd]/70 shadow-sm">
                          <div className="flex items-start gap-2.5">
                            <span className="text-strawberry-jam text-lg font-bold">📖</span>
                            <p className="text-sm text-on-surface-variant font-medium leading-relaxed">
                              {selectedRecipe?.steps?.[followCurrentStep]?.content || "按照指示进行烘焙工作。"}
                            </p>
                          </div>
                        </div>

                        {/* Interactive Timer Box */}
                        <div className="bg-white border border-[#ffe2dd] rounded-3xl p-5 text-center shadow-sm relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-24 h-24 bg-strawberry-jam/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                          
                          <span className="text-xs font-bold text-strawberry-jam/80 tracking-widest uppercase block mb-1">
                            ⏱️ 烘焙步骤推荐倒计时
                          </span>

                          {/* Digital read-out */}
                          <div className="font-mono text-3xl font-black text-[#2b1613] tracking-widest mb-3 select-none">
                            {Math.floor(followTimer / 60).toString().padStart(2, "0")}
                            <span className="animate-pulse text-strawberry-jam mx-1">:</span>
                            {Math.floor(followTimer % 60).toString().padStart(2, "0")}
                          </div>

                          {/* Control buttons */}
                          <div className="flex items-center justify-center gap-3">
                            <button
                              onClick={() => {
                                setFollowTimerActive(!followTimerActive);
                                playBakingSound("click");
                              }}
                              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold transition-all shadow-md ${
                                followTimerActive
                                  ? "bg-strawberry-jam text-white scale-102"
                                  : "bg-[#716e62] hover:bg-strawberry-jam text-white"
                              }`}
                            >
                              {followTimerActive ? (
                                <>
                                  <Pause className="w-3.5 h-3.5" />
                                  <span>暂停倒计</span>
                                </>
                              ) : (
                                <>
                                  <Play className="w-3.5 h-3.5" />
                                  <span>开始倒计</span>
                                </>
                              )}
                            </button>

                            <button
                              onClick={() => {
                                setFollowTimer(prev => prev + 60);
                                showToast("⏱️ 用时已延长 1 分钟");
                                playBakingSound("crisp");
                              }}
                              className="bg-white border border-[#ffe2dd] text-on-surface-variant px-3 py-2 rounded-full text-xs font-bold active:scale-95 transition-all shadow-sm hover:bg-[#fff9e5]"
                            >
                              + 1分钟
                            </button>
                          </div>
                        </div>

                        {/* Tip reminder */}
                        <div className="bg-[#fffdf4] border border-[#fef9e7] rounded-s-2xl p-4 flex gap-2.5 text-xs text-[#716e62]">
                          <span>💡</span>
                          <span className="leading-relaxed">跟做小助手：在实操时，一定要把控好火候与食材的精确度。如果需要参考其他数据，随时退出，您的当前进度会自动为您存留。</span>
                        </div>
                      </div>

                      {/* Footer controls */}
                      <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#ffe2dd]/40">
                        <button
                          disabled={followCurrentStep === 0}
                          onClick={() => {
                            if (followCurrentStep > 0) {
                              setFollowCurrentStep(prev => prev - 1);
                              setFollowTimer(300);
                              playBakingSound("click");
                            }
                          }}
                          className="flex items-center justify-center gap-1.5 border border-[#ffe2dd] hover:bg-[#fff0ee] active:scale-95 transition-all py-3 rounded-full text-xs font-bold font-plus-jakarta disabled:opacity-40 disabled:pointer-events-none text-[#755d5f]"
                        >
                          <ChevronLeft className="w-4 h-4" />
                          <span>上一步</span>
                        </button>

                        <button
                          onClick={() => {
                            const stepsCount = selectedRecipe?.steps?.length || 1;
                            if (followCurrentStep < stepsCount - 1) {
                              setFollowCurrentStep(prev => prev + 1);
                              setFollowTimer(300);
                              playBakingSound("puffy");
                            } else {
                              setFollowActive(false);
                              setFollowTimerActive(false);
                              setFollowCurrentStep(0);
                              setShowCelebration(true);
                              createConfetti();
                              showToast("🎉 恭喜完成跟做！甜品完美出炉啦！");
                              playBakingSound("ding");

                              // unlock target achievement
                              setAchievements(prev =>
                                prev.map(ach => {
                                  if (ach.id === "a4" && !ach.unlocked) {
                                    return { ...ach, currentProgress: 1, unlocked: true };
                                  }
                                  return ach;
                                })
                              );
                            }
                          }}
                          className="flex items-center justify-center gap-1.5 bg-strawberry-jam hover:bg-[#c62828] text-white active:scale-95 transition-all py-3 rounded-full text-xs font-extrabold font-plus-jakarta shadow-md leading-none cursor-pointer"
                        >
                          <span>{followCurrentStep === (selectedRecipe?.steps?.length || 1) - 1 ? "完成烘焙 🎉" : "下一步"}</span>
                          {followCurrentStep < (selectedRecipe?.steps?.length || 1) - 1 && <ChevronRight className="w-4 h-4" />}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {/* SCREEN: CELEBRATION APP PRECIATION COVER OVERLAY */}
            <AnimatePresence>
              {showCelebration && (
                <motion.div
                  key="celebration-overlay"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ type: "spring", damping: 25, stiffness: 180 }}
                  className="absolute inset-0 z-[100] bg-[#fffbf9]/95 backdrop-blur-md flex flex-col items-center justify-between p-6 text-center"
                >
                  {/* Decorative Confetti Background particles container */}
                  <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
                    {confettiList.map(p => (
                      <div
                        key={p.id}
                        className="absolute rounded-sm"
                        style={{
                          left: p.left,
                          top: "-20px",
                          width: "8px",
                          height: "8px",
                          backgroundColor: p.color,
                          opacity: 0.8,
                          animation: `fall ${p.duration} linear infinite`,
                          animationDelay: p.delay,
                          transform: `rotate(${Math.random() * 360}deg)`
                        }}
                      />
                    ))}
                    <style>{`
                      @keyframes fall {
                        to { transform: translateY(100vh) rotate(360deg); }
                      }
                    `}</style>
                  </div>

                  {/* Top Close Cushion */}
                  <div className="w-full pt-4 flex justify-end">
                    <button
                      onClick={() => {
                        setShowCelebration(false);
                      }}
                      className="w-8 h-8 rounded-full bg-white border border-[#ffe2dd]/60 flex items-center justify-center text-on-surface-variant hover:text-strawberry-jam active:scale-95 transition-transform shadow-sm"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Main Celebration Core */}
                  <div className="flex-1 flex flex-col items-center justify-center -mt-6">
                    {/* Bouncing baking illustration block */}
                    <div className="relative w-40 h-40 flex items-center justify-center mb-6">
                      {/* Outer ambient glow circles */}
                      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#ffe2dd] to-honey-glaze/20 animate-spin" style={{ animationDuration: "12s" }} />
                      <div className="absolute inset-2.5 rounded-full bg-white border-2 border-dashed border-[#e57373]/40 flex items-center justify-center shadow-inner">
                        <div className="relative flex flex-col items-center">
                          <ChefHat className="w-16 h-16 text-strawberry-jam animate-bounce" />
                          <div className="absolute -bottom-1 -right-2 bg-honey-glaze text-[#5c423f] text-[9px] px-2 py-0.5 rounded-full font-black border-2 border-white shadow-md flex items-center gap-0.5">
                            <Star className="w-2.5 h-2.5 fill-current text-[#5c423f]" />
                            <span>KEEPER</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Floating secondary decorative elements */}
                      <Heart className="absolute top-4 right-4 w-5 h-5 text-strawberry-jam fill-strawberry-jam animate-pulse" />
                      <Sparkles className="absolute bottom-6 left-4 w-6 h-6 text-honey-glaze animate-pulse" />
                      <PartyPopper className="absolute top-6 left-5 w-5 h-5 text-[#4db6ac]" />
                      <Award className="absolute bottom-4 right-4 w-5 h-5 text-[#5c85d6]" />
                    </div>

                    {/* Congratulatory typography titles */}
                    <h2 className="font-plus-jakarta text-xl font-black text-[#5c423f] leading-snug tracking-tight px-1 flex items-center justify-center gap-1.5">
                      太棒了！你完成了一次完美烘焙
                    </h2>
                    
                    <p className="font-sans text-xs font-extrabold text-strawberry-jam/90 mt-2.5 tracking-wide flex items-center justify-center gap-1">
                      <DoodleStar className="w-3.5 h-3.5 text-honey-glaze" /> 你已经是烘焙小能手啦 <DoodleStar className="w-3.5 h-3.5 text-honey-glaze" />
                    </p>

                    <div className="mt-4 bg-[#fffdf5] border border-dashed border-honey-glaze/40 px-3.5 py-2.5 rounded-xl text-[11px] text-[#755d5f] leading-relaxed max-w-[280px]">
                      <b>手作大成功！</b><br /> 
                      您展现了非凡的耐心与温度，快将这次手作精品分享给圈子里的朋友吧！
                    </div>
                  </div>

                  {/* Operational Action Menu */}
                  <div className="w-full space-y-2.5 pb-6">
                    <button
                      onClick={() => {
                        if (selectedRecipe) {
                          const newPostItem: Post = {
                            id: `p-${Date.now()}`,
                            username: userProfile.nickname,
                            userAvatar: userProfile.avatar,
                            timeAgo: "刚刚",
                            content: `刚跟做完成了超赞的【${selectedRecipe.title}】！外焦里嫩，麦香扑鼻，简直是满分手作！强力推荐大家一起来做`,
                            images: [selectedRecipe.image],
                            tags: ["跟做达人", `${selectedRecipe.category || "自制烘焙"}`],
                            likes: 5,
                            commentsCount: 0,
                            likedByByMe: false
                          };

                          setPosts([newPostItem, ...posts]);
                        }
                        setShowCelebration(false);
                        setSelectedRecipe(null); // Return to home (explorer)
                        setCommunityTab("masterpiece"); // Showcase creations
                        setActiveTab("community"); // Transition to feed
                        showToast("成果已成功分享到烘焙圈！大家会为你赞不绝口");
                        createConfetti();
                      }}
                      className="w-full bg-gradient-to-r from-strawberry-jam to-[#E57373] text-white hover:opacity-95 font-extrabold py-3 rounded-full shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all text-xs tracking-wider"
                    >
                      <Share2 className="w-4 h-4 text-white" />
                      <span>我的烘焙成果分享至社区</span>
                    </button>

                    <button
                      onClick={() => {
                        setShowCelebration(false);
                        setSelectedRecipe(null); // Close detail Page
                        setActiveTab("home"); // Return back to explore homepage
                        showToast("继续解锁更多奇妙烘焙乐趣吧！");
                      }}
                      className="w-full bg-white border border-[#ffe2dd] text-[#755d5f] hover:bg-[#fff0ee] font-extrabold py-3 rounded-full shadow-sm flex items-center justify-center gap-1.5 active:scale-95 transition-all text-xs"
                    >
                      <BookOpen className="w-4 h-4 text-[#755d5f]" />
                      <span>返回首页 / 继续探索</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* MAIN PORTLET TAB VIEW SWITCH CORES */}

            {/* TAB: HOME VIEWPORT */}
            {activeTab === "home" && (
              <motion.div
                key="home-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="px-5 pt-3"
              >
                {/* 1. TOP BAR ADJUSTMENT (顶部区域调整) */}
                <div className="flex items-center justify-between gap-3 mb-4 mt-2">
                  {/* Search box on the left, shortened to ~70% (220px to 240px wide) */}
                  <div
                    onClick={() => setSearchActive(true)}
                    className="flex-1 max-w-[240px] relative cursor-pointer group"
                  >
                    <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-[#7a776e]">
                      <Search className="w-4 h-4 group-hover:text-strawberry-jam transition-colors" />
                    </div>
                    <div className="w-full pl-9 pr-3 py-2 bg-white border-2 border-[#ffe2dd]/85 rounded-full text-on-surface-variant font-medium text-[11px] shadow-sm flex items-center text-gray-400 select-none">
                      搜索食谱/面粉配方与技巧...
                    </div>
                  </div>

                  {/* Right side operational icons */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    {/* Slow-spinning star icon for Today's Dessert */}
                    <button
                      onClick={() => {
                        setShowTodayDessert(true);
                        createConfetti();
                        showToast("已为您精选今日顶级主厨甜品！");
                      }}
                      className="p-2 bg-white rounded-full border border-[#ffe2dd]/80 shadow-sm hover:bg-[#fff0ee] active:scale-90 transition-all text-honey-glaze animate-pulse"
                      title="今日甜品"
                    >
                      <Star className="w-4.5 h-4.5 text-honey-glaze fill-honey-glaze animate-spin" style={{ animationDuration: "12s" }} />
                    </button>

                    {/* Notice Ring Bell Icon */}
                    <button
                      onClick={() => {
                        showToast("🔔 暂无新消息，您的烘焙计时器已整装待发！");
                      }}
                      className="p-2 bg-white rounded-full border border-[#ffe2dd]/80 shadow-sm hover:bg-[#fff0ee] active:scale-95 transition-all text-[#70585b] hover:text-strawberry-jam"
                      title="消息通知"
                    >
                      <Bell className="w-4.5 h-4.5 text-[#70585b]" />
                    </button>
                  </div>
                </div>

                {/* 2. TODAY'S FEATURED THIN HORIZONTAL BANNER (今日主推细长横幅) */}
                <div
                  onClick={() => {
                    setShowFlourDetail(true);
                    showToast("💡 正在探索面粉常识奥秘，点击进入研磨纪元！");
                  }}
                  className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-baking-primary-container via-baking-primary-container/90 to-[#ffe2dd]/40 h-[80px] mb-5 border border-baking-outline-variant/20 group cursor-pointer shadow-sm hover:shadow-md transition-all active:scale-98 flex items-center justify-between px-4.5"
                >
                  <div className="relative z-10 flex flex-col justify-center">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-strawberry-jam animate-ping"></span>
                      <span className="font-bold text-[9px] text-strawberry-jam uppercase tracking-wider font-quicksand">今日主推 · 烘焙之魂</span>
                    </div>
                    <h2 className="font-plus-jakarta text-xs font-black text-[#2b1613] mt-0.5">
                      面粉的奥秘与面筋度智库
                    </h2>
                    <p className="text-[#716e62] text-[9px] leading-tight">
                      到底是如何奇妙地塑造着完美口感的？点击一探究竟 💡
                    </p>
                  </div>
                  {/* Decorative element */}
                  <div className="w-9 h-9 rounded-full bg-white/75 flex items-center justify-center border border-[#ffe2dd]/50 group-hover:scale-105 transition-transform shrink-0 shadow-xs">
                    <Sparkles className="w-4.5 h-4.5 text-honey-glaze" />
                  </div>
                </div>

                {/* 3. TODAY'S CURATED RECOMMENDATIONS (今日推荐) */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-plus-jakarta font-black text-sm text-[#2b1613] flex items-center gap-1.5">
                      <span>今日推荐</span>
                      <span className="text-[9px] bg-strawberry-jam/15 text-strawberry-jam px-2 py-0.5 rounded-full font-bold">每日更新</span>
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {/* Card 1: Lava Dark Chocolate Cake (Large aspect width, height ~200px) */}
                    <div
                      onClick={() => setSelectedRecipe(recipes[0])}
                      className="relative overflow-hidden rounded-3xl bg-white h-[200px] border border-[#ffe2dd]/80 cursor-pointer active:scale-98 hover:shadow-md transition-all group shadow-sm"
                    >
                      <img
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        src={recipes[0].image}
                        alt={recipes[0].title}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
                      <div className="absolute top-3 left-3.5 bg-strawberry-jam text-white text-[9px] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                        <TrendingUp className="w-3 h-3 text-honey-glaze animate-bounce" />
                        <span>殿堂级爆款食谱</span>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h4 className="text-base font-black tracking-tight">{recipes[0].title}</h4>
                        <p className="text-[10px] text-[#ffe2dd] truncate mt-0.5 max-w-[280px]">
                          {recipes[0].intro || "经典法式甜点，内芯如丝绒般顺滑，浓郁的巧克力在舌尖绽放..."}
                        </p>
                        <div className="flex gap-1.5 mt-2">
                          <span className="text-[9px] bg-white/20 px-2 py-0.5 rounded-full backdrop-blur-xs font-semibold">{recipes[0].difficulty}</span>
                          <span className="text-[9px] bg-white/20 px-2 py-0.5 rounded-full backdrop-blur-xs font-semibold">{recipes[0].time}</span>
                        </div>
                      </div>
                    </div>

                    {/* Card 2: Macaron (Also significantly enlarged display card) */}
                    <div
                      onClick={() => setSelectedRecipe(recipes[4])}
                      className="relative overflow-hidden rounded-3xl bg-white h-[160px] border border-[#ffe2dd]/80 cursor-pointer active:scale-98 hover:shadow-md transition-all group shadow-sm"
                    >
                      <img
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        src={recipes[4].image}
                        alt={recipes[4].title}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
                      <div className="absolute top-3 left-3.5 bg-[#4db6ac] text-white text-[9px] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                        <Sparkles className="w-3 h-3 text-white animate-pulse" />
                        <span>法式奢华经典</span>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h4 className="text-sm font-black tracking-tight">{recipes[4].title}</h4>
                        <p className="text-[10px] text-gray-200 truncate mt-0.5 max-w-[280px]">
                          {recipes[4].intro || "高级法式少女下午茶，表皮光滑无暇，蕾丝裙边完美精致。"}
                        </p>
                        <div className="flex gap-1.5 mt-2">
                          <span className="text-[9px] bg-[#4db6ac]/45 px-2 py-0.5 rounded-full backdrop-blur-xs font-semibold">超级挑战</span>
                          <span className="text-[9px] bg-white/20 px-2 py-0.5 rounded-full backdrop-blur-xs font-semibold">用时 2 小时</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. CUTE BENTO RANKING & LOW_CARB CARDS (热作榜 & 低碳低糖模块) */}
                <div className="grid grid-cols-2 gap-3.5 mb-6">
                  {/* Left Bento: High popularity ranking leaderboard */}
                  <div className="bg-gradient-to-b from-[#ffeef1] to-[#fff5f6] rounded-3xl p-4 border border-[#ffe2dd]/80 shadow-md relative overflow-hidden flex flex-col justify-between">
                    <div>
                      {/* Badge header panel */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="bg-white/85 backdrop-blur-xs px-2 py-0.5 rounded-full text-[8px] font-black text-strawberry-jam border border-[#ffe2dd]/60 shadow-2xs flex items-center gap-0.5">
                          <Flame className="w-2.5 h-2.5 text-strawberry-jam fill-strawberry-jam animate-bounce" />
                          <span>今日热榜</span>
                        </span>
                        <div className="text-xs"><DoodleStar className="w-4 h-4 text-honey-glaze" /></div>
                      </div>

                      <h4 className="font-plus-jakarta text-xs font-black text-[#5c423f] tracking-tight">热烘手作排位</h4>
                      <p className="text-[8px] text-[#755d5f] mb-3">治愈食谱制作排位榜</p>

                      {/* Stack nested rankings */}
                      <div className="space-y-2">
                        {[
                          { rank: 1, name: "草莓云朵纸杯", likes: "3.2k", ava: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&auto=format&fit=crop&q=60" },
                          { rank: 2, name: "静冈抹茶曲奇", likes: "2.4k", ava: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&auto=format&fit=crop&q=60" },
                          { rank: 3, name: "经典黑巧熔岩", likes: "1.8k", ava: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&auto=format&fit=crop&q=60" }
                        ].map((itm) => (
                          <div
                            key={itm.rank}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (itm.rank === 1) setSelectedRecipe(recipes[1]);
                              else if (itm.rank === 2) setSelectedRecipe(recipes[3]);
                              else setSelectedRecipe(recipes[0]);
                              showToast(`已为您导航到榜单：${itm.name}`);
                            }}
                            className="flex items-center gap-1.5 p-1 bg-white/70 hover:bg-white rounded-xl transition-all border border-[#ffe2dd]/40 cursor-pointer active:scale-95 shadow-3xs"
                          >
                            <span className="text-[9px] font-black w-3 text-center text-strawberry-jam">
                              {itm.rank}
                            </span>
                            <img className="w-4 h-4 rounded-full object-cover border border-[#ffe2dd]/60" src={itm.ava} alt="ava" />
                            <div className="flex-1 min-w-0">
                              <p className="text-[8px] font-black text-[#5c423f] truncate leading-tight">{itm.name}</p>
                              <p className="text-[7px] text-strawberry-jam font-semibold leading-none flex items-center gap-0.5">
                                <DoodleHeart className="w-2.5 h-2.5 text-strawberry-jam" />
                                <span>{itm.likes}</span>
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Bento: Low sugar, low carbohydrate options */}
                  <div className="bg-gradient-to-b from-[#e8f5e9] to-[#f1f8e9] rounded-3xl p-4 border border-[#c8e6c9]/50 shadow-md relative overflow-hidden flex flex-col justify-between">
                    <div>
                      {/* Badge header panel */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="bg-white/85 backdrop-blur-xs px-2 py-0.5 rounded-full text-[8px] font-black text-[#2e7d32] border border-[#c8e6c9]/60 shadow-2xs flex items-center gap-0.5">
                          <Leaf className="w-2.5 h-2.5 text-[#2e7d32]" />
                          <span>健康轻卡</span>
                        </span>
                        <div className="text-xs"><Leaf className="w-3.5 h-3.5 text-[#2e7d32] inline" /></div>
                      </div>

                      <h4 className="font-plus-jakarta text-xs font-black text-[#2b4c2b] tracking-tight">代糖轻纤探索</h4>
                      <p className="text-[8px] text-[#3e6b3e] mb-3">减脂期美味替代食谱</p>

                      {/* Stack nested light meals */}
                      <div className="space-y-2">
                        {[
                          { rank: "A", name: "低碳乡村麦包", kcal: "150 kcal", ava: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&auto=format&fit=crop&q=60" },
                          { rank: "B", name: "奇亚籽黑麦贝果", kcal: "172 kcal", ava: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&auto=format&fit=crop&q=60" },
                          { rank: "C", name: "亚麻籽低脂燕麦", kcal: "110 kcal", ava: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&auto=format&fit=crop&q=60" }
                        ].map((itm) => (
                          <div
                            key={itm.rank}
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveTab("category");
                              setRecipeCategoryFilter("面包");
                              showToast(`低卡轻纤面包分类已为您过滤 🌾`);
                            }}
                            className="flex items-center gap-1.5 p-1 bg-white/70 hover:bg-white rounded-xl transition-all border border-[#c8e6c9]/40 cursor-pointer active:scale-95 shadow-3xs"
                          >
                            <span className="text-[9px] font-black w-3 text-center text-[#2e7d32]">
                              {itm.rank}
                            </span>
                            <img className="w-4 h-4 rounded-full object-cover border border-[#c8e6c9]/60" src={itm.ava} alt="ava" />
                            <div className="flex-1 min-w-0">
                              <p className="text-[8px] font-black text-[#2b4c2b] truncate leading-tight">{itm.name}</p>
                              <p className="text-[7px] text-[#2e7d32] font-semibold leading-none">⚡ {itm.kcal}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 5. CHEF'S CHIEF SUGGESTIONS: GUESS YOU LIKE (猜你喜欢) */}
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-3.5">
                    <h3 className="font-plus-jakarta font-black text-xs text-[#2b1613] flex items-center gap-1">
                      <span>猜你喜欢</span>
                      <DoodleSparkle className="w-3.5 h-3.5 text-honey-glaze" />
                    </h3>
                    <button
                      onClick={() => {
                        setGuessSeed(prev => prev + 1);
                        createConfetti();
                        showToast("已为您成功换一批奇妙美味烘焙推荐！");
                      }}
                      className="text-strawberry-jam font-bold text-[10px] flex items-center gap-1 bg-white border border-[#ffe2dd]/80 shadow-xs px-2.5 py-1 rounded-full hover:bg-[#fff0ee] duration-200 active:scale-95 shrink-0"
                    >
                      <RotateCcw className="w-2.5 h-2.5 text-strawberry-jam animate-spin" style={{ animationDuration: "5s" }} />
                      <span>换一批</span>
                    </button>
                  </div>

                  {/* Two column layout cards cascading or waterfall grids */}
                  <div className="grid grid-cols-2 gap-3.5">
                    {guessLikesList.map((rec, rIdx) => (
                      <motion.div
                        layout
                        key={rec.id + "-" + rIdx}
                        onClick={() => {
                          setSelectedRecipe(rec);
                          showToast(`正在为您载入「${rec.title}」食谱指南`);
                        }}
                        className="bg-white rounded-2xl overflow-hidden border border-[#ffe2dd]/70 cursor-pointer shadow-sm hover:shadow-md active:scale-98 transition-all group shrink-0"
                      >
                        {/* Image area */}
                        <div className="h-28 relative overflow-hidden bg-on-surface/5">
                          <img
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            src={rec.image}
                            alt={rec.title}
                          />
                          <div className="absolute top-2 left-2 bg-strawberry-jam/90 backdrop-blur-xs px-2 py-0.5 rounded-lg text-[8px] font-extrabold text-white shadow-sm">
                            {rec.difficulty}
                          </div>
                        </div>

                        {/* Text detail */}
                        <div className="p-2.5 space-y-1">
                          <h4 className="text-[11px] font-black text-[#5c423f] line-clamp-1 group-hover:text-strawberry-jam transition-colors">
                            {rec.title}
                          </h4>
                          <div className="flex items-center justify-between text-[8px] text-[#755d5f] pt-1.5 border-t border-[#ffe2dd]/20">
                            <span className="flex items-center gap-0.5 font-semibold">
                              <Clock className="w-2.5 h-2.5 text-orange-400" />
                              <span>{rec.time}</span>
                            </span>
                            <span className="text-strawberry-jam font-black flex items-center gap-0.5 text-[8px]">
                              <DoodleHeart className="w-2.5 h-2.5 text-strawberry-jam animate-pulse" />
                              <span>{rec.likesCount || "360"}</span>
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

              </motion.div>
            )}

            {/* TAB: CATEGORY VIEWPORT */}
            {activeTab === "category" && (
              <motion.div
                key="category-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="px-4 pt-3 pb-24"
              >
                {/* 1. TOP SEARCH BAR (顶部搜索框区域) */}
                <div className="relative mb-4">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-[#7a776e]">
                    <Search className="w-4 h-4 text-[#755d5f]" />
                  </div>
                  <input
                    type="text"
                    value={catSearchQuery}
                    onChange={(e) => setCatSearchQuery(e.target.value)}
                    placeholder="搜索分类或食谱..."
                    className="w-full pl-10 pr-12 py-2 bg-white border-2 border-[#ffe2dd] rounded-full text-xs text-[#2b1613] font-medium shadow-sm focus:ring-0 focus:border-strawberry-jam placeholder-gray-400 transition-colors"
                  />
                  {catSearchQuery && (
                    <button
                      onClick={() => setCatSearchQuery("")}
                      className="absolute inset-y-0 right-4 flex items-center text-[9px] bg-strawberry-jam/10 text-strawberry-jam hover:bg-strawberry-jam/25 px-2 py-1 rounded-full my-auto h-6.5 font-black transition-colors"
                    >
                      清除
                    </button>
                  )}
                </div>

                {/* 2. SUB-CATEGORIES CLASSIFICATION LIST (大中小分类标签区域 - 缩小整体占比) */}
                <div className="space-y-2 mb-4">
                  {[
                    { name: "蛋糕", sub: ["戚风蛋糕", "黄油蛋糕", "芝士蛋糕", "无面粉蛋糕"] },
                    { name: "面包", sub: ["吐司", "法棍", "可颂", "全麦面包"] },
                    { name: "饼干", sub: ["曲奇", "苏打饼干", "夹心饼干", "酥饼"] },
                    { name: "派", sub: ["苹果派", "南瓜派", "牧羊人派"] },
                    { name: "泡芙", sub: ["奶油泡芙", "闪电泡芙", "酥皮泡芙"] },
                    { name: "其他", sub: ["马卡龙", "甜甜圈", "华夫饼"] }
                  ].map((group) => {
                    const isBigSelected = selectedCategory === group.name;
                    return (
                      <div key={group.name} className="flex gap-1.5 items-start">
                        {/* Big category block tag - smaller size */}
                        <button
                          onClick={() => {
                            if (isBigSelected) {
                              setSelectedCategory("全部");
                              showToast("已清除分类筛选");
                            } else {
                              setSelectedCategory(group.name);
                              setCatSearchQuery(""); // clean text search to prioritize big category
                              showToast(`已筛选：${group.name}`);
                            }
                          }}
                          className={`px-1.5 py-1 rounded text-[9.5px] font-black shrink-0 transition-all active:scale-95 text-center min-w-[42px] leading-none shadow-3xs ${
                            isBigSelected
                              ? "bg-strawberry-jam text-white border border-transparent"
                              : "bg-[#5c423f] text-[#fbf6f0] border border-transparent hover:bg-[#4a3431]"
                          }`}
                        >
                          {group.name}
                        </button>

                        {/* Little subtag list - smaller size and vertical spacing */}
                        <div className="flex flex-wrap gap-1 flex-1 select-none">
                          {group.sub.map((subName) => {
                            const isSubSelected = catSearchQuery === subName;
                            return (
                              <button
                                key={subName}
                                onClick={() => {
                                  if (isSubSelected) {
                                    setCatSearchQuery("");
                                  } else {
                                    setCatSearchQuery(subName);
                                    setSelectedCategory("全部"); // reset big
                                    showToast(`精选小类：${subName}`);
                                  }
                                }}
                                className={`px-1.5 py-0.5 rounded-full text-[8.5px] font-bold transition-all border leading-none ${
                                  isSubSelected
                                    ? "bg-strawberry-jam/15 text-strawberry-jam border-strawberry-jam shadow-3xs scale-102"
                                    : "bg-white text-[#70585b] border-[#ffe2dd]/75 hover:bg-[#ffeef2] active:scale-95"
                                }`}
                              >
                                {subName}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* 3. VERTICAL TUTORIAL COLUMNS STACK (精选教程卡片 竖向上下堆叠) */}
                {(() => {
                  const filteredRecipes = recipes.filter(r => {
                    const query = catSearchQuery.toLowerCase().trim();
                    const belongsToBig = selectedCategory === "全部" || r.category === selectedCategory;
                    
                    if (query) {
                      return (
                        r.title.toLowerCase().includes(query) ||
                        r.category.toLowerCase().includes(query) ||
                        (r.intro && r.intro.toLowerCase().includes(query))
                      );
                    }
                    return belongsToBig;
                  });

                  return (
                    <>
                      <div className="mb-2.5 flex justify-between items-center">
                        <h3 className="font-plus-jakarta font-black text-xs text-[#2b1613] flex items-center gap-1">
                          <span>精选小本学堂</span>
                          <BookOpen className="w-3.5 h-3.5 text-strawberry-jam" />
                        </h3>
                        <span className="text-[9px] text-strawberry-jam font-extrabold bg-strawberry-jam/10 px-2 py-0.5 rounded-full">
                          共 {filteredRecipes.length} 个手作
                        </span>
                      </div>

                      {/* Vertical Stack List instead of horizontal slider */}
                      <div className="space-y-3 pb-6 pt-1">
                        {filteredRecipes.map((r, index) => (
                          <div
                            key={r.id + "-" + index}
                            onClick={() => {
                              setSelectedRecipe(r);
                              showToast(`已开启「${r.title}」制作指导`);
                            }}
                            className="w-full h-[94px] bg-white rounded-2xl border border-[#ffe2dd]/75 overflow-hidden shadow-xs hover:shadow-sm hover:border-[#ffe2dd] active:scale-99 transition-all flex items-center p-2.5 gap-3 cursor-pointer"
                          >
                            {/* Square Image Cover on Left - 70x70px */}
                            <div className="w-[70px] h-[70px] rounded-xl overflow-hidden shrink-0 bg-on-surface/5 relative shadow-3xs">
                              <img
                                className="w-full h-full object-cover"
                                src={r.image || "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300"}
                                alt={r.title}
                              />
                              <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[7px] font-black px-1.5 py-0.25 rounded-md leading-none scale-90 origin-bottom-left">
                                {r.category}
                              </span>
                            </div>

                            {/* Text detail section on Right */}
                            <div className="flex-1 min-w-0 h-full flex flex-col justify-between py-0.5">
                              <div>
                                <h4 className="font-plus-jakarta font-black text-[11px] text-[#5c423f] truncate leading-tight">
                                  {r.title}
                                </h4>
                                <p className="text-[9px] text-on-surface-variant line-clamp-1 mt-1 leading-normal">
                                  {r.intro || "烘焙零基础必读指南！主厨手把手倾心相授..."}
                                </p>
                              </div>

                              <div className="flex items-center justify-between">
                                <div className="flex gap-1.5">
                                  <span className="bg-baking-tertiary-container text-[#524433] px-1 py-0.5 rounded text-[7.5px] font-black leading-none">
                                    {r.difficulty || "初级"}
                                  </span>
                                  <span className="bg-[#fff5ee] text-[#8d6e63] px-1 py-0.5 rounded text-[7.5px] font-black leading-none">
                                    {r.time || "45分钟"}
                                  </span>
                                </div>
                                <span className="text-strawberry-jam text-[8px] font-black flex items-center gap-0.5">
                                  <DoodleHeart className="w-3 h-3 text-strawberry-jam" />
                                  <span>{r.likesCount || "380"}</span>
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}

                        {/* Empty state fallback banner */}
                        {filteredRecipes.length === 0 && (
                          <div className="w-full py-6 text-center bg-[#fff8f6] rounded-2xl border-2 border-dashed border-[#ffe2dd] flex flex-col items-center justify-center p-4">
                            <DoodlePie className="w-8 h-8 text-[#ff8e9e] mb-1 animate-bounce" />
                            <p className="text-xs font-black text-[#70585b]">未匹配到相关烘焙教程</p>
                            <p className="text-[10px] text-on-surface-variant mt-1">换个词搜搜吧，或者轻触分类重置</p>
                            <button
                              onClick={() => {
                                setCatSearchQuery("");
                                setSelectedCategory("全部");
                              }}
                              className="mt-3.5 px-4 py-1.5 bg-strawberry-jam text-white font-bold text-xs rounded-full shadow-md active:scale-95 transition-all"
                            >
                              重置筛选过滤
                            </button>
                          </div>
                        )}
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            )}

            {/* TAB: PUBLISH FORM SUBMISSION VIEW */}
            {activeTab === "publish" && (
              <motion.div
                key="publish-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="px-5 pt-3"
              >
                <div className="text-center mb-4 mt-2">
                  <h1 className="text-lg font-black text-[#2b1613]">分享你的手作余温</h1>
                  <p className="text-[10px] text-on-surface-variant">在此记录今日和烤箱不期而遇的甜美记忆吧</p>
                </div>

                <form onSubmit={handlePublishPost} className="space-y-4">
                  {/* Photo picker option list */}
                  <div>
                    <label className="text-xs font-bold text-[#70585b] block mb-2">
                      选择手作照片/烘焙现场 (点击一张)
                    </label>
                    <div className="grid grid-cols-6 gap-1.5 bg-white p-2 rounded-xl border border-[#ffe2dd]/60">
                      {sampleFoodImagesForPublish.map((url, index) => (
                        <div
                          key={index}
                          onClick={() => setSelectedPublishImage(url)}
                          className={`aspect-square rounded-lg overflow-hidden cursor-pointer relative border-2 ${
                            selectedPublishImage === url ? "border-strawberry-jam scale-102 shadow-sm" : "border-transparent"
                          }`}
                        >
                          <img className="w-full h-full object-cover" src={url} alt="preset" />
                          {selectedPublishImage === url && (
                            <div className="absolute inset-0 bg-[#e57373]/20 flex items-center justify-center">
                              <span className="text-[10px] text-white font-extrabold">✓</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Main text area input */}
                  <div className="flex flex-col gap-1">
                    <label htmlFor="publish-area" className="text-xs font-bold text-[#70585b]">
                      烘焙心情日记 / 点滴技巧分享
                    </label>
                    <textarea
                      id="publish-area"
                      value={newPostContent}
                      onChange={(e) => setNewPostContent(e.target.value)}
                      placeholder="今天又做出了完美的裙边吗？还是揉出完美的欧包手套膜了？快把这份疗愈喜悦倾倒于此吧..."
                      className="w-full bg-white border-2 border-[#cac6bc]/30 focus:border-strawberry-jam focus:ring-0 rounded-2xl px-4 py-3 text-xs leading-relaxed"
                      rows={5}
                    />
                  </div>

                  {/* Tags */}
                  <div className="flex flex-col gap-1">
                    <label htmlFor="publish-tags" className="text-xs font-bold text-[#70585b]">
                      主题标签 (用空格分开)
                    </label>
                    <input
                      id="publish-tags"
                      type="text"
                      value={newPostTags}
                      onChange={(e) => setNewPostTags(e.target.value)}
                      placeholder="e.g. 欧包手作 烘焙萌新 戚风云层"
                      className="w-full bg-white border-2 border-[#cac6bc]/30 focus:border-strawberry-jam focus:ring-0 rounded-xl px-4 py-2.5 text-xs"
                    />
                  </div>

                  {/* Is Fail club selector tab */}
                  <div className="bg-[#fff8f6] p-3 rounded-xl border border-[#ffe2dd]/60 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-xs font-extrabold text-[#70585b]">加入「翻车俱乐部」？</span>
                      <span className="text-[10px] text-on-surface-variant">如果今天稍微有些失误，在这里听取同道前辈逗乐与温柔指点</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsEpicFailPost(!isEpicFailPost)}
                      className={`w-12 h-6 rounded-full transition-colors relative ${
                        isEpicFailPost ? "bg-strawberry-jam" : "bg-[#cac6bc]"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all shadow-sm ${
                          isEpicFailPost ? "left-6" : "left-1"
                        }`}
                      />
                    </button>
                  </div>

                  {/* Publish trigger submit CTA */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-strawberry-jam hover:bg-strawberry-jam/95 text-white py-3.5 rounded-full font-bold shadow-lg transition-transform hover:scale-102 active:scale-98 text-xs flex items-center justify-center gap-1"
                    >
                      <Plus className="w-4 h-4" />
                      <span>发布我的治愈日记</span>
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* TAB: COMMUNITY FORUM VIEW */}
            {activeTab === "community" && (
              <motion.div
                key="community-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="px-5 pt-3"
              >
                {/* Gallery Toggle buttons masterpieces vs Fail club */}
                <div className="flex gap-2 p-1.5 bg-[#fef5f2] rounded-full border border-[#ffe2dd]/40 mb-5 select-none font-semibold text-xs">
                  <button
                    onClick={() => {
                      setCommunityTab("masterpiece");
                      showToast("快来欣赏大家令人垂涎三尺的精致完美之作吧");
                    }}
                    className={`flex-1 py-2.5 px-4 rounded-full text-center transition-all duration-300 ${
                      communityTab === "masterpiece"
                        ? "bg-[#8D6E63] text-white shadow-md font-bold"
                        : "text-[#755d5f] hover:text-[#8D6E63]"
                    }`}
                  >
                    得意大作品
                  </button>
                  <button
                    onClick={() => {
                      setCommunityTab("fail");
                      showToast("欢迎驾临翻车俱乐部！烘焙嘛，快乐最重要");
                    }}
                    className={`flex-1 py-2.5 px-4 rounded-full text-center transition-all duration-300 ${
                      communityTab === "fail"
                        ? "bg-[#8D6E63] text-white shadow-md font-bold"
                        : "text-[#755d5f] hover:text-[#8D6E63]"
                    }`}
                  >
                    翻车俱乐部
                  </button>
                </div>

                <div className="space-y-4 pb-8">
                  {/* Dynamic render posts stream list */}
                  {posts
                    .filter(p => (communityTab === "masterpiece" ? p.likes >= 10 : p.likes < 10 || p.likedByByMe))
                    .map(p => (
                      <article
                        key={p.id}
                        className="bg-white rounded-2xl border border-[#ffe2dd]/60 overflow-hidden shadow-sm"
                      >
                        {/* Feed header */}
                        <div className="px-4 py-3 flex items-center justify-between border-b border-[#ffe2dd]/20">
                          <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-full overflow-hidden border border-[#ffe2dd]/60 bg-on-surface/5">
                              <img className="w-full h-full object-cover" src={p.userAvatar} alt="user" />
                            </div>
                            <div>
                              <p className="text-xs font-extrabold text-on-surface leading-tight">
                                {p.username}
                              </p>
                              <p className="text-[10px] text-on-surface-variant font-semibold">
                                {p.timeAgo}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              showToast("已成功为您拉黑并向系统举报该不当言论或侵权发布 🛡️");
                            }}
                            className="text-on-surface-variant hover:text-strawberry-jam"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Image grid display */}
                        {p.images && p.images.length > 0 && (
                          <div className={`grid gap-0.5 p-0.5 bg-[#fefcfc] ${p.images.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
                            {p.images.map((img, i) => (
                              <div
                                key={i}
                                className={`relative overflow-hidden bg-on-surface/5 ${
                                  p.images.length === 3 && i === 0 ? "row-span-2 object-cover" : "aspect-square"
                                }`}
                              >
                                <img className="w-full h-full object-cover" src={img} alt="post-img" />
                                {p.images.length > 2 && i === 2 && (
                                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                    <span className="text-white font-plus-jakarta font-bold text-sm">+6</span>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Description content and hashtag pills */}
                        <div className="p-4 space-y-3">
                          <p className="text-xs text-[#2b1613] leading-relaxed">
                            {p.content}
                          </p>

                          <div className="flex flex-wrap gap-1.5">
                            {p.tags.map(t => (
                              <span
                                key={t}
                                className="bg-[#fff0ee] text-[#755d5f] text-[10px] px-2 py-0.5 rounded-full font-medium"
                              >
                                #{t}
                              </span>
                            ))}
                          </div>

                          {/* Social comments / likes block */}
                          <div className="flex items-center gap-4 pt-3 border-t border-[#cac6bc]/15">
                            <button
                              onClick={() => {
                                handleLikePost(p.id);
                                showToast(p.likedByByMe ? "收回您对他的鼓励点赞" : "送出了一个可口美味可颂鼓励赞！🥐");
                              }}
                              className="flex items-center gap-1 group"
                            >
                              <div className="w-7 h-7 flex items-center justify-center select-none active:scale-125 transition-transform shrink-0">
                                <span 
                                  className="material-symbols-outlined text-xl text-strawberry-jam transition-all duration-300"
                                  style={{ fontVariationSettings: p.likedByByMe ? "'FILL' 1" : "'FILL' 0" }}
                                >
                                  bakery_dining
                                </span>
                              </div>
                              <span className="text-xs font-bold font-quicksand text-on-surface-variant">
                                {p.likes}
                              </span>
                            </button>

                            <button
                              onClick={() => {
                                showToast("社区实时吐槽互动通道已随口令加载 💬");
                              }}
                              className="flex items-center gap-1 hover:text-strawberry-jam transition-colors"
                            >
                              <MessageCircle className="w-4 h-4 text-on-surface-variant shrink-0" />
                              <span className="text-xs font-bold font-quicksand text-on-surface-variant">
                                {p.commentsCount}
                              </span>
                            </button>

                            <button
                              onClick={() => {
                                showToast("手作热呼呼的美食卡片已复制好，快发去各大平台炫耀吧！");
                              }}
                              className="flex items-center gap-1 ml-auto text-on-surface-variant hover:text-strawberry-jam transition-colors"
                            >
                              <Share2 className="w-4 h-4 text-on-surface-variant shrink-0" />
                            </button>
                          </div>
                        </div>

                      </article>
                    ))}
                </div>
              </motion.div>
            )}

            {/* TAB: PROFILE MY-SPACE VIEW */}
            {activeTab === "my" && (
              <motion.div
                key="my-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="px-5 pt-3"
              >
                {/* User Header Profile */}
                <section className="flex flex-col items-center justify-center text-center relative py-6 border-b border-[#ffe2dd]/40">
                  <button
                    onClick={() => startEditingProfile()}
                    className="absolute top-2 right-2 p-2 text-on-surface-variant hover:bg-[#fff0ee] rounded-full transition-colors active:scale-95 border border-[#ffe2dd]/20"
                  >
                    <Settings className="w-4 h-4" />
                  </button>

                  <div className="relative mb-3 group cursor-pointer" onClick={() => startEditingProfile()}>
                    <img
                      className="w-24 h-24 rounded-full object-cover border-4 border-strawberry-jam shadow-md"
                      src={userProfile.avatar}
                      alt="user-avatar"
                    />
                    <div className="absolute bottom-0 right-1 bg-honey-glaze w-7 h-7 rounded-full border-2 border-white flex items-center justify-center shadow-sm">
                      <Star className="w-3.5 h-3.5 text-on-surface fill-on-surface" />
                    </div>
                  </div>

                  <div>
                    <h2 className="text-lg font-black text-on-surface">{userProfile.nickname}</h2>
                    <p className="text-[10px] text-on-surface-variant font-bold mt-1 bg-white inline-block px-3 py-1 rounded-full border border-strawberry-jam/25">
                      烘焙等级 : Lvl.4 {userProfile.level}
                    </p>
                    <p className="text-xs text-on-surface-variant tracking-tight max-w-[280px] mx-auto leading-relaxed mt-2.5">
                      {userProfile.bio}
                    </p>
                  </div>
                </section>

                {/* Sub stats row */}
                <section className="grid grid-cols-2 gap-3 mt-4">
                  <div className="bg-white p-4 rounded-xl border border-[#cac6bc]/30 shadow-sm flex flex-col items-center justify-center text-center">
                    <span className="text-xl font-bold font-plus-jakarta text-strawberry-jam">{bookmarks.length}</span>
                    <span className="text-[10px] font-bold text-on-surface-variant">收藏及笔记</span>
                  </div>
                  <div
                    onClick={() => {
                      setShowAchievements(true);
                      showToast("快来领赏您的高光勋章时刻吧！🎉");
                    }}
                    className="bg-white p-4 rounded-xl border border-[#cac6bc]/30 shadow-sm flex flex-col items-center justify-center text-center cursor-pointer hover:bg-baking-primary-container hover:border-transparent transition-colors"
                  >
                    <span className="text-xl font-extrabold font-plus-jakarta text-honey-glaze">Lv.12</span>
                    <span className="text-[10px] font-bold text-on-surface-variant flex items-center gap-1">
                      <span>成就荣誉勋章</span>
                      <ChevronRight className="w-3 h-3 text-[#cac6bc]" />
                    </span>
                  </div>
                </section>

                {/* Achievement progress container bento banner slider */}
                <section
                  onClick={() => setShowAchievements(true)}
                  className="mt-4 relative bg-[#fff8f4] hover:bg-[#fff0ee] rounded-2xl p-5 border border-honey-glaze/30 overflow-hidden cursor-pointer shadow-sm transition-colors"
                >
                  <div className="relative z-10">
                    <h3 className="font-extrabold text-sm text-[#755d5f] flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-honey-glaze animate-bounce" />
                      <span>解锁新成就进行中</span>
                    </h3>
                    <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                      你已经连续烘焙 <b>7</b> 天了！继续保持以获取「面粉魔术师」终极勋章徽章 🥖
                    </p>
                    {/* Tiny slider progression */}
                    <div className="mt-4 w-full h-2.5 bg-white rounded-full overflow-hidden border border-[#ffe2dd]">
                      <div className="h-full bg-honey-glaze w-4/5 rounded-full relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -right-4 -bottom-4 opacity-10 transform scale-150 text-[#8d6e63]">
                    <span className="material-symbols-outlined text-7xl">bakery_dining</span>
                  </div>
                </section>

                {/* Main list menus options action pills */}
                <section className="mt-4 space-y-2 pb-12">
                  <div className="bg-white rounded-xl border border-[#cac6bc]/30 overflow-hidden shadow-sm">
                    
                    {/* Option Item 1 - Favorites Overlay */}
                    <button
                      onClick={() => {
                        setShowFavorites(true);
                        showToast("已开启我的食谱收藏集与日记笔记 📝");
                      }}
                      className="w-full flex items-center justify-between p-4 border-b border-[#ffe2dd]/40 hover:bg-[#fff9f8] transition-colors group text-left"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-baking-secondary-container flex items-center justify-center text-on-secondary-container">
                          <span className="material-symbols-outlined text-sm font-bold text-strawberry-jam">collections_bookmark</span>
                        </div>
                        <span className="text-xs font-bold text-on-surface">我的食谱收藏集</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#cac6bc] group-hover:translate-x-1 transition-transform" />
                    </button>

                    {/* Option Item 2 - History Timeline Overlay */}
                    <button
                      onClick={() => {
                        setShowHistory(true);
                        showToast("正在载入过往烘焙手作温存时刻");
                      }}
                      className="w-full flex items-center justify-between p-4 border-b border-[#ffe2dd]/40 hover:bg-[#fff9f8] transition-colors group text-left"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#fef9e7] flex items-center justify-center text-[#757264]">
                          <History className="w-4 h-4 text-honey-glaze" />
                        </div>
                        <span className="text-xs font-bold text-on-surface">我的烘焙手作历史</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#cac6bc] group-hover:translate-x-1 transition-transform" />
                    </button>

                    {/* NEW Option Item 2.5 - Baking Footprints / Footmap Overlay */}
                    <button
                      onClick={() => {
                        setShowFootprint(true);
                        showToast("正在点亮您的烘焙足迹地图");
                      }}
                      className="w-full flex items-center justify-between p-4 border-b border-[#ffe2dd]/40 hover:bg-[#fff9f8] transition-colors group text-left"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#e3f2fd] flex items-center justify-center text-[#1976d2]">
                          <span className="material-symbols-outlined text-sm">map</span>
                        </div>
                        <span className="text-xs font-bold text-on-surface">我的烘焙足迹</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="px-2 py-0.5 bg-[#1976d2]/15 text-[#1976d2] text-[8px] rounded-full font-bold">
                          已打卡 4 地
                        </span>
                        <ChevronRight className="w-4 h-4 text-[#cac6bc] group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>

                    {/* Option Item 3 - Fridge Refrigerator Overlay */}
                    <button
                      onClick={() => {
                        setShowRefrigerator(true);
                        showToast("食材冰箱已为您除霜点亮，探寻新鲜风味 ❄️🚪");
                      }}
                      className="w-full flex items-center justify-between p-4 border-b border-[#ffe2dd]/40 hover:bg-[#fff9f8] transition-colors group text-left"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#e8f5e9] flex items-center justify-center text-[#2e7d32]">
                          <span className="material-symbols-outlined text-sm animate-pulse">kitchen</span>
                        </div>
                        <span className="text-xs font-bold text-on-surface">食材冰箱管家</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="px-1.5 py-0.5 bg-strawberry-jam text-white text-[8px] rounded-full font-bold">
                          {refrigeratorIngredients.filter(x => x.expireDays <= 3).length}件临过期
                        </span>
                        <ChevronRight className="w-4 h-4 text-[#cac6bc] group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>

                    {/* Option Item 4 */}
                    <button
                      onClick={() => startEditingProfile()}
                      className="w-full flex items-center justify-between p-4 hover:bg-[#fff9f8] transition-colors group text-left"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#ffe9e5] flex items-center justify-center text-[#755d5f]">
                          <Settings className="w-4 h-4 text-strawberry-jam" />
                        </div>
                        <span className="text-xs font-bold text-on-surface">系统及偏好隐私设置</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#cac6bc] group-hover:translate-x-1 transition-transform" />
                    </button>

                  </div>
                </section>
              </motion.div>
            )}

          </AnimatePresence>

        </div>

        {/* --- GLOBAL FLOATING SEARCH OVERLAY PANEL --- */}
        <AnimatePresence>
          {searchActive && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute inset-x-0 top-0 bottom-0 bg-pastry-dots z-99 flex flex-col pt-4 overflow-y-auto no-scrollbar"
            >
              {/* Overlay active Search Bar header */}
              <div className="px-5 flex items-center gap-3 mb-6">
                <div className="relative flex-1 group">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-on-surface-variant">
                    <Search className="w-4 h-4 text-strawberry-jam" />
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      handleSearchSubmit(e.target.value);
                    }}
                    placeholder="搜索草莓、抹茶、面包、马卡龙等..."
                    className="w-full pl-10 pr-10 py-3 bg-white border-2 border-[#ffe2dd] rounded-2xl font-bold text-xs shadow-inner focus:outline-none focus:border-strawberry-jam"
                    autoFocus
                  />
                  {searchQuery && (
                    <button
                      onClick={clearSearch}
                      className="absolute inset-y-0 right-3 flex items-center text-on-surface-variant hover:text-strawberry-jam"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <button
                  onClick={() => {
                    setSearchActive(false);
                    clearSearch();
                  }}
                  className="font-bold text-xs text-on-surface-variant hover:text-[#2b1613] py-2 shrink-0 select-none"
                >
                  取消
                </button>
              </div>

              {/* Body content based on search states */}
              <div className="px-5 pb-16 flex-1 bg-[#fff9f6]/95 backdrop-blur-md rounded-t-[32px] pt-4 border-t border-[#ffe2dd]/40">
                {searchQuery ? (
                  /* Render search query results */
                  <div>
                    <h3 className="font-bold text-xs text-on-surface mb-3 flex items-center justify-between">
                      <span>搜索结果 ({searchFilteredRecipes.length})</span>
                      <Sparkles className="w-3.5 h-3.5 text-honey-glaze fill-honey-glaze animate-spin" />
                    </h3>

                    {searchFilteredRecipes.length > 0 ? (
                      <div className="space-y-3">
                        {searchFilteredRecipes.map(r => (
                          <div
                            key={r.id}
                            onClick={() => {
                              setSelectedRecipe(r);
                              setSearchActive(false);
                            }}
                            className="flex items-center gap-3 bg-white p-3.5 rounded-2xl border border-[#ffe2dd]/70 cursor-pointer hover:shadow-xs active:scale-[0.99] transition-all"
                          >
                            <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-on-surface/5">
                              <img className="w-full h-full object-cover" src={r.image} alt={r.title} />
                            </div>
                            <div className="flex-1">
                              <h4 className="text-xs font-bold text-on-surface">{r.title}</h4>
                              <p className="text-[10px] text-on-surface-variant line-clamp-1 mt-0.5">{r.intro}</p>
                              <div className="flex gap-1.5 mt-2">
                                <span className="bg-[#fff0ee] text-[#E57373] text-[8px] px-2 py-0.5 rounded-full font-bold">
                                  {r.difficulty}
                                </span>
                                <span className="bg-[#fff9e7] text-[#FFB74D] text-[8px] px-2 py-0.5 rounded-full font-bold">
                                  {r.time}
                                </span>
                              </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-[#cac6bc]" />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-16 text-[#7a776e]/70 space-y-3">
                        <span className="material-symbols-outlined text-4xl text-strawberry-jam">bakery_dining</span>
                        <p className="text-xs font-bold text-on-surface-variant">真遗憾，暂未搜寻到相关的独家秘笈</p>
                        <p className="text-[10px] font-medium text-on-surface-variant">可以尝试搜索“蛋糕”、“大可颂”、“抹茶”哦</p>
                      </div>
                    )}
                  </div>
                ) : (
                  /* Render recent histories and featured hot tags bento suggestions */
                  <div className="space-y-6">
                    {/* Recent search items section */}
                    {searchHistory.length > 0 && (
                      <div>
                        <div className="flex justify-between items-center mb-3">
                          <h4 className="text-xs font-extrabold text-on-surface">最近搜索记录</h4>
                          <button
                            onClick={() => {
                              setSearchHistory([]);
                              showToast("最近的历史搜索记录已被一键清空 🧹");
                            }}
                            className="text-on-surface-variant hover:text-strawberry-jam text-[10px] font-bold flex items-center gap-1 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>清空全部</span>
                          </button>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {searchHistory.map((historyStr, idx) => (
                            <div
                              key={idx}
                              onClick={() => {
                                setSearchQuery(historyStr);
                                handleSearchSubmit(historyStr);
                              }}
                              className="flex items-center gap-2 bg-white border border-[#cac6bc]/30 px-3 py-1.5 rounded-full text-xs text-on-surface hover:border-strawberry-jam hover:bg-[#fff9f8] transition-colors cursor-pointer group"
                            >
                              <span>{historyStr}</span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSearchHistory(prev => prev.filter(h => h !== historyStr));
                                }}
                                className="text-[#cac6bc] group-hover:text-strawberry-jam transition-colors focus:outline-none"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Featured search items layout bento */}
                    <div>
                      <h4 className="text-xs font-extrabold text-on-surface mb-3">火爆烘焙推荐</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { title: "抹茶面粉", icon: "eco", color: "bg-matcha-green/20 text-[#2e7d32]" },
                          { title: "熔岩巧克力", icon: "cake", color: "bg-strawberry-jam/20 text-[#ba1a1a]" },
                          { title: "法式乡村欧包", icon: "bakery_dining", color: "bg-tertiary-fixed text-[#524433]" },
                          { title: "少女马卡龙", icon: "cookie", color: "bg-[#fff2f2] text-strawberry-jam" }
                        ].map((hotItem, index) => (
                          <div
                            key={index}
                            onClick={() => {
                              setSearchQuery(hotItem.title);
                              handleSearchSubmit(hotItem.title);
                            }}
                            className="p-4 rounded-xl border border-[#ffe2dd]/70 bg-white flex items-center justify-between cursor-pointer active:scale-98 hover:border-strawberry-jam transition-all group"
                          >
                            <div>
                              <span className="text-xs font-bold text-on-surface block group-hover:text-strawberry-jam transition-colors">
                                {hotItem.title}
                              </span>
                              <span className="text-[9px] text-on-surface-variant mt-0.5 block">今日热门榜上有名</span>
                            </div>
                            <span className={`material-symbols-outlined rounded-full p-1.5 ${hotItem.color}`}>
                              {hotItem.icon}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- GLOBAL FLOATING EDIT PROFILE PANEL --- */}
        <AnimatePresence>
          {showEditProfile && (
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute inset-x-0 top-0 bottom-0 bg-pastry-dots z-99 flex flex-col overflow-y-auto no-scrollbar"
            >
              <header className="sticky top-0 bg-[#fff9f6]/95 backdrop-blur-md z-40 px-5 flex items-center justify-between py-3 border-b-2 border-[#ffd9d4]">
                <button
                  onClick={() => setShowEditProfile(false)}
                  className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#fff0ee] active:scale-90 transition-all text-on-surface"
                >
                  <ArrowLeft className="w-5 h-5 text-[#8d6e63]" />
                </button>
                <div className="flex items-center gap-1.5 justify-center">
                  <DoodleCupcake className="w-5 h-5 text-strawberry-jam animate-pulse" />
                  <h1 className="font-plus-jakarta font-black text-base text-strawberry-jam">编辑烘焙档案</h1>
                </div>
                <button
                  onClick={saveProfileChanges}
                  className="font-bold text-xs bg-strawberry-jam text-white px-5 py-2 rounded-full shadow-sm hover:scale-102 active:scale-95 transition-transform"
                >
                  保存
                </button>
              </header>

              <div className="px-5 py-6 space-y-5">
                {/* Avatar Preview edit block */}
                <div className="flex flex-col items-center gap-2">
                  <div className="relative group">
                    <img
                      className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
                      src={userProfile.avatar}
                      alt="avatar-prev"
                    />
                    <label
                      onClick={() => {
                        const nextAvatars = [
                          "https://lh3.googleusercontent.com/aida-public/AB6AXuBmckpscN2Gz7TAQsb_mWrfYIOkcQ0uePQ4aQn0GPSrMpq3FoLtBMqdXFCtKkMQGCapA35XxkPc51p0IBJnULZyV83UI_eIt8NUq_H7Dw30cXeBZiYr9ttgTtFgd98v26UAS5ZTAQ6HtsYpz6kaLLkGN8RguyHwuv74eHHC2eqHf7WI70mTSVcsLqmZsatVu1Em9HXFMC3Oal8YKr2WbMj8s4leXAIXgN8utTJLZXbeySpEqDFCitqXf0AK_KOQ9jSlr7mNFOyZP9un",
                          "https://lh3.googleusercontent.com/aida-public/AB6AXuBE7O-U5qXMkGmuPrulWtBAPx_uBhUJDqBxXXRIlMeL7broKYP8Yy3PzhBP2WnMNmNveCju-EX9TVaFhXQSh5XWmM0V5XKTtNN_BsWluQyXF6vBSVLaZnpsw7KdmggOdpf2EPJ3RgTwlVpyL7ME_BOWtEb9TW-d0o-MhxJ3PsBSu-r7CgWoOxj42LXNJAiPMaieMw7FfA5CwtlI3PDdy3uwOjOBc945vsCkVFVgWlJ1m8-clZVDz2NNVNzM3FiUhz7T-W8KagM5Jg8F",
                          "https://lh3.googleusercontent.com/aida-public/AB6AXuAQVCYIOg-qG_eFsl9g3bO1jOmpnYqzaxP_RiUhw7dkRW2TEQEdBTKqSb6AsiAV2JiEFBEPgI3uUYp7XaZ5zHN4-likoaxM8bshIjXC02HG86xK1iEjo0_JD82_8Hr3ly3zejk0SMYb1j9xxYCroVRJBrTeq3BYzuGWIF1ol47NosUJ6LdoYgsIAxFjPTL54_BVWUU_DznYQjgZRQHQOUFtdGDfLbLveOvwVq-JkRYSwupg5fOZ4rB9XVVjf7-J6FPjVUEQ2Riuu073"
                        ];
                        const current = nextAvatars.indexOf(userProfile.avatar);
                        const next = nextAvatars[(current + 1) % nextAvatars.length];
                        setUserProfile(prev => ({ ...prev, avatar: next }));
                        showToast("已成功为您在云端切换精美手作头像哦");
                      }}
                      className="absolute bottom-0 right-0 bg-honey-glaze text-on-surface w-8 h-8 rounded-full border-2 border-white flex items-center justify-center cursor-pointer shadow-md hover:bg-strawberry-jam transition-colors active:scale-90"
                    >
                      <Camera className="w-4 h-4 text-[#2b1613]" />
                    </label>
                  </div>
                  <span className="text-[10px] text-on-surface-variant font-bold mt-1">点击照相机切换精美手作头像</span>
                </div>

                {/* Nickname */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="edit-name" className="text-xs font-bold text-on-surface">昵称</label>
                  <input
                    id="edit-name"
                    type="text"
                    value={editNickname}
                    onChange={(e) => setEditNickname(e.target.value)}
                    className="w-full bg-white border-2 border-[#ffe2dd] focus:border-strawberry-jam focus:ring-0 rounded-xl px-4 py-3 text-xs font-extrabold"
                  />
                </div>

                {/* Bio text */}
                <div className="flex flex-col gap-1">
                  <label htmlFor="edit-bio" className="text-xs font-bold text-on-surface">简介</label>
                  <textarea
                    id="edit-bio"
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    className="w-full bg-white border-2 border-[#ffe2dd] focus:border-strawberry-jam focus:ring-0 rounded-xl px-4 py-3 text-xs leading-relaxed font-semibold resize-none"
                    rows={3}
                  />
                  <div className="flex justify-end">
                    <span className="text-[10px] text-on-surface-variant font-medium">
                      {editBio.length}/100 字符限制
                    </span>
                  </div>
                </div>

                {/* Baking Level Selection Row */}
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-on-surface mb-1">烘焙等级</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["新手小苗", "资深面点师", "烘焙大师"] as const).map(lvl => (
                      <button
                        key={lvl}
                        onClick={() => setEditLevel(lvl)}
                        type="button"
                        className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${
                          editLevel === lvl
                            ? "bg-[#fff0ee] border-strawberry-jam text-[#755d5f]"
                            : "bg-white border-[#fff8f6] text-on-surface-variant"
                        }`}
                      >
                        <span className="material-symbols-outlined text-base">
                          {lvl === "新手小苗" ? "egg" : lvl === "资深面点师" ? "bakery_dining" : "workspace_premium"}
                        </span>
                        <span className="text-[9px] font-bold">{lvl}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Privacy Options sliders */}
                <div className="bg-white/50 border border-[#cac6bc]/30 rounded-2xl p-4 flex flex-col gap-3">
                  <h3 className="text-xs font-bold text-[#70585b] px-1">隐私偏好设定</h3>

                  <div className="flex items-center justify-between px-1">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-on-surface">公开我的主页</span>
                      <span className="text-[9px] text-on-surface-variant">让更多人发现你的美味日记</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditPublicProfile(!editPublicProfile)}
                      className={`w-11 h-6 rounded-full transition-colors relative ${
                        editPublicProfile ? "bg-strawberry-jam" : "bg-[#cac6bc]"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all shadow-sm ${
                          editPublicProfile ? "left-5.5" : "left-0.5"
                        }`}
                      />
                    </button>
                  </div>

                  <div className="h-px bg-[#cac6bc]/20" />

                  <div className="flex items-center justify-between px-1">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-on-surface">接受同好互动通知</span>
                      <span className="text-[9px] text-on-surface-variant">有同好关注时提醒我</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditNotifications(!editNotifications)}
                      className={`w-11 h-6 rounded-full transition-colors relative ${
                        editNotifications ? "bg-strawberry-jam" : "bg-[#cac6bc]"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all shadow-sm ${
                          editNotifications ? "left-5.5" : "left-0.5"
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Security and log outs links list */}
                <div className="space-y-2 pt-2">
                  <button
                    onClick={() => showToast("已绑定安全邮箱: shouou0408@gmail.com")}
                    className="w-full flex items-center justify-between p-3.5 bg-white rounded-xl border border-[#ffe2dd]/70 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-on-surface-variant" />
                      <span className="text-xs font-bold text-on-surface">账号与绑定管理</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#cac6bc]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      showToast("您的烘焙账号状态极度安全 🛡️");
                    }}
                    className="w-full flex items-center justify-between p-3.5 bg-white rounded-xl border border-[#ffe2dd]/70 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <Shield className="w-4 h-4 text-on-surface-variant" />
                      <span className="text-xs font-bold text-on-surface">安全中心保护策略</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#cac6bc]" />
                  </button>
                </div>

                <div className="text-center pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      showToast("退出登录成功，再次进入自动免登 🚪");
                      setShowEditProfile(false);
                    }}
                    className="text-xs font-semibold text-strawberry-jam hover:underline py-2"
                  >
                    退出登录
                  </button>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- GLOBAL BOTTOM PRIMARY APP NAVIGATION RAILS --- */}
        {!(showFavorites || showHistory || showFootprint || showRefrigerator || showEditProfile || showAchievements || showTodayDessert || showFlourDetail || selectedRecipe || searchActive) && (
          <nav className="absolute bottom-0 left-0 right-0 h-20 bg-[#fffdfb]/95 backdrop-blur-md border-t-2 border-[#ffe8e5] px-5 flex justify-between items-center z-40 select-none pb-4 shadow-[0_-6px_22px_rgba(117,93,95,0.08)]">
            
            <button
              onClick={() => {
                setActiveTab("home");
                clearSearch();
                playBakingSound("crisp");
              }}
              className={`flex flex-col items-center gap-1 flex-1 transition-all hover:scale-[1.08] active:scale-90 duration-200 cursor-pointer ${
                activeTab === "home" ? "text-strawberry-jam font-black" : "text-on-surface-variant hover:text-[#2b1613]"
              }`}
            >
              <span className={`material-symbols-outlined text-2xl ${activeTab === "home" ? "fill-strawberry-jam animate-pulse text-strawberry-jam" : ""}`}>
                home
              </span>
              <span className="text-[10px] font-bold">首页</span>
            </button>
   
            <button
              onClick={() => {
                setActiveTab("category");
                setRecipeCategoryFilter("全部");
                playBakingSound("puffy");
              }}
              className={`flex flex-col items-center gap-1 flex-1 transition-all hover:scale-[1.08] active:scale-90 duration-200 cursor-pointer ${
                activeTab === "category" ? "text-[#e57373] font-black" : "text-on-surface-variant hover:text-[#2b1613]"
              }`}
            >
              <span className={`material-symbols-outlined text-2xl ${activeTab === "category" ? "fill-strawberry-jam animate-pulse text-strawberry-jam" : ""}`}>
                grid_view
              </span>
              <span className="text-[10px] font-bold">分类</span>
            </button>
   
            {/* Core floating creation post and bake circle FAB */}
            <button
              onClick={() => {
                setActiveTab("publish");
                playBakingSound("ding");
              }}
              className="w-14 h-14 rounded-full bg-[#e57373] hover:bg-[#ff8e9e] text-white flex items-center justify-center -mt-8 shadow-bubble-md active:scale-90 hover:scale-[1.12] transition-all hover:shadow-bubble-lg relative shrink-0 border-4 border-white animate-cute-jitter cursor-pointer"
              title="发布"
            >
              <Plus className="w-6 h-6 text-white stroke-[3.5]" />
            </button>
   
            <button
              onClick={() => {
                setActiveTab("community");
                playBakingSound("sweet");
              }}
              className={`flex flex-col items-center gap-1 flex-1 transition-all hover:scale-[1.08] active:scale-90 duration-200 cursor-pointer ${
                activeTab === "community" ? "text-[#e57373] font-black" : "text-on-surface-variant hover:text-[#2b1613]"
              }`}
            >
              <span className={`material-symbols-outlined text-2xl ${activeTab === "community" ? "fill-strawberry-jam animate-pulse text-strawberry-jam" : ""}`}>
                group
              </span>
              <span className="text-[10px] font-bold">社区</span>
            </button>
   
            <button
              onClick={() => {
                setActiveTab("my");
                playBakingSound("rustle");
              }}
              className={`flex flex-col items-center gap-1 flex-1 transition-all hover:scale-[1.08] active:scale-90 duration-200 cursor-pointer ${
                activeTab === "my" ? "text-[#e57373] font-black" : "text-on-surface-variant hover:text-[#2b1613]"
              }`}
            >
              <span className={`material-symbols-outlined text-2xl ${activeTab === "my" ? "fill-strawberry-jam animate-pulse text-strawberry-jam" : ""}`}>
                person
              </span>
              <span className="text-[10px] font-bold">我的</span>
            </button>
   
          </nav>
        )}

      </div>

    </div>
  );
}
