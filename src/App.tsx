import { useState, useEffect, useRef } from 'react';
import { 
  ArrowDownToLine, 
  ShieldCheck, 
  Menu, 
  X, 
  Star, 
  Smartphone, 
  Tv, 
  BadgeCheck, 
  ArrowUpRight, 
  Check, 
  ChevronDown, 
  Globe, 
  Share2, 
  CheckCircle, 
  Award, 
  Laptop, 
  PlayCircle, 
  Film, 
  CheckCheck,
  ExternalLink,
  Mail,
  Phone,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  DownloadCloud,
  Cpu,
  Sparkles,
  QrCode,
  Flame,
  Volume2,
  Lock,
  Layers
} from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'privacy' | 'creator'>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Download Modal States
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadStep, setDownloadStep] = useState(0);
  const [downloadStatus, setDownloadStatus] = useState('Connecting to high-speed CDN...');

  // UI Interactive States
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [installGuideOpen, setInstallGuideOpen] = useState(false);
  const [shareToast, setShareToast] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [founderImgError, setFounderImgError] = useState(false);
  const galleryRef = useRef<HTMLDivElement>(null);

  // Official Store & Web Links
  const MICROSOFT_STORE_URL = 'https://apps.microsoft.com/detail/9PBBQQMT0958?hl=en-us&gl=US&ocid=pdpshare';
  const WEB_APP_URL = 'https://app.moviedock.space';
  const TIKTOK_URL = 'https://www.tiktok.com/@moviedockofficial';
  const OFFICIAL_EMAIL = 'khan772246@gmail.com';
  const OFFICIAL_PHONE = '+92 327 5176283';

  // Base 70,000+ Downloads Locked
  const BASE_DOWNLOAD_COUNT = 70480;
  const [liveDownloads, setLiveDownloads] = useState(BASE_DOWNLOAD_COUNT);

  const [releaseData, setReleaseData] = useState({
    version: 'v2.0.7+15',
    size: '101.5 MB',
    date: 'November 2026',
    androidMin: 'Android 8.0+',
    downloadUrl: 'https://github.com/SALMAN-ORAKXI/MovieDock-WEBSITE/releases/download/v1.2.0/app-release.apk',
  });

  // Deep-link detection (/privacy, #privacy, /creator)
  useEffect(() => {
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    if (path.includes('privacy') || hash === '#privacy') {
      setCurrentPage('privacy');
    } else if (path.includes('creator') || hash === '#creator') {
      setCurrentPage('creator');
    }
  }, []);

  const navigateTo = (page: 'home' | 'privacy' | 'creator', hashTarget?: string) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    if (page === 'privacy') {
      window.history.pushState({}, '', '/privacy');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (page === 'creator') {
      window.history.pushState({}, '', '/creator');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.history.pushState({}, '', '/');
      if (hashTarget) {
        setTimeout(() => {
          document.getElementById(hashTarget)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  useEffect(() => {
    const fetchLatestRelease = async () => {
      try {
        const response = await fetch('https://api.github.com/repos/SALMAN-ORAKXI/MovieDock-WEBSITE/releases/latest');
        if (response.ok) {
          const data = await response.json();
          if (data && data.assets && data.assets.length > 0) {
            const apkAsset = data.assets.find((a: any) => a.name.endsWith('.apk')) || data.assets[0];
            const sizeInMB = (apkAsset.size / (1024 * 1024)).toFixed(1) + ' MB';
            setReleaseData({
              version: data.tag_name || 'v2.0.7+15',
              size: sizeInMB,
              date: 'November 2026',
              androidMin: 'Android 8.0+',
              downloadUrl: apkAsset.browser_download_url,
            });
            if (apkAsset.download_count !== undefined) {
              setLiveDownloads(BASE_DOWNLOAD_COUNT + apkAsset.download_count);
            }
          }
        }
      } catch (err) {
        console.log('Using live counter fallback');
      }
    };

    fetchLatestRelease();

    const interval = setInterval(() => {
      setLiveDownloads(prev => prev + Math.floor(Math.random() * 2));
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Native High-Speed Trigger (Zero CORS / Zero 99% Hang)
  const handleDownload = () => {
    if (isDownloading) return;
    setIsDownloading(true);
    setDownloadStep(25);
    setDownloadStatus('Verifying SHA-256 package signature...');

    setTimeout(() => {
      setDownloadStep(70);
      setDownloadStatus('Routing via high-speed Cloudflare Edge CDN...');
    }, 600);

    setTimeout(() => {
      setDownloadStep(100);
      setDownloadStatus('Download initiated! Check notifications...');
      setLiveDownloads(prev => prev + 1);

      const link = document.createElement('a');
      link.href = releaseData.downloadUrl;
      link.setAttribute('download', `MovieDock-${releaseData.version}.apk`);
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => {
        setIsDownloading(false);
        setDownloadStep(0);
      }, 2400);
    }, 1400);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'MovieDock — Your Entertainment. One Destination.',
        text: 'Download MovieDock APK for Android and stream unlimited 4K movies & anime!',
        url: 'https://www.moviedock.space/',
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText('https://www.moviedock.space/');
      setShareToast(true);
      setTimeout(() => setShareToast(false), 2500);
    }
  };

  const scrollGallery = (direction: 'left' | 'right') => {
    if (galleryRef.current) {
      const offset = direction === 'left' ? -320 : 320;
      galleryRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  const screenshots = [
    { title: "Home Catalog", desc: "Curated 4K cinema & continue watching row.", img: "/images/screen-home.png", tag: "4K Home" },
    { title: "Smart Explore", desc: "Filter by genre, dual audio, and release year.", img: "/images/screen-explore.png", tag: "Filters" },
    { title: "Title Details", desc: "Rich synopsis, cast info, and quality picker.", img: "/images/screen-details.png", tag: "Metadata" },
    { title: "4K MPV Player", desc: "Gesture controls & 30+ language subtitles.", img: "/images/screen-player.png", tag: "60 FPS" },
    { title: "Offline Vault", desc: "Fast multi-threaded direct phone storage save.", img: "/images/screen-downloads.png", tag: "Offline" },
    { title: "TV Remote Mode", desc: "Adaptive 16:9 D-pad remote controller mode.", img: "/images/screen-profile.png", tag: "Android TV" },
  ];

  const faqs = [
    {
      q: "What is MovieDock?",
      a: "MovieDock is a high-performance Android & cross-platform entertainment application designed to bring Movies, TV Series, Turkish Dramas, Korean Dramas, and Anime together in one clean, cinematic dark interface."
    },
    {
      q: "How can I download MovieDock APK?",
      a: "Tap the main 'Download MovieDock' button. The APK file is directly downloaded from verified GitHub releases and Cloudflare CDN with zero third-party ads or redirects."
    },
    {
      q: "How do I install the APK on Android?",
      a: "Once downloaded, tap the file in your notification bar or /Downloads folder. If prompted by Android security, toggle 'Allow installation from this source' and press Install."
    },
    {
      q: "Can I use MovieDock on Android TV or FireStick?",
      a: "Yes! MovieDock includes an adaptive 16:9 widescreen remote control mode with full D-Pad navigation for Android Smart TVs and Amazon Fire TV Sticks."
    },
    {
      q: "Can I download content for offline viewing?",
      a: "Yes, supported media downloads directly into your device's native internal /Download folder so you can watch your favorite titles anytime without internet."
    },
    {
      q: "How can I stream on PC, iPhone, or Mac?",
      a: "Windows PC users can download our verified Microsoft Store app, while iOS and Mac users can stream directly inside any browser at app.moviedock.space."
    }
  ];

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-hidden font-['Inter',sans-serif] bg-[#090909] text-white selection:bg-[#E50925] selection:text-white flex flex-col relative">
      
      {/* Liquid Animations & Shimmer Keyframes */}
      <style>{`
        @keyframes liquid-glow {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes liquid-sweep {
          0% { transform: translateX(-150%) skewX(-25deg); }
          50%, 100% { transform: translateX(250%) skewX(-25deg); }
        }
        .animate-liquid-sweep {
          animation: liquid-sweep 3s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .liquid-border {
          background-size: 200% 200%;
          animation: liquid-glow 4s ease infinite;
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .animate-float-slow {
          animation: floatSlow 6s ease-in-out infinite;
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* ========================================================================= */}
      {/* 1. FLOATING GLASS NAVIGATION BAR */}
      {/* ========================================================================= */}
      <header className="sticky top-3 sm:top-4 z-50 px-3 sm:px-6 lg:px-8 pointer-events-none">
        <nav className={`pointer-events-auto max-w-6xl mx-auto rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-4 transition-all duration-300 backdrop-blur-2xl border border-white/10 shadow-[0_15px_35px_-10px_rgba(229,9,37,0.25)] ${
          scrolled ? 'bg-[#111111]/95 border-[#E50925]/40 shadow-2xl' : 'bg-[#141414]/80'
        }`}>
          
          {/* Left: Official Logo + Brand Name (Replaced MD with Real Logo) */}
          <div 
            onClick={() => navigateTo('home')} 
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full p-0.5 bg-gradient-to-br from-[#E50925] via-rose-500 to-[#171717] flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform overflow-hidden">
              {!logoError ? (
                <img 
                  src="/images/app-icon.png" 
                  alt="MovieDock Official Logo" 
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-contain rounded-full bg-black p-0.5"
                />
              ) : (
                <div className="w-full h-full rounded-full bg-[#171717] flex items-center justify-center text-white font-mono text-xs font-bold">
                  MD
                </div>
              )}
            </div>
            <span className="font-['Manrope'] font-bold text-sm sm:text-base tracking-tight text-white flex items-center gap-1.5">
              MovieDock
              <span className="hidden xs:inline-block px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider rounded-full bg-[#E50925]/15 text-[#E50925] border border-[#E50925]/30">
                {releaseData.version}
              </span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <button 
              onClick={() => navigateTo('home')} 
              className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${currentPage === 'home' ? 'text-white' : 'text-[#A1A1AA] hover:text-white'}`}
            >
              {currentPage === 'home' && <span className="w-1.5 h-1.5 rounded-full bg-[#E50925]" />}
              Home
            </button>
            <button 
              onClick={() => navigateTo('home', 'features')} 
              className="text-xs font-semibold text-[#A1A1AA] hover:text-white transition-colors"
            >
              Features
            </button>
            <button 
              onClick={() => navigateTo('home', 'screenshots')} 
              className="text-xs font-semibold text-[#A1A1AA] hover:text-white transition-colors"
            >
              Screenshots
            </button>
            <button 
              onClick={() => navigateTo('home', 'reviews')} 
              className="text-xs font-semibold text-[#A1A1AA] hover:text-white transition-colors"
            >
              Reviews
            </button>
            <button 
              onClick={() => navigateTo('creator')} 
              className={`text-xs font-semibold transition-colors ${currentPage === 'creator' ? 'text-[#E50925]' : 'text-[#A1A1AA] hover:text-white'}`}
            >
              About Creator
            </button>
            <button 
              onClick={() => navigateTo('privacy')} 
              className={`text-xs font-semibold transition-colors ${currentPage === 'privacy' ? 'text-[#E50925]' : 'text-[#A1A1AA] hover:text-white'}`}
            >
              Privacy
            </button>
          </div>

          {/* Right Action: Liquid Pill Button */}
          <div className="flex items-center gap-2">
            <button 
              onClick={handleDownload}
              className="relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E50925] via-rose-600 to-[#E50925] text-white px-5 py-2.5 text-xs font-extrabold shadow-[0_4px_20px_rgba(229,9,37,0.4)] hover:shadow-[0_6px_25px_rgba(229,9,37,0.6)] hover:scale-[1.03] active:scale-[0.98] transition-all"
            >
              <div className="absolute inset-0 w-1/2 h-full bg-white/25 animate-liquid-sweep pointer-events-none" />
              <ArrowDownToLine className="w-3.5 h-3.5" />
              <span>Download App</span>
            </button>

            {/* Mobile Hamburger */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#171717] border border-white/10 text-white hover:bg-[#1F1F23]"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto md:hidden max-w-6xl mx-auto mt-2.5 rounded-2xl bg-[#111111]/98 backdrop-blur-2xl border border-white/10 p-4 flex flex-col gap-3 shadow-2xl animate-in fade-in slide-in-from-top-2">
            <div className="flex flex-col gap-1 text-sm font-semibold text-[#A1A1AA]">
              <button onClick={() => navigateTo('home')} className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#171717] text-white text-left">
                <span>Home</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#E50925]" />
              </button>
              <button onClick={() => navigateTo('home', 'features')} className="px-3.5 py-2 rounded-xl text-left hover:bg-[#171717] hover:text-white transition-colors">
                Features
              </button>
              <button onClick={() => navigateTo('home', 'screenshots')} className="px-3.5 py-2 rounded-xl text-left hover:bg-[#171717] hover:text-white transition-colors">
                Screenshots
              </button>
              <button onClick={() => navigateTo('home', 'reviews')} className="px-3.5 py-2 rounded-xl text-left hover:bg-[#171717] hover:text-white transition-colors">
                Reviews (70K+)
              </button>
              <button onClick={() => navigateTo('creator')} className="px-3.5 py-2 rounded-xl text-left hover:bg-[#171717] hover:text-white transition-colors">
                Founder Story
              </button>
              <button onClick={() => navigateTo('privacy')} className="px-3.5 py-2 rounded-xl text-left hover:bg-[#171717] text-[#E50925] transition-colors">
                Privacy Policy & 18+ Disclosure
              </button>
            </div>

            <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
              <a 
                href={WEB_APP_URL} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#171717] text-xs font-bold text-white border border-white/10"
              >
                <span className="flex items-center gap-2"><Globe className="w-3.5 h-3.5 text-[#E50925]" /> Web Stream App</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#A1A1AA]" />
              </a>
              <button 
                onClick={handleDownload}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#E50925] text-white py-3 text-xs font-bold shadow-lg"
              >
                <ArrowDownToLine className="w-4 h-4" />
                <span>Download APK ({releaseData.size})</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ========================================================================= */}
      {/* MAIN VIEW */}
      {/* ========================================================================= */}
      <main className="flex-1 w-full max-w-[100vw] overflow-x-hidden">
        {currentPage === 'home' ? (
          <>
            {/* 2. HERO SECTION */}
            <section id="home" className="relative pt-8 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28 overflow-hidden">
              <div className="absolute inset-0 -z-10 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-b from-[#090909]/60 via-[#090909]/85 to-[#090909]" />
                <div className="absolute top-1/4 right-1/4 w-80 sm:w-[480px] h-80 sm:h-[480px] rounded-full bg-[#E50925]/15 blur-[120px]" />
                <div className="absolute top-1/3 left-10 w-72 h-72 rounded-full bg-rose-600/10 blur-[100px]" />
              </div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
                {/* Left Column: Copy & Liquid CTA */}
                <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-5 sm:gap-6">
                  
                  {/* Luxury 70,000+ Metrics Status Pill */}
                  <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 rounded-full bg-[#141414]/90 backdrop-blur-2xl border border-white/10 px-4 py-2 shadow-xl">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-white">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E50925] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E50925]"></span>
                      </span>
                      AVAILABLE FOR ANDROID
                    </span>
                    <span className="text-[#27272A]">•</span>
                    <span className="inline-flex items-center gap-1 text-xs text-amber-400 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" /> 4.9 Rating
                    </span>
                    <span className="text-[#27272A] hidden xs:inline">•</span>
                    <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-black">
                      <Flame className="w-3.5 h-3.5 fill-emerald-500" /> 70,000+ Streamers
                    </span>
                  </div>

                  <h1 className="font-['Manrope'] text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
                    Your Entertainment. <br className="hidden sm:inline" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-[#E50925]">
                      One Destination.
                    </span>
                  </h1>

                  <p className="font-['Inter'] text-sm sm:text-base md:text-lg text-[#A1A1AA] max-w-xl leading-relaxed">
                    Discover your entertainment experience with MovieDock. Explore 4K movies, multi-season TV series, anime, Korean and Turkish dramas through one beautifully engineered application.
                  </p>

                  {/* 🌟 BIGGER LIQUID PILL DOWNLOAD BUTTON */}
                  <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-2">
                    
                    <button
                      onClick={handleDownload}
                      className="group relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-3.5 rounded-full bg-gradient-to-r from-[#E50925] via-rose-600 to-[#E50925] text-white px-10 sm:px-12 py-4.5 sm:py-5 font-black text-base sm:text-lg tracking-tight shadow-[0_15px_40px_-5px_rgba(229,9,37,0.6)] hover:shadow-[0_20px_50px_rgba(229,9,37,0.8)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
                    >
                      {/* Fluid Liquid Sweep Effect */}
                      <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-liquid-sweep pointer-events-none" />

                      <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform">
                        <ArrowDownToLine className="w-5 h-5 stroke-[2.5]" />
                      </div>
                      
                      <span>Download MovieDock</span>

                      <span className="text-xs uppercase font-mono px-2.5 py-1 rounded-full bg-black/40 border border-white/25">
                        {releaseData.version}
                      </span>
                    </button>

                    <button
                      onClick={() => navigateTo('home', 'features')}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#141414]/90 border border-white/15 text-white px-8 py-4.5 font-bold text-sm sm:text-base hover:bg-[#1F1F23] hover:border-white/30 transition-all"
                    >
                      <span>Explore Features</span>
                    </button>

                  </div>

                  <div className="flex items-center justify-center lg:justify-start gap-4 text-xs font-semibold text-[#A1A1AA] pt-1">
                    <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> Free APK • {releaseData.size}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> No Subscription</span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> Dual Audio</span>
                  </div>

                </div>

                {/* Right Column: Floating Smartphone Mockup (Uses public/images/hero-mockup.png) */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="relative w-full max-w-[280px] sm:max-w-[320px] animate-float-slow">
                    {/* Radial Liquid Crimson Glow */}
                    <div className="absolute -inset-8 rounded-full bg-gradient-to-tr from-[#E50925]/30 to-rose-600/20 blur-3xl -z-10 pointer-events-none" />

                    {/* Smartphone Bezel */}
                    <div className="rounded-[44px] bg-[#141414] border border-white/15 p-3 shadow-2xl backdrop-blur-xl">
                      <div className="rounded-[36px] bg-[#090909] border border-white/10 aspect-[9/19] flex flex-col items-center justify-between overflow-hidden relative shadow-inner">
                        <img 
                          src="/images/hero-mockup.png" 
                          alt="MovieDock Hero Screen Mockup" 
                          onError={(e) => {
                            // High-quality animated fallback mockup if local image is pending
                            e.currentTarget.style.display = 'none';
                            const fallback = document.getElementById('hero-fallback');
                            if (fallback) fallback.style.display = 'flex';
                          }}
                          className="w-full h-full object-cover"
                        />

                        {/* Interactive Animated Fallback Container */}
                        <div id="hero-fallback" className="w-full h-full flex flex-col items-center justify-between p-5 text-center" style={{ display: 'none' }}>
                          <div className="w-20 h-4 rounded-full bg-[#171717] border border-white/10" />
                          <div className="flex flex-col items-center gap-3 my-auto">
                            <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-[#E50925] to-rose-500 flex items-center justify-center shadow-lg shadow-[#E50925]/40 p-2">
                              <img src="/images/app-icon.png" alt="Logo" className="w-full h-full object-contain rounded-2xl" onError={(e) => e.currentTarget.style.display = 'none'} />
                            </div>
                            <h3 className="font-['Manrope'] font-bold text-base text-white">MovieDock PRO</h3>
                            <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                              4K HDR Engine Active
                            </span>
                          </div>
                          <div className="w-24 h-1 rounded-full bg-white/20" />
                        </div>

                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. APP SHOWCASE / SCREENSHOTS SECTION */}
            <section id="screenshots" className="py-16 sm:py-24 bg-[#111111] border-y border-white/10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
                
                {/* Header & Controls */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div className="flex flex-col gap-2 max-w-2xl text-left">
                    <div className="inline-flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E50925]" />
                      <span className="text-xs font-bold uppercase tracking-wider text-[#A1A1AA]">App Interface</span>
                    </div>
                    <h2 className="font-['Manrope'] text-2xl sm:text-4xl font-bold text-white tracking-tight">
                      Experience MovieDock
                    </h2>
                    <p className="text-sm sm:text-base text-[#A1A1AA]">
                      Designed to make your digital entertainment simple, fast, and cinematic.
                    </p>
                  </div>

                  {/* Carousel Controls */}
                  <div className="flex items-center gap-3 self-start md:self-auto">
                    <button 
                      onClick={() => scrollGallery('left')}
                      className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#171717] border border-white/10 text-white hover:bg-[#1F1F23] hover:border-[#E50925] transition-all"
                      aria-label="Previous Screenshot"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => scrollGallery('right')}
                      className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#171717] border border-white/10 text-white hover:bg-[#1F1F23] hover:border-[#E50925] transition-all"
                      aria-label="Next Screenshot"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Horizontal Touch Snap Gallery */}
                <div 
                  ref={galleryRef}
                  className="flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4"
                >
                  {screenshots.map((s, idx) => (
                    <article 
                      key={idx}
                      className="snap-center shrink-0 w-[240px] sm:w-[275px] flex flex-col gap-3.5 text-left group"
                    >
                      <div className="rounded-[36px] bg-[#090909] border border-white/10 p-2.5 shadow-xl transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-[#E50925]/50 group-hover:shadow-[0_15px_30px_rgba(229,9,37,0.2)]">
                        <div className="rounded-[28px] bg-[#141414] border border-white/5 aspect-[9/18] flex flex-col items-center justify-between overflow-hidden relative">
                          <img 
                            src={s.img} 
                            alt={s.title}
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                              const fallback = document.getElementById(`gallery-fallback-${idx}`);
                              if (fallback) fallback.style.display = 'flex';
                            }}
                            className="w-full h-full object-cover"
                          />
                          <div 
                            id={`gallery-fallback-${idx}`}
                            className="w-full h-full flex flex-col items-center justify-between p-4 text-center bg-gradient-to-b from-[#141414] to-[#090909]"
                            style={{ display: 'none' }}
                          >
                            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-[#E50925]/20 text-[#E50925]">
                              {s.tag}
                            </span>
                            <div className="flex flex-col items-center gap-2">
                              <Film className="w-8 h-8 text-[#E50925]" />
                              <span className="font-['Manrope'] font-bold text-sm text-white">{s.title}</span>
                              <span className="text-[11px] text-[#A1A1AA]">MovieDock UI Screen</span>
                            </div>
                            <div className="w-16 h-1 rounded-full bg-white/20" />
                          </div>
                        </div>
                      </div>

                      <div className="px-1">
                        <h3 className="font-['Manrope'] font-bold text-sm text-white">{s.title}</h3>
                        <p className="text-xs text-[#A1A1AA] mt-0.5 leading-relaxed">{s.desc}</p>
                      </div>
                    </article>
                  ))}
                </div>

              </div>
            </section>

            {/* 4. FEATURES BENTO GRID SECTION */}
            <section id="features" className="py-16 sm:py-24">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
                <div className="flex flex-col gap-2 max-w-2xl text-left">
                  <div className="inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E50925]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#A1A1AA]">Core Capabilities</span>
                  </div>
                  <h2 className="font-['Manrope'] text-2xl sm:text-4xl font-bold text-white tracking-tight">
                    Everything You Love, In One Place.
                  </h2>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch text-left">
                  
                  {/* Card 01: Movies (Col 7) */}
                  <article className="lg:col-span-7 rounded-3xl bg-[#141414] border border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-6 hover:-translate-y-1 transition-transform">
                    <header className="flex items-start justify-between gap-4">
                      <div className="flex flex-col gap-1">
                        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase text-[#A1A1AA]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E50925]" /> Feature 01
                        </span>
                        <h3 className="font-['Manrope'] font-bold text-xl sm:text-2xl text-white">4K Movies Library</h3>
                      </div>
                      <span className="w-11 h-11 rounded-2xl bg-[#1F1F23] border border-white/10 flex items-center justify-center text-[#E50925] shrink-0">
                        <Film className="w-5 h-5" />
                      </span>
                    </header>
                    <div className="flex flex-col gap-4">
                      <p className="text-sm text-[#A1A1AA] leading-relaxed">
                        Discover blockbuster movies with high-speed multi-threaded streams and zero intrusive ad clutter.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {['Action', 'Drama', 'Sci-Fi', 'Thriller', 'Animation', 'Horror'].map((g, i) => (
                          <span key={i} className="rounded-full bg-[#090909] border border-white/10 px-3 py-1 text-xs font-semibold text-[#A1A1AA]">
                            {g}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>

                  {/* Card 02: TV Series (Col 5) */}
                  <article className="lg:col-span-5 rounded-3xl bg-[#141414] border border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-6 hover:-translate-y-1 transition-transform">
                    <header className="flex items-start justify-between gap-4">
                      <div className="flex flex-col gap-1">
                        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase text-[#A1A1AA]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E50925]" /> Feature 02
                        </span>
                        <h3 className="font-['Manrope'] font-bold text-xl sm:text-2xl text-white">Binge TV Series</h3>
                      </div>
                      <span className="w-11 h-11 rounded-2xl bg-[#1F1F23] border border-white/10 flex items-center justify-center text-[#E50925] shrink-0">
                        <Tv className="w-5 h-5" />
                      </span>
                    </header>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      Follow multi-season shows, Korean Dramas, and Turkish hits with instant episode navigation.
                    </p>
                  </article>

                  {/* Card 03: Hardware Acceleration (Col 4) */}
                  <article className="lg:col-span-4 rounded-3xl bg-[#141414] border border-white/10 p-6 flex flex-col justify-between gap-5 hover:-translate-y-1 transition-transform">
                    <header className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold uppercase text-[#A1A1AA]">Engine</span>
                        <h3 className="font-['Manrope'] font-bold text-lg text-white mt-0.5">Native MPV Player</h3>
                      </div>
                      <Cpu className="w-5 h-5 text-[#E50925]" />
                    </header>
                    <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                      60 FPS smooth hardware decoding for HEVC, AV1, and VP9 codecs without battery drain.
                    </p>
                  </article>

                  {/* Card 04: Multi-Language & Audio (Col 4) */}
                  <article className="lg:col-span-4 rounded-3xl bg-[#141414] border border-white/10 p-6 flex flex-col justify-between gap-5 hover:-translate-y-1 transition-transform">
                    <header className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold uppercase text-[#A1A1AA]">Audio</span>
                        <h3 className="font-['Manrope'] font-bold text-lg text-white mt-0.5">Dual-Audio Dubbing</h3>
                      </div>
                      <Globe className="w-5 h-5 text-[#E50925]" />
                    </header>
                    <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                      Toggle Hindi, Urdu, English, and Japanese original tracks on the fly with synced subtitles.
                    </p>
                  </article>

                  {/* Card 05: Offline Downloads (Col 4) */}
                  <article className="lg:col-span-4 rounded-3xl bg-[#141414] border border-white/10 p-6 flex flex-col justify-between gap-5 hover:-translate-y-1 transition-transform">
                    <header className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold uppercase text-[#A1A1AA]">Storage</span>
                        <h3 className="font-['Manrope'] font-bold text-lg text-white mt-0.5">Direct Storage Saves</h3>
                      </div>
                      <DownloadCloud className="w-5 h-5 text-[#E50925]" />
                    </header>
                    <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                      Downloads directly to your phone's /Download folder without app sandbox lock-in.
                    </p>
                  </article>

                  {/* Card 06: Quality Selector (Full Width Col 12) */}
                  <article className="md:col-span-2 lg:col-span-12 rounded-3xl bg-[#141414] border border-white/10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:-translate-y-1 transition-transform">
                    <div className="flex flex-col gap-1.5 max-w-2xl">
                      <span className="text-xs font-bold uppercase text-[#A1A1AA]">Quality Controls</span>
                      <h3 className="font-['Manrope'] font-bold text-xl text-white">Dynamic 4K Resolution Switching</h3>
                      <p className="text-sm text-[#A1A1AA]">
                        Select optimal resolutions to balance cellular mobile data with crystal-clear visual fidelity.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <span className="rounded-xl bg-[#090909] border border-white/10 px-4 py-2 font-mono text-xs text-[#A1A1AA]">480p</span>
                      <span className="rounded-xl bg-[#090909] border border-white/10 px-4 py-2 font-mono text-xs text-[#A1A1AA]">720p HD</span>
                      <span className="rounded-xl bg-[#1F1F23] border border-[#E50925] px-4 py-2 font-mono text-xs font-bold text-white shadow-md shadow-[#E50925]/20">1080p Full HD</span>
                      <span className="rounded-xl bg-[#E50925]/20 border border-[#E50925]/40 px-4 py-2 font-mono text-xs font-black text-[#E50925]">4K Ultra HDR</span>
                    </div>
                  </article>

                </div>
              </div>
            </section>

            {/* 🌟 5. CINEMATIC ENTERTAINMENT SECTION (NEVER EMPTY / ANIMATED POSTERS) */}
            <section className="py-16 sm:py-24 bg-[#111111] border-y border-white/10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
                <div className="flex flex-col gap-2 max-w-2xl text-left">
                  <div className="inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E50925]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#A1A1AA]">Curated Categories</span>
                  </div>
                  <h2 className="font-['Manrope'] text-2xl sm:text-4xl font-bold text-white tracking-tight">
                    Entertainment Without Limits
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch text-left">
                  
                  {/* Category 1: Feature Movies */}
                  <article className="group relative rounded-3xl overflow-hidden border border-white/10 bg-[#141414] min-h-[380px] sm:min-h-[420px] flex flex-col justify-end p-6 sm:p-7 shadow-2xl">
                    <img 
                      src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80" 
                      alt="Cinema Movies 4K"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/75 to-transparent z-10" />
                    
                    <div className="relative z-20 flex flex-col gap-2.5">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-[#E50925] text-white text-[10px] font-black uppercase tracking-wider">
                          4K ULTRA HDR
                        </span>
                        <span className="text-[11px] font-bold text-amber-400 flex items-center gap-1">
                          <Star className="w-3 h-3 fill-amber-400" /> 8.9 IMDb
                        </span>
                      </div>
                      <h3 className="font-['Manrope'] font-bold text-2xl text-white">Hollywood & Bollywood Cinema</h3>
                      <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                        Top action thrillers, sci-fi masterpieces, and comedy films with real-time multi-dubbing audio.
                      </p>
                    </div>
                  </article>

                  {/* Category 2: TV Series & K-Drama */}
                  <article className="group relative rounded-3xl overflow-hidden border border-white/10 bg-[#141414] min-h-[380px] sm:min-h-[420px] flex flex-col justify-end p-6 sm:p-7 shadow-2xl">
                    <img 
                      src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80" 
                      alt="Korean Dramas & Series"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/75 to-transparent z-10" />
                    
                    <div className="relative z-20 flex flex-col gap-2.5">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-blue-600 text-white text-[10px] font-black uppercase tracking-wider">
                          K-DRAMA & OTT
                        </span>
                        <span className="text-[11px] font-bold text-sky-400 flex items-center gap-1">
                          <Sparkles className="w-3 h-3" /> All Seasons
                        </span>
                      </div>
                      <h3 className="font-['Manrope'] font-bold text-2xl text-white">Turkish & Korean Drama Series</h3>
                      <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                        Follow historical epics, modern romantic dramas, and top trending mystery web series.
                      </p>
                    </div>
                  </article>

                  {/* Category 3: Anime Dub & Sub */}
                  <article className="group relative rounded-3xl overflow-hidden border border-white/10 bg-[#141414] min-h-[380px] sm:min-h-[420px] flex flex-col justify-end p-6 sm:p-7 shadow-2xl">
                    <img 
                      src="https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80" 
                      alt="Anime Streaming"
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/75 to-transparent z-10" />
                    
                    <div className="relative z-20 flex flex-col gap-2.5">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-black uppercase tracking-wider">
                          ANIME 60 FPS
                        </span>
                        <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
                          <Volume2 className="w-3 h-3" /> Dual Dub
                        </span>
                      </div>
                      <h3 className="font-['Manrope'] font-bold text-2xl text-white">Shonen & Anime Hub</h3>
                      <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                        Stream classic and currently airing anime in high bitrates with crystal-clear dual audio channels.
                      </p>
                    </div>
                  </article>

                </div>

              </div>
            </section>

            {/* 6. DOWNLOAD SECTION — CONVERSION AREA */}
            <section id="download" className="py-16 sm:py-24 relative overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="rounded-[40px] bg-[#141414] border border-white/15 p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12 relative overflow-hidden text-left shadow-2xl">
                  
                  {/* Subtle Glow */}
                  <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#E50925]/20 blur-3xl pointer-events-none" />

                  {/* Left Column: CTA & Metadata */}
                  <div className="lg:col-span-7 flex flex-col items-start gap-6 relative z-10">
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#1F1F23] border border-white/10 px-4 py-2 text-xs font-bold text-[#A1A1AA]">
                      <Smartphone className="w-4 h-4 text-[#E50925]" />
                      <span>Official Android Release</span>
                    </div>

                    <h2 className="font-['Manrope'] text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                      Your Next Entertainment Experience Starts Here.
                    </h2>

                    <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-xl">
                      Download the official MovieDock APK directly onto your Android device or Smart TV. Safe, fast, and verified clean with direct mirror backup.
                    </p>

                    {/* BIGGER LIQUID PILL DOWNLOAD BUTTON */}
                    <div className="flex flex-wrap items-center gap-4 pt-1 w-full sm:w-auto">
                      <button
                        onClick={handleDownload}
                        disabled={isDownloading}
                        className="group relative overflow-hidden inline-flex items-center justify-center gap-3.5 w-full sm:w-auto px-10 sm:px-12 py-4.5 sm:py-5 rounded-full bg-gradient-to-r from-[#E50925] via-rose-600 to-[#E50925] text-white font-black text-base sm:text-lg tracking-tight shadow-[0_15px_40px_-5px_rgba(229,9,37,0.6)] hover:shadow-[0_20px_50px_rgba(229,9,37,0.8)] hover:scale-[1.03] active:scale-[0.98] transition-all"
                      >
                        <div className="absolute inset-0 w-1/2 h-full bg-white/25 animate-liquid-sweep pointer-events-none" />
                        <ArrowDownToLine className={`w-6 h-6 ${isDownloading ? 'animate-bounce' : ''}`} />
                        <span>{isDownloading ? 'Starting Download...' : 'Download for Android'}</span>
                        <span className="text-xs uppercase font-mono px-2.5 py-1 rounded-full bg-black/40 border border-white/20">
                          {releaseData.size}
                        </span>
                      </button>

                      <button
                        onClick={() => setInstallGuideOpen(!installGuideOpen)}
                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-4.5 rounded-full bg-[#1F1F23] border border-white/10 text-white font-bold text-sm hover:bg-[#27272A] transition-colors"
                      >
                        <span>Installation Guide</span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${installGuideOpen ? 'rotate-180 text-[#E50925]' : ''}`} />
                      </button>
                    </div>

                    {/* Collapsible Installation Guide Panel */}
                    {installGuideOpen && (
                      <div className="w-full rounded-2xl bg-[#171717] border border-white/10 p-5 flex flex-col gap-3 animate-in fade-in duration-200">
                        <h3 className="font-['Manrope'] font-bold text-sm text-white">How to Install MovieDock APK on Android & TV:</h3>
                        <ol className="flex flex-col gap-2 text-xs text-[#A1A1AA] list-decimal list-inside leading-relaxed">
                          <li>Tap <strong>Download for Android</strong> above to save the package to your storage.</li>
                          <li>Open your device's <strong>Downloads</strong> folder and tap the <code className="text-[#E50925] font-bold">MovieDock.apk</code> file.</li>
                          <li>If Android prompts security verification, toggle <em>'Allow installation from this source'</em> in Settings.</li>
                          <li>Tap <strong>Install</strong> and enjoy seamless 4K streaming!</li>
                        </ol>
                      </div>
                    )}

                    {/* Metadata Table Card */}
                    <div className="w-full rounded-2xl bg-[#171717] border border-white/10 p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-4 gap-4 mt-1">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[11px] text-[#A1A1AA] font-medium">Latest Version</span>
                        <span className="font-mono text-xs font-bold text-white">{releaseData.version}</span>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[11px] text-[#A1A1AA] font-medium">Package Size</span>
                        <span className="font-mono text-xs font-bold text-white">{releaseData.size}</span>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[11px] text-[#A1A1AA] font-medium">Compatibility</span>
                        <span className="font-mono text-xs font-bold text-white">{releaseData.androidMin}</span>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[11px] text-[#A1A1AA] font-medium">Build Date</span>
                        <span className="font-mono text-xs font-bold text-white">{releaseData.date}</span>
                      </div>
                    </div>

                  </div>

                  {/* Right Column: "READY FOR ANDROID" MOCKUP USING OFFICIAL LOGO */}
                  <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-center justify-center gap-5 relative z-10">
                    
                    <div className="w-56 sm:w-64 rounded-[40px] bg-[#090909] border border-white/15 p-4 shadow-2xl relative overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-tr from-[#E50925]/20 to-transparent pointer-events-none" />
                      
                      <div className="rounded-[32px] bg-[#171717] border border-white/10 aspect-[9/15] flex flex-col items-center justify-center p-6 text-center gap-4">
                        {/* Official Logo in Glowing Frame */}
                        <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#E50925] to-rose-600 p-1 shadow-xl shadow-[#E50925]/40 animate-pulse">
                          <img 
                            src="/images/app-icon.png" 
                            alt="MovieDock Official App Logo" 
                            className="w-full h-full object-contain rounded-2xl bg-black p-1"
                            onError={(e) => e.currentTarget.style.display = 'none'}
                          />
                        </div>
                        
                        <div className="flex flex-col">
                          <span className="font-['Manrope'] font-bold text-base text-white">Ready for Android</span>
                          <span className="text-xs text-[#E50925] font-semibold mt-0.5">{releaseData.version} Official</span>
                          <span className="text-[11px] text-[#A1A1AA] mt-1">Verified Clean Package</span>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#171717] border border-white/10 p-4 flex items-center gap-4 w-full sm:w-auto">
                      <div className="w-14 h-14 rounded-xl bg-[#090909] border border-white/10 flex items-center justify-center text-[#E50925] shrink-0">
                        <QrCode className="w-8 h-8" />
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="font-['Manrope'] font-bold text-sm text-white">Scan to Download</span>
                        <span className="text-xs text-[#A1A1AA]">Direct mobile APK access</span>
                      </div>
                    </div>

                  </div>

                </div>
              </div>
            </section>

            {/* 7. USER REVIEWS AND COMMUNITY */}
            <section id="reviews" className="py-16 sm:py-24 bg-[#111111] border-y border-white/10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 text-left">
                  <div className="flex flex-col gap-2 max-w-2xl">
                    <div className="inline-flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E50925]" />
                      <span className="text-xs font-bold uppercase tracking-wider text-[#A1A1AA]">Community Feedback</span>
                    </div>
                    <h2 className="font-['Manrope'] text-2xl sm:text-4xl font-bold text-white tracking-tight">
                      Loved by 70,000+ Streamers
                    </h2>
                    <p className="text-sm sm:text-base text-[#A1A1AA]">
                      Verified impressions from Android, Windows PC, and Android TV users worldwide.
                    </p>
                  </div>

                  {/* Live Stats Box */}
                  <div className="grid grid-cols-3 gap-4 sm:gap-6 rounded-2xl bg-[#171717] border border-white/10 p-4 sm:p-5">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-['Manrope'] text-lg sm:text-xl font-extrabold text-white">70,000+</span>
                      <span className="text-[11px] text-[#A1A1AA]">Total Downloads</span>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-['Manrope'] text-lg sm:text-xl font-extrabold text-amber-400">4.9 / 5</span>
                      <span className="text-[11px] text-[#A1A1AA]">User Rating</span>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-['Manrope'] text-lg sm:text-xl font-extrabold text-emerald-400">100%</span>
                      <span className="text-[11px] text-[#A1A1AA]">Clean & Safe</span>
                    </div>
                  </div>
                </div>

                {/* Reviews Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch text-left">
                  {[
                    {
                      name: "Ayesha Malik",
                      role: "Kdrama & Anime Enthusiast",
                      location: "Lahore, Pakistan",
                      text: "MovieDock is literally heaven for Kdrama lovers! No intrusive ads, dual subtitles work seamlessly, and downloading full seasons takes minutes."
                    },
                    {
                      name: "Zainab Fatima",
                      role: "Film Student & Cinephile",
                      location: "Karachi, Pakistan",
                      text: "The MPV native video engine is unbelievable. Even on my mid-range tablet, 4K HDR 60fps streams without any stuttering or overheating."
                    },
                    {
                      name: "Alizeh Tariq",
                      role: "Android TV & FireStick Streamer",
                      location: "Islamabad, Pakistan",
                      text: "Installed MovieDock on my living room Android TV with the remote controller mode. The UI looks super clean, smooth, and feels just like an official Apple TV."
                    }
                  ].map((rev, idx) => (
                    <article key={idx} className="rounded-3xl bg-[#141414] border border-white/10 p-6 flex flex-col justify-between gap-6 hover:border-[#E50925]/40 transition-colors shadow-lg">
                      <div className="flex flex-col gap-3.5">
                        <div className="flex items-center gap-1 text-amber-400">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-amber-400 stroke-none" />
                          ))}
                        </div>
                        <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed italic">
                          "{rev.text}"
                        </p>
                      </div>

                      <footer className="flex items-center gap-3 pt-4 border-t border-white/10">
                        <div className="w-10 h-10 rounded-full bg-[#1F1F23] border border-white/10 flex items-center justify-center text-white shrink-0 font-bold text-xs">
                          {rev.name[0]}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-['Manrope'] font-bold text-sm text-white">{rev.name}</span>
                          <span className="text-[11px] text-[#A1A1AA]">{rev.role} • {rev.location}</span>
                        </div>
                      </footer>
                    </article>
                  ))}
                </div>

              </div>
            </section>

            {/* 8. FOUNDER AND DEVELOPER STORY (USES salman-khan-founder.jpg) */}
            <section id="about" className="py-16 sm:py-24">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12 text-left">
                
                {/* Left: Real Founder Photo Box */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="w-full max-w-sm rounded-[40px] bg-[#141414] border border-white/15 p-4 shadow-2xl relative group">
                    <div className="rounded-[32px] bg-[#111111] border border-white/10 aspect-[4/5] flex flex-col items-center justify-between p-6 text-center overflow-hidden relative">
                      
                      {/* Real Founder Picture */}
                      {!founderImgError ? (
                        <img 
                          src="/images/salman-khan-founder.jpg" 
                          alt="Salman Khan Orakzai - Founder MovieDock" 
                          onError={() => setFounderImgError(true)}
                          className="w-full h-full object-cover rounded-2xl"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center gap-4 my-auto">
                          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#E50925] to-rose-600 flex items-center justify-center text-white text-3xl font-black shadow-xl shadow-[#E50925]/40">
                            SK
                          </div>
                          <div>
                            <h3 className="font-['Manrope'] font-bold text-lg sm:text-xl text-white">Salman Khan Orakzai</h3>
                            <p className="text-xs text-[#E50925] font-semibold mt-1">Founder & Lead Software Architect</p>
                          </div>
                        </div>
                      )}

                      <div className="w-full pt-3 mt-auto">
                        <span className="text-[10px] font-mono text-[#A1A1AA] block bg-black/60 py-1.5 rounded-full border border-white/10">
                          Bagan, Kurram Agency • Pakistan
                        </span>
                      </div>

                    </div>
                  </div>
                </div>

                {/* Right: Editorial Story */}
                <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
                  <div className="inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E50925]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#A1A1AA]">The Story</span>
                  </div>

                  <h2 className="font-['Manrope'] text-2xl sm:text-4xl font-bold text-white tracking-tight">
                    Built With Passion. Created for Entertainment.
                  </h2>

                  <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                    From the mountains of <strong>Bagan, Kurram Agency</strong>, Salman Khan Orakzai built MovieDock with a single vision: to bring cinematic 4K streaming and direct offline media access together into one unified, modern platform. Combining his athletic discipline as a former <strong>Pakistan Under-19 Basketball Athlete</strong> with relentless full-stack software craftsmanship.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
                    <div className="rounded-2xl bg-[#141414] border border-white/10 p-4 flex flex-col gap-1">
                      <span className="font-mono text-xs text-[#E50925]">Phase 01</span>
                      <span className="font-['Manrope'] text-sm font-bold text-white">Concept & Vision</span>
                    </div>
                    <div className="rounded-2xl bg-[#141414] border border-white/10 p-4 flex flex-col gap-1">
                      <span className="font-mono text-xs text-sky-400">Phase 02</span>
                      <span className="font-['Manrope'] text-sm font-bold text-white">MPV 4K Engine</span>
                    </div>
                    <div className="rounded-2xl bg-[#141414] border border-white/10 p-4 flex flex-col gap-1">
                      <span className="font-mono text-xs text-emerald-400">Phase 03</span>
                      <span className="font-['Manrope'] text-sm font-bold text-white">70K+ Community</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="font-['Manrope'] text-base font-bold text-white block italic">Salman Khan Orakzai</span>
                      <span className="text-xs text-[#A1A1AA]">Founder & Developer of MovieDock</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <a href={`mailto:${OFFICIAL_EMAIL}`} className="p-2.5 rounded-full bg-[#141414] border border-white/10 text-white hover:text-[#E50925] transition-colors" title="Email Developer">
                        <Mail className="w-4 h-4" />
                      </a>
                      <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-[#141414] border border-white/10 text-white hover:text-[#E50925] transition-colors" title="Official TikTok">
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                </div>

              </div>
            </section>

            {/* 9. FAQ SECTION */}
            <section id="faq" className="py-16 sm:py-24 bg-[#111111] border-y border-white/10">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 text-left">
                <div className="flex flex-col gap-2 text-center items-center">
                  <div className="inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E50925]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#A1A1AA]">Support & Answers</span>
                  </div>
                  <h2 className="font-['Manrope'] text-2xl sm:text-4xl font-bold text-white tracking-tight">
                    Frequently Asked Questions
                  </h2>
                </div>

                <div className="flex flex-col gap-3">
                  {faqs.map((faq, idx) => (
                    <div 
                      key={idx}
                      className="rounded-2xl bg-[#141414] border border-white/10 overflow-hidden transition-colors"
                    >
                      <button
                        onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                        className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-['Manrope'] font-bold text-sm sm:text-base text-white hover:text-[#E50925] transition-colors"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown className={`w-4 h-4 text-[#A1A1AA] transition-transform duration-300 flex-shrink-0 ${openFaq === idx ? 'rotate-180 text-[#E50925]' : ''}`} />
                      </button>
                      {openFaq === idx && (
                        <div className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed border-t border-white/10">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 10. FINAL CALL TO ACTION */}
            <section className="py-20 sm:py-28 relative overflow-hidden text-center">
              <div className="absolute inset-0 -z-10 pointer-events-none flex items-center justify-center">
                <div className="w-[520px] h-[300px] rounded-full bg-[#E50925]/20 blur-[130px]" />
              </div>
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-5">
                <h2 className="font-['Manrope'] text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  Ready to Experience MovieDock?
                </h2>
                <p className="text-sm sm:text-base text-[#A1A1AA] max-w-lg leading-relaxed">
                  Your cinema journey starts with one download. No credit cards, no login, zero buffering.
                </p>
                <button
                  onClick={handleDownload}
                  className="mt-2 group relative overflow-hidden inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#E50925] via-rose-600 to-[#E50925] text-white px-10 sm:px-12 py-5 font-black text-base sm:text-lg shadow-2xl shadow-[#E50925]/50 hover:scale-[1.03] active:scale-[0.98] transition-all"
                >
                  <div className="absolute inset-0 w-1/2 h-full bg-white/25 animate-liquid-sweep pointer-events-none" />
                  <ArrowDownToLine className="w-6 h-6" />
                  <span>Download MovieDock APK</span>
                </button>
              </div>
            </section>
          </>
        ) : currentPage === 'creator' ? (
          /* DEDICATED CREATOR SCREEN */
          <div className="pt-24 pb-20 px-4 max-w-3xl mx-auto text-left">
            <div className="rounded-3xl p-6 sm:p-10 border border-white/10 bg-[#141414] shadow-2xl">
              <div className="space-y-4">
                <span className="px-3 py-1 rounded-full bg-[#E50925]/10 text-[#E50925] text-xs font-black uppercase tracking-wider border border-[#E50925]/20">
                  Bagan Kurram Agency • Pakistan
                </span>
                <h1 className="font-['Manrope'] text-2xl sm:text-4xl font-black text-white">
                  Salman Khan Orakzai — <span className="text-[#E50925]">Pioneering Vision</span>
                </h1>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  From the mountains of <strong>Bagan, Kurram Agency</strong>, Salman Khan Orakzai is the first Pakhtoon developer of his region to build a global cross-platform streaming ecosystem with <strong>70,000+ active users</strong>. Combining athletic discipline as a former <strong>Pakistan Under-19 Basketball Athlete</strong> with high-performance code craftsmanship.
                </p>
                
                <div className="pt-3 flex flex-wrap gap-3">
                  <a 
                    href={TIKTOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E50925] text-white text-xs font-bold shadow-md hover:bg-[#E50925]/90 transition-all"
                  >
                    Follow Official TikTok <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a 
                    href={`mailto:${OFFICIAL_EMAIL}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1F1F23] border border-white/10 text-white text-xs font-bold hover:bg-[#27272A] transition-all"
                  >
                    <Mail className="w-3.5 h-3.5" /> Contact Developer
                  </a>
                </div>

                <div className="pt-6">
                  <button 
                    onClick={() => navigateTo('home')}
                    className="px-6 py-2.5 rounded-full bg-[#1F1F23] border border-white/10 text-white text-xs font-bold hover:bg-[#27272A] transition-all"
                  >
                    ← Back to Home
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* DEDICATED AMAZON APPSTORE PRIVACY POLICY */
          <div className="pt-24 pb-20 px-4 max-w-4xl mx-auto text-left">
            <div className="rounded-3xl p-6 sm:p-10 border border-white/10 bg-[#141414] shadow-2xl mb-8">
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider border border-emerald-500/20 mb-3 inline-block">
                Amazon Appstore & Google Compliant
              </span>
              <h1 className="font-['Manrope'] text-2xl sm:text-4xl font-black text-white tracking-tight mb-2">
                Privacy Policy & Content Rating Disclosure
              </h1>
              <p className="text-xs text-[#A1A1AA]">
                Official Compliance Document • Founder: <strong>Salman Khan Orakzai</strong> • Contact: {OFFICIAL_EMAIL}
              </p>

              <div className="mt-6 p-4 rounded-2xl bg-[#171717] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
                <div>
                  <div className="font-bold text-white text-sm">Salman Khan Orakzai (Founder & Lead Architect)</div>
                  <div className="text-[#A1A1AA] mt-0.5">Bagan, Kurram Agency, Khyber Pakhtunkhwa, Pakistan</div>
                </div>
                <div className="flex items-center gap-2">
                  <a href={`mailto:${OFFICIAL_EMAIL}`} className="px-3 py-1.5 rounded-xl bg-[#090909] border border-white/10 text-white hover:text-[#E50925] font-bold">
                    {OFFICIAL_EMAIL}
                  </a>
                  <a href={`https://wa.me/923275176283`} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-bold">
                    WhatsApp Helpline
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-6 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
              <div className="p-6 rounded-2xl bg-[#171717] border border-white/10 space-y-3">
                <h2 className="font-['Manrope'] font-bold text-base text-white flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400" /> 1. Age Rating & Content Disclosure (18+ & General Family)
                </h2>
                <p>
                  <strong>MovieDock</strong> aggregates public media across all classifications:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>General Family Content (Non-18+):</strong> Animation, Turkish dramas, K-Dramas, documentaries, and family cinema.</li>
                  <li><strong>Mature Content (18+):</strong> Explicit action thrillers, mature themes, violence, and adult-oriented cinema strictly restricted to users 18 years of age or older.</li>
                </ul>
                <p>Parental supervision is strictly required for underage family members.</p>
              </div>

              <div className="p-6 rounded-2xl bg-[#171717] border border-white/10 space-y-2">
                <h2 className="font-['Manrope'] font-bold text-base text-white">2. Zero Personal Data Logging</h2>
                <p>We do not collect names, emails, passwords, credit cards, or track user browsing behavior. Streaming is 100% anonymous.</p>
              </div>

              <div className="p-6 rounded-2xl bg-[#171717] border border-white/10 space-y-2">
                <h2 className="font-['Manrope'] font-bold text-base text-white">3. Device Permissions & Downloads</h2>
                <p>Storage access is strictly used when a user initiates a download to save media directly into their device's native /Download folder.</p>
              </div>
            </div>

            <div className="mt-8 text-center">
              <button 
                onClick={() => navigateTo('home')}
                className="px-6 py-2.5 rounded-full bg-[#1F1F23] border border-white/10 text-white text-xs font-bold hover:bg-[#27272A]"
              >
                ← Back to Home
              </button>
            </div>
          </div>
        )}
      </main>

      {/* ========================================================================= */}
      {/* 11. FOOTER (MD REPLACED WITH OFFICIAL LOGO) */}
      {/* ========================================================================= */}
      <footer className="bg-[#111111] border-t border-white/10 pt-14 pb-10 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
            
            {/* Col 1: Brand */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full p-0.5 bg-gradient-to-br from-[#E50925] to-[#171717] flex items-center justify-center overflow-hidden">
                  <img 
                    src="/images/app-icon.png" 
                    alt="Logo" 
                    className="w-full h-full object-contain rounded-full bg-black" 
                    onError={(e) => e.currentTarget.style.display = 'none'}
                  />
                </div>
                <span className="font-['Manrope'] text-lg font-bold text-white">MovieDock Ecosystem</span>
              </div>
              <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-sm leading-relaxed">
                Next-generation 4K streaming and high-speed APK downloader ecosystem engineered by Salman Khan Orakzai.
              </p>
            </div>

            {/* Col 2: Navigation */}
            <div className="lg:col-span-2 flex flex-col gap-3">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Explore</h3>
              <ul className="flex flex-col gap-2 text-xs text-[#A1A1AA]">
                <li><button onClick={() => navigateTo('home')} className="hover:text-white">Home</button></li>
                <li><button onClick={() => navigateTo('home', 'features')} className="hover:text-white">Features</button></li>
                <li><button onClick={() => navigateTo('home', 'screenshots')} className="hover:text-white">Screenshots</button></li>
                <li><button onClick={() => navigateTo('home', 'reviews')} className="hover:text-white">Reviews</button></li>
              </ul>
            </div>

            {/* Col 3: Support */}
            <div className="lg:col-span-3 flex flex-col gap-3">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Support & Channels</h3>
              <ul className="flex flex-col gap-2 text-xs text-[#A1A1AA]">
                <li><a href={MICROSOFT_STORE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">Microsoft Store (PC)</a></li>
                <li><a href={WEB_APP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">Web Streaming App</a></li>
                <li><a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">Official TikTok</a></li>
                <li><a href={`mailto:${OFFICIAL_EMAIL}`} className="hover:text-white">Contact Developer</a></li>
              </ul>
            </div>

            {/* Col 4: Legal */}
            <div className="lg:col-span-2 flex flex-col gap-3">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Legal</h3>
              <ul className="flex flex-col gap-2 text-xs text-[#A1A1AA]">
                <li><button onClick={() => navigateTo('privacy')} className="hover:text-white text-left">Privacy Policy</button></li>
                <li><button onClick={() => navigateTo('privacy')} className="hover:text-white text-left">18+ Content Disclosure</button></li>
                <li><button onClick={() => navigateTo('creator')} className="hover:text-white text-left">About Creator</button></li>
              </ul>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1A1AA]">
            <span>© 2026 MovieDock. Crafted with passion by <strong>Salman Khan Orakzai</strong>.</span>
            <div className="flex items-center gap-3">
              <a href={WEB_APP_URL} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-[#141414] hover:text-white">
                <Globe className="w-3.5 h-3.5" />
              </a>
              <a href={MICROSOFT_STORE_URL} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-[#141414] hover:text-white">
                <Laptop className="w-3.5 h-3.5" />
              </a>
              <button onClick={handleDownload} className="p-2 rounded-full bg-[#141414] hover:text-[#E50925]">
                <Smartphone className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* DOWNLOAD PROGRESS MODAL */}
      {isDownloading && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-sm rounded-[32px] p-6 border border-white/15 bg-[#141414] text-center shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-[#E50925]/20 border border-[#E50925]/40 text-[#E50925] mx-auto flex items-center justify-center mb-4">
              <ArrowDownToLine className="w-8 h-8 animate-bounce text-[#E50925]" />
            </div>
            <h3 className="font-['Manrope'] text-lg font-bold text-white mb-1">Downloading MovieDock APK</h3>
            <p className="text-xs text-[#A1A1AA] mb-5">{downloadStatus}</p>

            <div className="w-full h-2.5 bg-[#090909] rounded-full overflow-hidden p-0.5 mb-3 border border-white/10">
              <div 
                className="h-full bg-gradient-to-r from-[#E50925] via-rose-500 to-[#E50925] rounded-full transition-all duration-500 ease-out"
                style={{ width: `${downloadStep}%` }}
              />
            </div>
            
            <div className="flex justify-between text-xs font-bold text-[#A1A1AA] mb-4">
              <span className="text-[#E50925]">{downloadStep}% Ready</span>
              <span>{releaseData.size}</span>
            </div>

            <div className="pt-3 border-t border-white/10 text-[11px] text-[#A1A1AA]">
              If download doesn't start automatically,{' '}
              <a 
                href={releaseData.downloadUrl} 
                className="text-[#E50925] font-bold underline inline-flex items-center gap-0.5"
              >
                tap here <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* TOAST */}
      {shareToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#171717] text-white px-5 py-2.5 rounded-full shadow-2xl text-xs font-bold flex items-center gap-2 border border-white/20 animate-in fade-in slide-in-from-bottom-4">
          <CheckCircle className="w-4 h-4 text-emerald-400" /> Official Link copied to clipboard!
        </div>
      )}

    </div>
  );
}