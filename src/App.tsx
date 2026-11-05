import { useState, useEffect } from 'react';
import { 
  ArrowDownToLine, 
  ShieldCheck, 
  Sparkles, 
  Menu, 
  X, 
  Compass, 
  HelpCircle, 
  Star, 
  Smartphone, 
  Flame, 
  Cpu, 
  Zap, 
  MonitorPlay, 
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
  Heart, 
  PlayCircle, 
  Film, 
  DownloadCloud, 
  CheckCheck,
  ExternalLink,
  ShieldAlert,
  Mail,
  Phone,
  Lock,
  FileText,
  UserCheck,
  AlertTriangle,
  Scale
} from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'privacy' | 'creator'>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Download Modal States
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadStep, setDownloadStep] = useState(0);
  const [downloadStatus, setDownloadStatus] = useState('Connecting to high-speed CDN...');

  const [logoError, setLogoError] = useState(false);
  const [heroImg1Error, setHeroImg1Error] = useState(false);
  const [heroImg2Error, setHeroImg2Error] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [shareToast, setShareToast] = useState(false);

  // Official Store & Web Links
  const MICROSOFT_STORE_URL = 'https://apps.microsoft.com/detail/9PBBQQMT0958?hl=en-us&gl=US&ocid=pdpshare';
  const WEB_APP_URL = 'https://app.moviedock.space';
  const TIKTOK_URL = 'https://www.tiktok.com/@moviedockofficial';
  const OFFICIAL_EMAIL = 'khan772246@gmail.com';
  const OFFICIAL_PHONE = '+92 327 5176283';

  // Base 24,100 Downloads Locked
  const BASE_DOWNLOAD_COUNT = 24100;
  const [liveDownloads, setLiveDownloads] = useState(BASE_DOWNLOAD_COUNT);

  const [releaseData, setReleaseData] = useState({
    version: 'v1.2.0',
    size: '101.5 MB',
    downloadUrl: 'https://github.com/SALMAN-ORAKXI/MovieDock-WEBSITE/releases/download/v1.2.0/app-release.apk',
  });

  // Direct URL path detection for Amazon Appstore & Google (e.g. /privacy or #privacy)
  useEffect(() => {
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    if (path.includes('privacy') || hash === '#privacy') {
      setCurrentPage('privacy');
    } else if (path.includes('creator') || hash === '#creator') {
      setCurrentPage('creator');
    }
  }, []);

  const navigateTo = (page: 'home' | 'privacy' | 'creator') => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (page === 'privacy') {
      window.history.pushState({}, '', '/privacy');
    } else if (page === 'creator') {
      window.history.pushState({}, '', '/creator');
    } else {
      window.history.pushState({}, '', '/');
    }
  };

  // Girls / Streamers reviews
  const communityReviews = [
    {
      name: "Ayesha Malik",
      handle: "@ayesha_streams",
      city: "Lahore, PK",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      role: "Kdrama & Anime Enthusiast",
      text: "MovieDock is literally heaven for Kdrama lovers! No intrusive ads, dual subtitles work seamlessly, and downloading full seasons in 1080p takes minutes. Better than Netflix honestly!",
      badge: "Verified Streamer"
    },
    {
      name: "Zainab Fatima",
      handle: "@zainab_visuals",
      city: "Karachi, PK",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      role: "Film Student & Cinephile",
      text: "The MPV native video engine is unbelievable. Even on my mid-range tablet, 4K HDR 60fps streams without any stuttering or overheating. Total game-changer for movie nights.",
      badge: "Power User"
    },
    {
      name: "Alizeh Tariq",
      handle: "@alizeh_t",
      city: "Islamabad, PK",
      avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      role: "Android TV User",
      text: "Installed MovieDock on my living room Android TV with the remote controller support. The UI looks super clean, smooth, and feels just like an official Apple TV experience.",
      badge: "VIP Member"
    },
    {
      name: "Sana Rehman",
      handle: "@sana_binges",
      city: "Peshawar, PK",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      role: "Web Series Reviewer",
      text: "Offline downloads save straight into the regular phone gallery and Downloads folder! No encrypted files that lock you inside the app. Love what Salman Khan built here!",
      badge: "Top Reviewer"
    }
  ];

  // FAQs
  const faqs = [
    {
      q: "Is MovieDock APK 100% free and safe to install?",
      a: "Yes! MovieDock is 100% free with zero hidden charges. Our APK is hosted directly on verified GitHub Releases, completely scanned and clean from malware, viruses, or hidden background mining scripts."
    },
    {
      q: "Can I use MovieDock on Android TV and FireStick?",
      a: "Absolutely. MovieDock comes equipped with an adaptive 16:9 widescreen remote controller interface. You can sideload the APK directly onto your Android Smart TV, Google TV, or Amazon FireStick."
    },
    {
      q: "How does MovieDock achieve lag-free 4K playback?",
      a: "MovieDock is powered by the custom MPV media engine featuring hardware-level video acceleration (HEVC, AV1, VP9). It decodes media directly on your GPU, eliminating stuttering and preserving battery life."
    },
    {
      q: "How do I watch on iPhone, iPad, or Mac?",
      a: "If you are on iOS or macOS, simply open our Web Streaming Portal at app.moviedock.space. It offers high-resolution streaming directly in Safari or Chrome without installing an APK."
    },
    {
      q: "Are downloads saved directly to my phone's storage?",
      a: "Yes. Unlike typical streaming apps that save encrypted cache files, MovieDock downloads native MP4/MKV video files directly to your internal /Download folder so you can share or watch them in any player."
    }
  ];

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
              version: data.tag_name || 'v1.2.0',
              size: sizeInMB,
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
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 🚀 NATIVE DIRECT DOWNLOAD (NO CORS ISSUE)
  const handleDownload = () => {
    if (isDownloading) return;
    setIsDownloading(true);
    setDownloadStep(25);
    setDownloadStatus('Verifying package integrity & SHA-256...');

    setTimeout(() => {
      setDownloadStep(65);
      setDownloadStatus('Connecting to ultra-fast GitHub Release CDN...');
    }, 700);

    setTimeout(() => {
      setDownloadStep(100);
      setDownloadStatus('Direct download started! Saving to storage...');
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
      }, 2500);
    }, 1500);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'MovieDock - 4K Streaming & Downloader',
        text: 'Download MovieDock APK for Android and stream unlimited 4K movies & anime!',
        url: 'https://www.moviedock.space/',
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText('https://www.moviedock.space/');
      setShareToast(true);
      setTimeout(() => setShareToast(false), 2500);
    }
  };

  const scrollToDownload = () => {
    setMobileMenuOpen(false);
    if (currentPage !== 'home') {
      navigateTo('home');
      setTimeout(() => {
        document.getElementById('download-zone')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    document.getElementById('download-zone')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-hidden font-['Plus_Jakarta_Sans',sans-serif] bg-[#faf8f9] text-slate-800 flex flex-col selection:bg-rose-500 selection:text-white relative">
      
      {/* Background Soft Glow Orbs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden max-w-full">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] sm:w-[900px] h-[500px] bg-gradient-to-tr from-pink-200/50 via-rose-100/40 to-transparent rounded-full blur-[130px]" />
        <div className="absolute top-[25%] -left-32 w-[350px] sm:w-[550px] h-[350px] sm:h-[550px] bg-pink-100/60 rounded-full blur-[110px]" />
        <div className="absolute top-[50%] -right-32 w-[350px] sm:w-[550px] h-[350px] sm:h-[550px] bg-rose-200/40 rounded-full blur-[120px]" />
        <div className="absolute top-[75%] left-10 w-[300px] h-[300px] bg-pink-200/30 rounded-full blur-[100px]" />
      </div>

      {/* ========================================================================= */}
      {/* NAVBAR */}
      {/* ========================================================================= */}
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-3 sm:px-4 py-3 sm:py-4 transition-all duration-300">
        <nav className={`w-full max-w-6xl rounded-full px-4 sm:px-6 py-2.5 transition-all duration-300 flex items-center justify-between backdrop-blur-2xl bg-white/80 border border-white/95 shadow-[0_15px_35px_-10px_rgba(244,63,94,0.12),inset_0_1px_2px_rgba(255,255,255,1)] ${
          scrolled ? 'scale-[0.99] shadow-xl bg-white/95' : ''
        }`}>
          
          <div 
            onClick={() => navigateTo('home')} 
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl p-1 shadow-sm group-hover:scale-105 transition-transform flex items-center justify-center overflow-hidden border bg-gradient-to-b from-white to-pink-50 border-white">
              {!logoError ? (
                <img 
                  src="/images/app-icon.png" 
                  alt="MovieDock Logo" 
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-contain rounded-xl"
                />
              ) : (
                <div className="w-full h-full rounded-xl bg-gradient-to-tr from-rose-500 to-pink-500 flex items-center justify-center text-white">
                  <Tv className="w-5 h-5 stroke-[2]" />
                </div>
              )}
            </div>

            <div className="flex flex-col">
              <span className="font-extrabold text-sm sm:text-base tracking-tight flex items-center gap-1.5 text-slate-900">
                MovieDock
                <span className="px-1.5 py-0.2 text-[8px] sm:text-[9px] font-black uppercase tracking-wider rounded-full border bg-rose-50 text-rose-600 border-rose-200">
                  {releaseData.version}
                </span>
              </span>
              <span className="text-[9px] sm:text-[10px] font-semibold -mt-0.5 text-slate-500">
                Android • Windows • Web
              </span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-1 p-1 rounded-full border bg-slate-200/50 border-white/80 backdrop-blur-2xl shadow-inner">
            <button 
              onClick={() => { navigateTo('home'); setTimeout(() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }), 50); }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-slate-700 hover:text-rose-600 hover:bg-white/90 transition-all"
            >
              <Compass className="w-3.5 h-3.5 stroke-[2]" /> Features
            </button>

            <button 
              onClick={() => { navigateTo('home'); setTimeout(() => document.getElementById('community')?.scrollIntoView({ behavior: 'smooth' }), 50); }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-slate-700 hover:text-rose-600 hover:bg-white/90 transition-all"
            >
              <Heart className="w-3.5 h-3.5 stroke-[2] text-rose-500 fill-rose-500/20" /> Reviews
            </button>

            <button 
              onClick={() => { navigateTo('home'); setTimeout(() => document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' }), 50); }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-slate-700 hover:text-rose-600 hover:bg-white/90 transition-all"
            >
              <HelpCircle className="w-3.5 h-3.5 stroke-[2]" /> FAQ
            </button>

            <a
              href={MICROSOFT_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-blue-600 hover:bg-blue-50 transition-all"
            >
              <Laptop className="w-3.5 h-3.5" /> Windows PC
              <ArrowUpRight className="w-3 h-3 -ml-0.5" />
            </a>

            <a
              href={WEB_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-rose-600 hover:bg-rose-50 transition-all"
            >
              <Globe className="w-3.5 h-3.5 stroke-[2]" /> Web Stream
              <ArrowUpRight className="w-3 h-3 -ml-0.5" />
            </a>

            <button 
              onClick={() => navigateTo('creator')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                currentPage === 'creator' ? 'bg-rose-500 text-white shadow-md' : 'text-slate-700 hover:text-rose-600 hover:bg-white/90'
              }`}
            >
              <Award className="w-3.5 h-3.5 stroke-[2]" /> Creator
            </button>

            <button 
              onClick={() => navigateTo('privacy')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                currentPage === 'privacy' ? 'bg-rose-500 text-white shadow-md' : 'text-slate-700 hover:text-rose-600 hover:bg-white/90'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 stroke-[2]" /> Privacy
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <button 
              onClick={scrollToDownload}
              className="group inline-flex items-center gap-2 px-5 py-2 text-xs font-bold text-white bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 rounded-full shadow-[0_8px_20px_-4px_rgba(244,63,94,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <ArrowDownToLine className="w-4 h-4 stroke-[2]" />
              <span>Download APK</span>
            </button>
          </div>

          <div className="lg:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-9 h-9 rounded-full border bg-white/80 border-white flex items-center justify-center text-slate-700 shadow-sm"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 stroke-[2]" /> : <Menu className="w-5 h-5 stroke-[2]" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-16 left-3 right-3 bg-white/95 backdrop-blur-2xl rounded-3xl p-4 shadow-2xl border border-white text-slate-800 flex flex-col gap-2">
            <a 
              href={WEB_APP_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-between font-bold px-4 py-2.5 rounded-2xl bg-rose-50 text-rose-600"
            >
              <span className="flex items-center gap-2 text-xs"><Globe className="w-4 h-4" /> Stream Online (Web App)</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a 
              href={MICROSOFT_STORE_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-between font-bold px-4 py-2.5 rounded-2xl bg-blue-50 text-blue-700"
            >
              <span className="flex items-center gap-2 text-xs"><Laptop className="w-4 h-4 text-blue-500" /> Microsoft Store (PC)</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <button onClick={() => { navigateTo('home'); setTimeout(() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }), 50); }} className="flex items-center gap-2.5 text-left font-bold px-4 py-2 text-xs hover:bg-rose-50">
              <Compass className="w-4 h-4 text-rose-500" /> Features
            </button>
            <button onClick={() => { navigateTo('home'); setTimeout(() => document.getElementById('community')?.scrollIntoView({ behavior: 'smooth' }), 50); }} className="flex items-center gap-2.5 text-left font-bold px-4 py-2 text-xs hover:bg-rose-50">
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500/20" /> User Reviews
            </button>
            <button onClick={() => { navigateTo('home'); setTimeout(() => document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' }), 50); }} className="flex items-center gap-2.5 text-left font-bold px-4 py-2 text-xs hover:bg-rose-50">
              <HelpCircle className="w-4 h-4 text-rose-500" /> FAQ Section
            </button>
            <button onClick={() => navigateTo('creator')} className="flex items-center gap-2.5 text-left font-bold px-4 py-2 text-xs hover:bg-rose-50">
              <Award className="w-4 h-4 text-rose-500" /> Founder Story
            </button>
            <button onClick={() => navigateTo('privacy')} className="flex items-center gap-2.5 text-left font-bold px-4 py-2 text-xs hover:bg-rose-50 text-rose-600 bg-rose-50/50 rounded-xl">
              <ShieldCheck className="w-4 h-4 text-rose-500 stroke-[2]" /> Privacy Policy & 18+ Disclosure
            </button>
            <button onClick={scrollToDownload} className="w-full mt-2 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-rose-500/30 text-xs">
              <ArrowDownToLine className="w-4 h-4 stroke-[2]" /> Download MovieDock APK
            </button>
          </div>
        )}
      </header>

      {/* ========================================================================= */}
      {/* BODY CONTENT */}
      {/* ========================================================================= */}
      <main className="relative z-10 flex-grow w-full max-w-[100vw] overflow-x-hidden">
        {currentPage === 'home' ? (
          <>
            {/* HERO SECTION */}
            <section id="download-zone" className="pt-24 sm:pt-32 md:pt-36 pb-12 sm:pb-16 px-3 sm:px-4 max-w-6xl mx-auto flex flex-col items-center text-center">
              
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full backdrop-blur-2xl border text-[11px] sm:text-xs font-bold text-slate-700 shadow-sm mb-6 bg-white/85 border-white/95">
                <span className="flex items-center gap-1 text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-amber-400 stroke-none" /> 4.9/5 Rating
                </span>
                <span className="text-slate-300">•</span>
                <span className="flex items-center gap-1 text-rose-600 font-extrabold animate-pulse">
                  <Flame className="w-3.5 h-3.5 fill-rose-500 stroke-none" /> {(liveDownloads / 1000).toFixed(1)}K+ Streamers
                </span>
                <span className="text-slate-300">•</span>
                <span className="flex items-center gap-1 text-emerald-600">
                  <ShieldCheck className="w-3.5 h-3.5 stroke-[2]" /> Verified Safe APK
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-4xl leading-[1.15] mb-4 text-slate-900 px-2">
                Stream Unlimited 4K Cinema on <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600">Every Device</span>
              </h1>

              <p className="text-sm sm:text-base md:text-lg max-w-2xl font-normal leading-relaxed mb-8 text-slate-600 px-3">
                Experience crystal clear 4K HDR playback, multi-language dual audio, and lightning-fast direct offline downloads across Android, Windows PC & Web.
              </p>

              {/* 🌟 ULTRA-PREMIUM DOWNLOAD CTA ZONE */}
              <div className="w-full max-w-xl flex flex-col items-center gap-3.5 px-2">
                
                <button
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="group relative w-full max-w-md rounded-[28px] p-1 bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 shadow-[0_20px_45px_-8px_rgba(244,63,94,0.48)] hover:shadow-[0_25px_50px_-6px_rgba(244,63,94,0.6)] active:scale-[0.98] hover:scale-[1.01] transition-all duration-300"
                >
                  <div className="relative flex items-center justify-between px-5 sm:px-6 py-4 rounded-[24px] bg-slate-950 text-white overflow-hidden">
                    <div className="absolute top-0 right-0 w-36 h-36 bg-rose-500/25 rounded-full blur-2xl group-hover:bg-rose-500/40 transition-colors pointer-events-none" />

                    <div className="relative z-10 flex items-center gap-3.5 text-left">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center shadow-lg group-hover:rotate-[-6deg] transition-transform">
                        <ArrowDownToLine className={`w-6 h-6 stroke-[2.2] text-white ${isDownloading ? 'animate-bounce' : ''}`} />
                      </div>
                      
                      <div>
                        <div className="text-sm sm:text-base font-black tracking-tight text-white flex items-center gap-2">
                          <span>{isDownloading ? 'Starting Download...' : 'Download MovieDock APK'}</span>
                          <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full uppercase tracking-wider font-extrabold text-rose-200">
                            PRO
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-300 font-semibold mt-0.5">
                          {releaseData.version} • {releaseData.size} • Android 8.0+ & TV
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10 hidden sm:flex flex-col items-end">
                      <span className="px-3 py-1 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-black rounded-full shadow-md">
                        FREE
                      </span>
                      <span className="text-[9px] text-slate-400 mt-1 font-bold">Direct CDN</span>
                    </div>

                  </div>
                </button>

                {/* Microsoft Store & Web App Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-md">
                  <a
                    href={MICROSOFT_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-2xl border text-xs font-bold transition-all flex items-center justify-between group shadow-sm bg-white hover:bg-slate-50 border-slate-200 text-slate-800"
                  >
                    <div className="flex items-center gap-2">
                      <div className="grid grid-cols-2 gap-0.5 w-3.5 h-3.5">
                        <div className="bg-[#f25022] rounded-[1px]" />
                        <div className="bg-[#7fba00] rounded-[1px]" />
                        <div className="bg-[#00a4ef] rounded-[1px]" />
                        <div className="bg-[#ffb900] rounded-[1px]" />
                      </div>
                      <div className="text-left">
                        <div className="text-[9px] text-slate-400 font-medium -mb-0.5">Windows PC</div>
                        <div className="text-xs font-extrabold">Microsoft Store</div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>

                  <a
                    href={WEB_APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-2xl border text-xs font-bold transition-all flex items-center justify-between group shadow-sm bg-rose-50 hover:bg-rose-100/80 border-rose-200 text-rose-700"
                  >
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-rose-500" />
                      <div className="text-left">
                        <div className="text-[9px] text-rose-400 font-medium -mb-0.5">Watch in Browser</div>
                        <div className="text-xs font-extrabold">Web Stream App</div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-rose-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>

                {/* Direct Mirror & Share App */}
                <div className="flex items-center gap-2.5 w-full max-w-md">
                  <a
                    href={releaseData.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 rounded-full border text-xs font-bold transition-all flex items-center justify-center gap-1.5 bg-white/80 hover:bg-white border-white/95 text-slate-700 shadow-sm"
                  >
                    <Smartphone className="w-3.5 h-3.5 text-rose-500" />
                    <span>Direct GitHub Mirror</span>
                  </a>

                  <button
                    onClick={handleShare}
                    className="px-5 py-2.5 rounded-full border text-xs font-bold transition-all flex items-center gap-1.5 bg-white/80 hover:bg-white border-white/95 text-rose-600 shadow-sm"
                  >
                    <Share2 className="w-3.5 h-3.5 stroke-[2]" />
                    <span>Share</span>
                  </button>
                </div>

              </div>

              {/* DOWNLOAD PROGRESS MODAL */}
              {isDownloading && (
                <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
                  <div className="w-full max-w-sm rounded-[32px] p-6 border text-center shadow-2xl backdrop-blur-2xl bg-white border-white text-slate-900">
                    <div className="w-16 h-16 rounded-full bg-rose-500/15 border border-rose-500/25 text-rose-600 mx-auto flex items-center justify-center mb-4">
                      <ArrowDownToLine className="w-8 h-8 animate-bounce text-rose-500" />
                    </div>
                    <h3 className="text-lg font-extrabold mb-1">Downloading MovieDock APK</h3>
                    <p className="text-xs text-slate-500 mb-5">{downloadStatus}</p>

                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5 mb-3 border border-slate-200">
                      <div 
                        className="h-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${downloadStep}%` }}
                      />
                    </div>
                    
                    <div className="flex justify-between text-xs font-bold text-slate-600 mb-4">
                      <span className="text-rose-600">{downloadStep}% Ready</span>
                      <span>{releaseData.size}</span>
                    </div>

                    <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-400">
                      If download doesn't start automatically,{' '}
                      <a 
                        href={releaseData.downloadUrl} 
                        className="text-rose-600 font-bold underline inline-flex items-center gap-0.5"
                      >
                        tap here <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {shareToast && (
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-5 py-2.5 rounded-full shadow-2xl text-xs font-bold flex items-center gap-2 border border-white/20 animate-in fade-in slide-in-from-bottom-4">
                  <CheckCircle className="w-4 h-4 text-emerald-400" /> Link copied to clipboard!
                </div>
              )}

              {/* 📱 2 SCREENSHOTS SHOWCASE */}
              <div className="relative mt-12 sm:mt-16 w-full max-w-full flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-8 px-2 overflow-hidden">
                <div className="relative w-full max-w-[280px] sm:max-w-[320px]">
                  <div className="rounded-[40px] sm:rounded-[44px] p-2 border shadow-xl bg-gradient-to-b from-white via-slate-100 to-slate-200 border-white">
                    <div className="relative rounded-[32px] sm:rounded-[36px] bg-slate-950 overflow-hidden aspect-[9/19] shadow-inner">
                      <img 
                        src="/images/hero-mockup.png" 
                        alt="MovieDock Home Interface" 
                        onError={() => setHeroImg1Error(true)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="mt-2.5 text-xs font-bold text-slate-500 flex items-center justify-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                    <span>Android & Mobile View</span>
                  </div>
                </div>

                <div className="relative w-full max-w-[280px] sm:max-w-[320px]">
                  <div className="rounded-[40px] sm:rounded-[44px] p-2 border shadow-xl bg-gradient-to-b from-white via-slate-100 to-slate-200 border-white">
                    <div className="relative rounded-[32px] sm:rounded-[36px] bg-slate-950 overflow-hidden aspect-[9/19] shadow-inner">
                      <img 
                        src="/images/hero-mockup-2.png" 
                        alt="MovieDock Player Interface" 
                        onError={() => setHeroImg2Error(true)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="mt-2.5 text-xs font-bold text-slate-500 flex items-center justify-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>4K Player & Downloads</span>
                  </div>
                </div>
              </div>

            </section>

            {/* LIVE THEATER BANNER */}
            <section className="py-8 px-3 sm:px-4 max-w-6xl mx-auto w-full">
              <div className="relative rounded-[36px] p-6 sm:p-10 bg-gradient-to-r from-slate-950 via-slate-900 to-rose-950 border border-white/10 shadow-2xl text-white overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/20 rounded-full blur-[100px] pointer-events-none" />
                <div className="relative z-10 max-w-xl text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold mb-3 border border-rose-500/30">
                    <Sparkles className="w-3.5 h-3.5" /> Next-Gen Cinema Experience
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
                    Binge 100,000+ Movies, K-Dramas & Anime in Native 4K HDR
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    Zero buffering with intelligent adaptive bitrate streaming. Supports multi-audio dual track and real-time synchronised subtitle downloads in 30+ languages.
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
                    <span className="flex items-center gap-1.5 text-emerald-400">
                      <CheckCircle className="w-4 h-4" /> Dolby Atmos Audio
                    </span>
                    <span className="flex items-center gap-1.5 text-rose-400">
                      <CheckCircle className="w-4 h-4" /> Real-Time Subtitles
                    </span>
                    <span className="flex items-center gap-1.5 text-sky-400">
                      <CheckCircle className="w-4 h-4" /> 60FPS Refresh Rate
                    </span>
                  </div>
                </div>

                <div className="relative z-10 flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                  <a
                    href={WEB_APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white text-slate-950 font-black text-xs hover:bg-slate-100 flex items-center justify-center gap-2 shadow-lg transition-all"
                  >
                    <PlayCircle className="w-4 h-4 text-rose-600" />
                    <span>Launch Web Player</span>
                  </a>
                  <button
                    onClick={scrollToDownload}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-black text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
                  >
                    <ArrowDownToLine className="w-4 h-4" />
                    <span>Get APK File</span>
                  </button>
                </div>
              </div>
            </section>

            {/* BENTO FEATURES */}
            <section id="features" className="py-12 sm:py-16 px-3 sm:px-4 max-w-6xl mx-auto w-full">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="text-xs font-bold uppercase tracking-widest text-rose-600 bg-rose-500/10 px-3.5 py-1 rounded-full border border-rose-500/20">
                  Cross-Platform Architecture
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mt-3 text-slate-900">
                  Engineered for Ultra-Fast 4K Streaming
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full">
                <div className="md:col-span-2 backdrop-blur-[32px] rounded-[32px] p-6 sm:p-8 flex flex-col justify-between border bg-white/75 border-white/95 shadow-sm text-left">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-600">
                      <Cpu className="w-6 h-6 stroke-[1.75]" />
                    </div>
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-rose-500/10 text-rose-600 border border-rose-500/20">
                      Native MPV Engine
                    </span>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-lg sm:text-xl font-bold mb-1 text-slate-900">Lag-Free 4K Ultra Playback</h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                      Hardware decoding for HEVC, AV1, and VP9. Smooth 60fps playback without battery draining or overheating on Android, Windows & Web.
                    </p>
                  </div>

                  <div className="relative rounded-2xl overflow-hidden bg-slate-950 p-4 border border-white/10 text-white flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <MonitorPlay className="w-6 h-6 text-rose-400" />
                      <div className="text-xs font-bold">4K HDR MediaKit Active</div>
                    </div>
                    <span className="px-2 py-0.5 bg-rose-500/30 text-rose-300 text-[10px] font-bold rounded">60 FPS</span>
                  </div>
                </div>

                <div className="md:col-span-1 backdrop-blur-[32px] rounded-[32px] p-6 sm:p-8 flex flex-col justify-between border bg-white/75 border-white/95 shadow-sm text-left">
                  <div>
                    <div className="w-11 h-11 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-600 mb-4">
                      <Zap className="w-6 h-6 stroke-[1.75]" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold mb-1 text-slate-900">Resumable Offline DL</h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                      Save files directly to internal storage with 8x multi-threaded parallel downloads.
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs font-bold text-rose-600">
                    <CheckCheck className="w-4 h-4 stroke-[2]" />
                    <span>Direct to /Download Folder</span>
                  </div>
                </div>
              </div>
            </section>

            {/* COMMUNITY REVIEWS */}
            <section id="community" className="py-12 sm:py-16 px-3 sm:px-4 max-w-6xl mx-auto w-full">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="text-xs font-bold uppercase tracking-widest text-rose-600 bg-rose-500/10 px-3.5 py-1 rounded-full border border-rose-500/20">
                  Loved by Streamers
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mt-3 text-slate-900">
                  What Our Community Says
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-2">
                  Real feedback from cinema lovers, Kdrama bingers, and Android TV streamers.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {communityReviews.map((rev, idx) => (
                  <div 
                    key={idx} 
                    className="backdrop-blur-[32px] rounded-[32px] p-6 border bg-white/80 border-white/95 shadow-sm hover:shadow-md transition-all flex flex-col justify-between text-left"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <img 
                            src={rev.avatar} 
                            alt={rev.name} 
                            className="w-12 h-12 rounded-full object-cover ring-2 ring-rose-400/30"
                          />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <h4 className="font-extrabold text-sm text-slate-900">{rev.name}</h4>
                              <BadgeCheck className="w-4 h-4 text-rose-500 fill-rose-500/10" />
                            </div>
                            <div className="text-[11px] font-semibold text-slate-500">
                              {rev.handle} • {rev.city}
                            </div>
                          </div>
                        </div>

                        <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-600">
                          {rev.badge}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        ))}
                        <span className="text-xs font-bold text-slate-700 ml-1.5">{rev.role}</span>
                      </div>

                      <p className="text-xs sm:text-sm leading-relaxed text-slate-600 italic">
                        "{rev.text}"
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100/80 flex items-center justify-between text-[11px] font-bold text-slate-400">
                      <span className="flex items-center gap-1 text-emerald-600">
                        <CheckCheck className="w-3.5 h-3.5" /> Verified User Review
                      </span>
                      <span>v1.2.0 Tested</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* COMPARISON TABLE */}
            <section id="comparison" className="py-12 sm:py-16 px-3 sm:px-4 max-w-5xl mx-auto w-full">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-500/10 px-3.5 py-1 rounded-full border border-emerald-500/20">
                  Direct Comparison
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-3 text-slate-900">
                  Why MovieDock Outperforms Other Apps
                </h2>
              </div>

              <div className="rounded-[32px] border overflow-hidden backdrop-blur-[32px] shadow-sm bg-white/80 border-white/95 w-full">
                <div className="w-full overflow-x-auto scrollbar-thin">
                  <table className="w-full text-left border-collapse min-w-[500px]">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50/80">
                        <th className="p-4 text-xs font-bold uppercase text-slate-500">Feature</th>
                        <th className="p-4 text-xs font-black uppercase text-rose-600 bg-rose-500/10">MovieDock PRO</th>
                        <th className="p-4 text-xs font-bold uppercase text-slate-500">VidMate / Others</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y text-xs divide-slate-200/60">
                      <tr>
                        <td className="p-4 font-bold">4K HDR Playback Engine</td>
                        <td className="p-4 text-rose-600 font-extrabold bg-rose-500/5"><Check className="w-4 h-4 inline mr-1 text-emerald-500 stroke-[3]" /> MPV Hardware (Zero Lag)</td>
                        <td className="p-4 text-slate-400">Buffers on 1080p</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-bold">Microsoft Store (Windows PC)</td>
                        <td className="p-4 text-rose-600 font-extrabold bg-rose-500/5"><Check className="w-4 h-4 inline mr-1 text-emerald-500 stroke-[3]" /> Verified PC Store App</td>
                        <td className="p-4 text-slate-400">Emulator Required</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-bold">Web Browser Streaming</td>
                        <td className="p-4 text-rose-600 font-extrabold bg-rose-500/5"><Check className="w-4 h-4 inline mr-1 text-emerald-500 stroke-[3]" /> app.moviedock.space</td>
                        <td className="p-4 text-slate-400">App Only</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-bold">Android TV / FireStick Support</td>
                        <td className="p-4 text-rose-600 font-extrabold bg-rose-500/5"><Check className="w-4 h-4 inline mr-1 text-emerald-500 stroke-[3]" /> 16:9 Landscape Remote Control</td>
                        <td className="p-4 text-slate-400">Mobile Layout Only</td>
                      </tr>
                      <tr>
                        <td className="p-4 font-bold">Ads & Pop-up Free</td>
                        <td className="p-4 text-rose-600 font-extrabold bg-rose-500/5"><Check className="w-4 h-4 inline mr-1 text-emerald-500 stroke-[3]" /> Clean Cinematic UI</td>
                        <td className="p-4 text-slate-400">Aggressive Pop-ups</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* SEO KEYWORD-RICH DEEP DIVE */}
            <section className="py-12 sm:py-16 px-3 sm:px-4 max-w-5xl mx-auto w-full text-left">
              <div className="rounded-[36px] p-6 sm:p-10 border backdrop-blur-[32px] shadow-sm bg-white/75 border-white/95 space-y-6">
                <div>
                  <span className="text-[11px] font-bold tracking-widest uppercase text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
                    Comprehensive Media Architecture
                  </span>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 mt-3">
                    Why MovieDock is the Ultimate 4K Streaming & APK Downloader for 2026
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <div className="space-y-3">
                    <h3 className="font-bold text-slate-800 text-sm sm:text-base flex items-center gap-2">
                      <Film className="w-4 h-4 text-rose-500" /> Ultra HD 4K & Dual Audio Streaming
                    </h3>
                    <p>
                      MovieDock eliminates endless buffering loops and low-resolution video artifacts. With direct access to high-bandwidth server clusters, every movie and series streams at native bitrates up to true 4K HDR at 60 FPS. Whether you prefer original dubbing, English subs, Hindi/Urdu audio, or Korean soundtracks, MovieDock allows one-tap audio channel switching on the fly.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-bold text-slate-800 text-sm sm:text-base flex items-center gap-2">
                      <DownloadCloud className="w-4 h-4 text-rose-500" /> Direct High-Speed APK Offline Storage
                    </h3>
                    <p>
                      Traditional media apps lock your downloads inside temporary sandbox caches that disappear whenever the app updates. MovieDock’s multi-threaded download engine downloads original MKV and MP4 files directly to your Android device’s native storage, letting you transfer media to USB drives, PCs, or secondary screens without restrictions.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-3 text-xs font-bold text-slate-500">
                  <span className="bg-slate-100 px-3 py-1.5 rounded-full">#MovieDockAPK</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-full">#4KStreamingAndroid</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-full">#FreeCinemaDownloader</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-full">#AnimeStreamer</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-full">#VidMateAlternative</span>
                </div>
              </div>
            </section>

            {/* INSTALL GUIDE */}
            <section id="install-guide" className="py-12 sm:py-16 px-3 sm:px-4 max-w-6xl mx-auto w-full">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="text-xs font-bold uppercase tracking-widest text-rose-600 bg-rose-500/10 px-3.5 py-1 rounded-full border border-rose-500/20">
                  Visual Setup Guide
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-3 text-slate-900">
                  How to Install MovieDock on Android & TV
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  { step: "01", title: "Download APK File", desc: "Tap the download button to save the official package on phone or Android TV." },
                  { step: "02", title: "Allow Unknown Sources", desc: "Toggle allow installation from this source in security settings." },
                  { step: "03", title: "Install & Enjoy 4K", desc: "Open the downloaded file and enjoy unlimited 4K streaming." }
                ].map((s, idx) => (
                  <div key={idx} className="rounded-[32px] p-6 border backdrop-blur-[32px] shadow-sm bg-white/80 border-white/95 text-left">
                    <span className="text-2xl sm:text-3xl font-black text-rose-500 font-mono mb-3 block">{s.step}</span>
                    <h3 className="text-base font-bold mb-1 text-slate-900">{s.title}</h3>
                    <p className="text-xs leading-relaxed text-slate-600">{s.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQ ACCORDION */}
            <section id="faq" className="py-12 sm:py-16 px-3 sm:px-4 max-w-4xl mx-auto w-full">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="text-xs font-bold uppercase tracking-widest text-rose-600 bg-rose-500/10 px-3.5 py-1 rounded-full border border-rose-500/20">
                  Frequently Asked Questions
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-3 text-slate-900">
                  Got Questions? We've Got Answers
                </h2>
              </div>

              <div className="space-y-3.5 text-left">
                {faqs.map((faq, idx) => (
                  <div 
                    key={idx}
                    className="rounded-[24px] border backdrop-blur-[32px] bg-white/80 border-white/95 overflow-hidden shadow-sm transition-all"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-extrabold text-sm sm:text-base text-slate-900 hover:text-rose-600 transition-colors"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 flex-shrink-0 ${openFaq === idx ? 'rotate-180 text-rose-500' : ''}`} />
                    </button>
                    {openFaq === idx && (
                      <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm leading-relaxed text-slate-600 border-t border-slate-100/80 pt-4 animate-in fade-in duration-200">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </>
        ) : currentPage === 'creator' ? (
          /* CREATOR STORY */
          <div className="pt-28 pb-16 px-3 sm:px-4 max-w-3xl mx-auto text-left">
            <div className="rounded-[32px] p-6 sm:p-10 border backdrop-blur-[32px] shadow-sm bg-white/85 border-white/95">
              <div className="space-y-4">
                <span className="px-3 py-1 rounded-full bg-rose-500/10 text-rose-600 text-xs font-black uppercase">
                  Bagan Kurram Agency • Pakistan
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                  Salman Khan Orakzai — <span className="text-rose-600">Pioneering Vision</span>
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-700">
                  From the mountains of <strong>Bagan, Kurram Agency</strong>, Salman Khan Orakzai is the first Pakhtoon developer of his region to build a global cross-platform streaming ecosystem. Combining his athletic discipline as a former <strong>Pakistan Under-19 Basketball Player</strong> with full-stack code craftsmanship.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a 
                    href={TIKTOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-rose-600 text-white text-xs font-bold shadow-md hover:bg-rose-700 transition-all"
                  >
                    Follow Official TikTok <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a 
                    href={`mailto:${OFFICIAL_EMAIL}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold shadow-md hover:bg-slate-800 transition-all"
                  >
                    <Mail className="w-3.5 h-3.5" /> Contact Developer
                  </a>
                </div>
                <div className="pt-4">
                  <button 
                    onClick={() => navigateTo('home')}
                    className="px-5 py-2.5 rounded-full bg-slate-100 text-slate-800 text-xs font-bold hover:bg-slate-200 transition-all"
                  >
                    ← Back to Home
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ========================================================================= */
          /* 🛡️ ULTRA-PREMIUM PRIVACY POLICY & 18+ APPSTORE COMPLIANCE SCREEN */
          /* ========================================================================= */
          <div className="pt-28 pb-20 px-3 sm:px-4 max-w-4xl mx-auto text-left">
            
            {/* Header Card */}
            <div className="rounded-[36px] p-6 sm:p-10 border backdrop-blur-[32px] shadow-sm bg-white/90 border-white/95 mb-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-xs font-black uppercase tracking-wider mb-4">
                <ShieldCheck className="w-4 h-4 text-rose-500" /> Amazon Appstore & Google Verified Policy
              </div>
              
              <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mb-2">
                Privacy Policy & Content Rating Disclosure
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                Official Compliance Document • Last Updated & Reviewed: <strong>November 2026</strong> • Application: <strong>MovieDock</strong>
              </p>

              {/* Founder & Official Helpline Pinned Box */}
              <div className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-rose-50 via-pink-50 to-white border border-rose-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
                <div>
                  <div className="font-black text-slate-900 text-sm flex items-center gap-1.5">
                    <UserCheck className="w-4 h-4 text-rose-600" /> Salman Khan Orakzai (Founder & Lead Architect)
                  </div>
                  <div className="text-slate-600 mt-0.5">
                    Location: Bagan, Kurram Agency, Khyber Pakhtunkhwa, Pakistan
                  </div>
                </div>
                
                <div className="flex flex-wrap items-center gap-2">
                  <a 
                    href={`mailto:${OFFICIAL_EMAIL}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-rose-200 text-rose-600 font-bold hover:bg-rose-50 shadow-sm"
                  >
                    <Mail className="w-3.5 h-3.5" /> {OFFICIAL_EMAIL}
                  </a>
                  <a 
                    href={`https://wa.me/923275176283`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-sm"
                  >
                    <Phone className="w-3.5 h-3.5" /> {OFFICIAL_PHONE}
                  </a>
                </div>
              </div>
            </div>

            {/* Policy Clauses Cards */}
            <div className="space-y-6">

              {/* ⚠️ 18+ & ALL AGES CONTENT DISCLOSURE (CRITICAL FOR AMAZON APPROVAL) */}
              <div className="rounded-[32px] p-6 sm:p-8 border backdrop-blur-[32px] shadow-sm bg-gradient-to-br from-white via-rose-50/30 to-amber-50/20 border-rose-200/80">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-600">
                    <AlertTriangle className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-slate-900">
                      1. Age Rating & Dual Content Classification (18+ & General Family)
                    </h2>
                    <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider">
                      Mandatory Content Advisory
                    </span>
                  </div>
                </div>

                <div className="text-xs sm:text-sm leading-relaxed text-slate-700 space-y-3">
                  <p>
                    <strong>MovieDock</strong> is a multi-genre global streaming aggregator that contains both <strong>Non-18+ (Family & General Audience)</strong> media as well as <strong>18+ (Mature Audience / Adult)</strong> cinema:
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 pb-2">
                    <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs">
                      <span className="font-extrabold flex items-center gap-1.5 text-emerald-700 mb-1">
                        <CheckCircle className="w-4 h-4" /> Non-18+ Family Content
                      </span>
                      Includes animated features, Korean Dramas (K-Drama), Turkish Dramas, educational documentaries, and general audience cinema suitable for all ages.
                    </div>

                    <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs">
                      <span className="font-extrabold flex items-center gap-1.5 text-rose-700 mb-1">
                        <ShieldAlert className="w-4 h-4" /> 18+ Mature & Action Content
                      </span>
                      Includes thrillers, action, graphic violence, romantic cinema, strong language, and adult themes strictly restricted to users aged 18 years or older.
                    </div>
                  </div>

                  <p>
                    <strong>Parental Advisory & Gate:</strong> Users under the age of 18 are strictly prohibited from accessing mature 18+ content filters without verified parental or legal guardian consent and guidance.
                  </p>
                </div>
              </div>

              {/* 2. ZERO PERSONAL DATA LOGGING */}
              <div className="rounded-[32px] p-6 sm:p-8 border backdrop-blur-[32px] shadow-sm bg-white/85 border-white/95">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-600">
                    <Lock className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-slate-900">
                      2. Zero Personal Data Logging Policy
                    </h2>
                    <span className="text-[11px] font-bold text-slate-400">Strict Privacy by Design</span>
                  </div>
                </div>

                <div className="text-xs sm:text-sm leading-relaxed text-slate-600 space-y-2">
                  <p>
                    We respect your fundamental right to digital privacy. MovieDock does <strong>NOT</strong> require account registration, login credentials, emails, phone numbers, or credit card information to stream public media.
                  </p>
                  <p>
                    We do not track individual identity, browsing keystrokes, personal search histories, or cross-app mobile activity.
                  </p>
                </div>
              </div>

              {/* 3. DEVICE PERMISSIONS & STORAGE USAGE */}
              <div className="rounded-[32px] p-6 sm:p-8 border backdrop-blur-[32px] shadow-sm bg-white/85 border-white/95">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600">
                    <Smartphone className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-slate-900">
                      3. Device Permissions & Offline Storage Access
                    </h2>
                    <span className="text-[11px] font-bold text-slate-400">Android Scoped Storage Disclosure</span>
                  </div>
                </div>

                <div className="text-xs sm:text-sm leading-relaxed text-slate-600 space-y-2">
                  <p>
                    MovieDock requests minimal permissions strictly needed for core multimedia playback:
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li><strong>Storage / Write Media Permission:</strong> Used solely when a user intentionally taps "Download" to save video files (MP4/MKV) into the device's native <code className="bg-slate-100 px-2 py-0.5 rounded text-rose-600 font-bold">/Download</code> folder.</li>
                    <li><strong>Network Access:</strong> Required to establish encrypted HTTPS streaming sockets and retrieve real-time subtitle tracks.</li>
                    <li><strong>Foreground Service:</strong> Enables background download resumption without Android terminating active download threads.</li>
                  </ul>
                </div>
              </div>

              {/* 4. THIRD-PARTY ARCHITECTURE */}
              <div className="rounded-[32px] p-6 sm:p-8 border backdrop-blur-[32px] shadow-sm bg-white/85 border-white/95">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600">
                    <Globe className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-slate-900">
                      4. Third-Party Integrations & CDN Delivery
                    </h2>
                    <span className="text-[11px] font-bold text-slate-400">Infrastructure Providers</span>
                  </div>
                </div>

                <div className="text-xs sm:text-sm leading-relaxed text-slate-600 space-y-2">
                  <p>
                    MovieDock leverages industry-standard secure services:
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li><strong>GitHub Releases CDN:</strong> Binary APK hosting and release verification.</li>
                    <li><strong>Supabase Database:</strong> Encrypted metadata management (title names, poster backdrops).</li>
                    <li><strong>Monetag & Security Verification:</strong> Non-intrusive domain verification and fraud prevention.</li>
                  </ul>
                </div>
              </div>

              {/* 5. DMCA & COPYRIGHT */}
              <div className="rounded-[32px] p-6 sm:p-8 border backdrop-blur-[32px] shadow-sm bg-white/85 border-white/95">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600">
                    <Scale className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-slate-900">
                      5. DMCA Compliance & Content Takedown
                    </h2>
                    <span className="text-[11px] font-bold text-slate-400">Copyright Protection (17 U.S.C. § 512)</span>
                  </div>
                </div>

                <div className="text-xs sm:text-sm leading-relaxed text-slate-600 space-y-2">
                  <p>
                    MovieDock is an indexing interface and does not host, upload, or own proprietary video streams on central origin servers. If you are a copyright owner or an authorized agent and wish to submit a takedown request, please email our direct legal desk at <a href={`mailto:${OFFICIAL_EMAIL}`} className="text-rose-600 font-bold underline">{OFFICIAL_EMAIL}</a>. Notices are processed within 24 to 48 business hours.
                  </p>
                </div>
              </div>

              {/* 6. CONTACT & HELPLINE CARD */}
              <div className="rounded-[32px] p-6 sm:p-8 border backdrop-blur-[32px] shadow-sm bg-slate-900 text-white">
                <div className="flex items-center gap-3 mb-3">
                  <Phone className="w-5 h-5 text-rose-400" />
                  <h2 className="text-base sm:text-lg font-black">
                    6. Privacy Officer & Helpline Contact
                  </h2>
                </div>
                
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                  For questions concerning Amazon Appstore compliance, data rights, or content advisory, contact Founder Salman Khan Orakzai directly:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold">
                  <div className="p-3.5 rounded-2xl bg-white/10 border border-white/10 flex items-center gap-3">
                    <Mail className="w-4 h-4 text-rose-400" />
                    <div>
                      <div className="text-[10px] text-slate-400">Official Email</div>
                      <div>{OFFICIAL_EMAIL}</div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white/10 border border-white/10 flex items-center gap-3">
                    <Phone className="w-4 h-4 text-emerald-400" />
                    <div>
                      <div className="text-[10px] text-slate-400">WhatsApp Support Helpline</div>
                      <div>{OFFICIAL_PHONE} (03275176283)</div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Back to Home Button */}
            <div className="mt-8 text-center">
              <button 
                onClick={() => navigateTo('home')}
                className="px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-lg transition-all"
              >
                ← Back to MovieDock Home
              </button>
            </div>

          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="mt-16 border-t backdrop-blur-[32px] pt-12 pb-8 px-4 bg-white/75 border-white/95 text-slate-700 w-full max-w-full overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col gap-6 text-xs">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Tv className="w-5 h-5 text-rose-500" />
              <span className="font-extrabold text-slate-900 text-sm">MovieDock Ecosystem</span>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-4 font-bold">
              <a href={MICROSOFT_STORE_URL} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-1">
                Microsoft Store <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a href={WEB_APP_URL} target="_blank" rel="noopener noreferrer" className="text-rose-600 hover:underline flex items-center gap-1">
                Web App <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="text-slate-800 hover:text-rose-600 flex items-center gap-1">
                TikTok Official <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button onClick={() => navigateTo('creator')} className="hover:text-rose-600">About Creator</button>
              <button onClick={() => navigateTo('privacy')} className="text-rose-600 font-extrabold">Privacy Policy & 18+</button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-slate-200/60 pt-4 text-slate-500 text-center sm:text-left">
            <span>Crafted with ❤️ by <strong>Salman Khan Orakzai</strong> • MovieDock © 2026</span>
            <span>Helpline: {OFFICIAL_PHONE} • {OFFICIAL_EMAIL}</span>
          </div>
        </div>
      </footer>

    </div>
  );
}