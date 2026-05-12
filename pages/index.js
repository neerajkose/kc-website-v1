import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
  lazy,
  Suspense,
} from 'react';
import Head from 'next/head';
import Image from 'next/image';
import emailjs from '@emailjs/browser';

// React Icons imports
import {
  FiSun,
  FiMoon,
  FiMenu,
  FiX,
  FiCheckCircle,
  FiPhone,
  FiMail,
  FiMapPin,
  FiAward,
  FiHeart,
  FiClock,
  FiUsers,
  FiCpu,
  FiShield,
  FiDollarSign,
  FiHeadphones,
  FiArrowRight,
  FiArrowUp,
  FiInstagram,
  FiFacebook,
  FiLinkedin,
  FiCheck,
  FiImage,
} from 'react-icons/fi';

import {
  GiDrill,
  GiRuler,
  GiWaterDrop,
  GiHouse,
  GiCardboardBox,
} from 'react-icons/gi';

import { SiWhatsapp } from 'react-icons/si';

// Lazy load non-critical components
const Toast = lazy(() => import('../components/Toast'));
const Lightbox = lazy(() => import('../components/Lightbox'));

import { useActiveSection } from '../components/useActiveSection';
import { useReveal } from '../components/useReveal';

import {
  ADDRESS,
  EMAIL,
  GALLERY,
  MAP_LAT,
  MAP_LNG,
  PHONE,
  SERVICES,
} from '../lib/content';
import { getDict, LANGS, LANG_STORAGE_KEY } from '../lib/i18n';
import { getInitialTheme, setTheme } from '../lib/theme';

const SECTION_IDS = ['home', 'about', 'services', 'why', 'gallery', 'contact'];

// Optimized image URLs with proper dimensions
const IMAGES = {
  hero: '/main-banner.jpeg',
  heroMobile: '/main-banner.jpeg',
  about1: '/about1.jpeg',
  about2: '/about2.jpeg',
  about3: '/about3.jpeg',
  about4: '/about4.jpeg',
  jcb: 'https://images.unsplash.com/photo-1541976590-713941681591?w=600&h=400&fit=crop&q=80',
  excavation:
    'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&h=400&fit=crop&q=80',
  leveling:
    'https://images.unsplash.com/photo-1578048123635-1a09afc1e773?w=600&h=400&fit=crop&q=80',
  pond: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&h=400&fit=crop&q=80',
  material:
    'https://images.unsplash.com/photo-1541976590-713941681591?w=600&h=400&fit=crop&q=80',
};

const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/kose_construction_48',
  facebook: 'https://facebook.com/yourusername',
  linkedin: 'https://linkedin.com/company/yourcompany',
};

// Utility functions
const safeGetStorage = (key, fallback) => {
  if (typeof window === 'undefined') return fallback;
  try {
    return window.localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
};

const safeSetStorage = (key, value) => {
  try {
    window.localStorage.setItem(key, value);
  } catch {}
};

const cx = (...classes) => classes.filter(Boolean).join(' ');

const whatsappLink = () =>
  `https://wa.me/91${PHONE}?text=${encodeURIComponent('Hello, I want to inquire about your services.')}`;

const mapEmbedUrl = () =>
  `https://www.google.com/maps?q=${encodeURIComponent(`${MAP_LAT},${MAP_LNG}`)}&z=16&output=embed`;

const isEmailValid = (value) => {
  if (!value || value.trim() === '') return true; // Empty is valid (optional)
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value || '');
};
const onlyDigits = (value) => (value || '').replace(/[^\d]/g, '');

const validate = (form) => {
  const errors = {};
  const name = (form.name || '').trim();
  const mobile = onlyDigits(form.mobile || '').trim();
  const email = (form.email || '').trim();
  const service = (form.service || '').trim();
  const message = (form.message || '').trim();

  if (name.length < 2) errors.name = 'min2';
  if (mobile.length < 10) errors.mobile = 'min10';
  // Email is now optional - only validate if provided
  if (email && !isEmailValid(email)) errors.email = 'email';
  if (!service) errors.service = 'required';
  if (message.length < 10) errors.message = 'min10';
  return errors;
};

const serviceIconMap = {
  jcb: GiHouse,
  excavation: GiDrill,
  leveling: GiRuler,
  pond: GiWaterDrop,
  material: GiCardboardBox,
};

const serviceIconName = (icon) => serviceIconMap[icon] || GiHouse;

// Optimized SectionHeading component
const SectionHeading = React.memo(({ eyebrow, title, desc }) => (
  <div className='max-w-4xl text-center lg:text-left'>
    {eyebrow && (
      <div className='animate-fade-in-up mx-auto w-fit lg:mx-0'>
        <span className='inline-flex items-center gap-2 rounded-full border border-blue-200/50 bg-gradient-to-r from-blue-50 to-cyan-50 px-4 py-2 text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 dark:border-blue-700/50 dark:from-blue-950/50 dark:to-cyan-950/50 dark:from-blue-400 dark:to-cyan-400'>
          <span className='relative flex h-2.5 w-2.5'>
            <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 opacity-75' />
            <span className='relative inline-flex h-2.5 w-2.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500' />
          </span>
          {eyebrow}
        </span>
      </div>
    )}
    <h2 className='mt-8 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 bg-clip-text text-transparent dark:from-white dark:via-slate-100 dark:to-slate-200'>
      {title}
    </h2>
    {desc && (
      <p className='mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300 lg:mx-0 lg:text-xl'>
        {desc}
      </p>
    )}
  </div>
));

SectionHeading.displayName = 'SectionHeading';

// Optimized StatCard
const StatCard = React.memo(({ number, label, icon: IconComponent, delay }) => (
  <div
    className='group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/80 to-white/40 p-6 text-center shadow-lg backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl dark:from-slate-800/80 dark:to-slate-700/40'
    data-scroll
    data-scroll-delay={delay}>
    <div className='absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100' />
    <div className='relative z-10'>
      <div className='mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 transition-all duration-300 group-hover:scale-110'>
        <IconComponent className='h-7 w-7 text-blue-600 transition-transform dark:text-blue-400' />
      </div>
      <div className='text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 sm:text-4xl dark:from-blue-400 dark:to-cyan-400'>
        {number}
      </div>
      <div className='mt-2 text-sm font-semibold text-slate-700 dark:text-slate-300'>
        {label}
      </div>
    </div>
  </div>
));

StatCard.displayName = 'StatCard';

// Optimized TestimonialCard
const TestimonialCard = React.memo(({ name, role, content, rating, image }) => (
  <div
    className='group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/80 to-white/40 p-6 shadow-lg backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl dark:from-slate-800/80 dark:to-slate-700/40'
    data-scroll>
    <div className='absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100' />
    <div className='relative z-10'>
      <div className='flex items-center gap-4'>
        <div className='relative h-14 w-14 overflow-hidden rounded-full border-2 border-blue-500/30 bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-800 dark:to-cyan-800'>
          <Image
            src={image}
            alt={name}
            fill
            className='object-cover'
            sizes='56px'
          />
        </div>
        <div>
          <h4 className='font-bold text-slate-900 dark:text-white'>{name}</h4>
          <p className='text-xs font-medium text-slate-500 dark:text-slate-400'>
            {role}
          </p>
        </div>
      </div>
      <div className='mt-4 flex gap-1'>
        {[...Array(rating)].map((_, i) => (
          <svg
            key={i}
            className='h-4 w-4 fill-current text-yellow-400'
            viewBox='0 0 20 20'>
            <path d='M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z' />
          </svg>
        ))}
      </div>
      <p className='mt-3 text-sm italic leading-relaxed text-slate-600 dark:text-slate-300'>
        "{content}"
      </p>
    </div>
  </div>
));

TestimonialCard.displayName = 'TestimonialCard';

// Optimized WhyCard
const WhyCard = React.memo(
  ({ icon: IconComponent, title, description, delay }) => (
    <div
      className='group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/80 to-white/40 p-6 shadow-lg backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl dark:from-slate-800/80 dark:to-slate-700/40'
      data-scroll
      data-scroll-delay={delay}>
      <div className='absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100' />
      <div className='relative z-10'>
        <div className='mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 transition-all duration-300 group-hover:scale-110'>
          <IconComponent className='h-6 w-6 text-blue-600 dark:text-blue-400' />
        </div>
        <h3 className='text-xl font-bold text-slate-900 dark:text-white'>
          {title}
        </h3>
        <p className='mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300'>
          {description}
        </p>
      </div>
    </div>
  ),
);

WhyCard.displayName = 'WhyCard';

// Loading fallback component
const LoadingFallback = () => (
  <div className='flex min-h-[200px] items-center justify-center'>
    <div className='h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent' />
  </div>
);

export default function HomePage() {
  useReveal();
  const heroRef = useRef(null);

  const [lang, setLang] = useState('en');
  const [theme, setThemeState] = useState('light');
  const dict = useMemo(() => getDict(lang), [lang]);

  const active = useActiveSection(SECTION_IDS);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [toast, setToast] = useState({ type: 'success', message: '' });

  const [filter, setFilter] = useState('all');
  const [lightbox, setLightbox] = useState({ open: false, src: '', alt: '' });
  const [headerSolid, setHeaderSolid] = useState(false);

  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    service: '',
    message: '',
  });
  const [touched, setTouched] = useState({});
  const [sending, setSending] = useState(false);

  // Initialize theme and language
  useEffect(() => {
    const savedLang = safeGetStorage(LANG_STORAGE_KEY, 'en');
    const savedTheme = getInitialTheme();
    setLang(savedLang);
    setThemeState(savedTheme);

    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', savedLang);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }
  }, []);

  // Handle scroll for header
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setHeaderSolid(window.scrollY > 8);
          ticking = false;
        });
        ticking = true;
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Update document language
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', lang);
    }
  }, [lang]);

  const onChangeLang = (e) => {
    const next = e.target.value;
    setLang(next);
    safeSetStorage(LANG_STORAGE_KEY, next);
  };

  const onToggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setThemeState(next);
    setTheme(next);
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', next === 'dark');
    }
  };

  // Create a default gallery with working images
  const defaultGallery = useMemo(
    () => [
      { id: 1, src: IMAGES.jcb, alt: 'JCB Excavator at Work', category: 'jcb' },
      {
        id: 2,
        src: IMAGES.excavation,
        alt: 'Excavation Work in Progress',
        category: 'excavation',
      },
      {
        id: 3,
        src: IMAGES.leveling,
        alt: 'Land Leveling Service',
        category: 'level',
      },
      {
        id: 4,
        src: IMAGES.pond,
        alt: 'Pond Digging Service',
        category: 'pond',
      },
      {
        id: 5,
        src: IMAGES.material,
        alt: 'Construction Material Supply',
        category: 'material',
      },
      {
        id: 6,
        src: IMAGES.jcb,
        alt: 'Heavy Equipment Operation',
        category: 'jcb',
      },
      {
        id: 7,
        src: IMAGES.excavation,
        alt: 'Site Excavation',
        category: 'excavation',
      },
      {
        id: 8,
        src: IMAGES.leveling,
        alt: 'Precision Leveling Work',
        category: 'level',
      },
      {
        id: 9,
        src: IMAGES.pond,
        alt: 'Farm Pond Construction',
        category: 'pond',
      },
      {
        id: 10,
        src: IMAGES.material,
        alt: 'Quality Material Supply',
        category: 'material',
      },
      { id: 11, src: IMAGES.jcb, alt: 'JCB Services', category: 'jcb' },
      {
        id: 12,
        src: IMAGES.excavation,
        alt: 'Deep Excavation',
        category: 'excavation',
      },
    ],
    [],
  );

  // Use default gallery if GALLERY is empty or doesn't have valid images
  const galleryData = useMemo(() => {
    if (GALLERY && GALLERY.length > 0 && GALLERY[0].src) {
      const hasValidSrc = GALLERY.some(
        (item) =>
          item.src && (item.src.startsWith('http') || item.src.startsWith('/')),
      );
      if (hasValidSrc) {
        return GALLERY.map((item, index) => ({
          ...item,
          id: item.id || index,
          category: item.category || 'all',
        }));
      }
    }
    return defaultGallery;
  }, [defaultGallery]);

  const filteredGallery = useMemo(() => {
    if (filter === 'all') {
      return galleryData;
    }
    return galleryData.filter((item) => item.category === filter);
  }, [filter, galleryData]);

  const errors = useMemo(() => validate(form), [form]);

  const fieldError = (key) => (touched[key] ? errors[key] : '');

  const onBlur = (key) => {
    setTouched((s) => ({ ...s, [key]: true }));
  };

  const scrollToContact = useCallback(() => {
    const el =
      typeof document !== 'undefined'
        ? document.getElementById('contact')
        : null;
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();

    setTouched({
      name: true,
      mobile: true,
      email: true,
      service: true,
      message: true,
    });

    const nowErrors = validate(form);
    if (Object.keys(nowErrors).length) return;

    const serviceId = 'service_riyq1as';
    const templateId = 'template_8ac48yl';
    const publicKey = 'rW_p4GYnUB0LJqPXZ';

    if (!serviceId || !templateId || !publicKey) {
      setToast({ type: 'error', message: dict.failure });
      return;
    }

    setSending(true);
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim() || 'no-email-provided@example.com',
          mobile: onlyDigits(form.mobile),
          service_required: form.service,
          message: form.message.trim(),
          to_email: EMAIL,
        },
        { publicKey },
      );

      setToast({ type: 'success', message: dict.success });
      setTimeout(() => {
        setForm({
          name: '',
          mobile: '',
          email: '',
          service: '',
          message: '',
        });
        setTouched({});
      }, 1300);
    } catch {
      setToast({ type: 'error', message: dict.failure });
    } finally {
      setSending(false);
    }
  };

  const structuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: dict.brand,
      address: {
        '@type': 'PostalAddress',
        streetAddress: ADDRESS,
        addressRegion: 'Madhya Pradesh',
        addressCountry: 'IN',
      },
      telephone: PHONE,
      email: EMAIL,
      geo: { '@type': 'GeoCoordinates', latitude: MAP_LAT, longitude: MAP_LNG },
      areaServed: 'Betul, Madhya Pradesh',
      url: typeof window !== 'undefined' ? window.location.href : '',
    }),
    [dict.brand],
  );

  const navItems = [
    ['home', dict.nav_home],
    ['about', dict.nav_about],
    ['services', dict.nav_services],
    ['why', dict.nav_why],
    ['gallery', dict.nav_gallery],
    ['contact', dict.nav_contact],
  ];

  const stats = [
    { number: '12+', label: 'Years of Excellence', icon: FiAward, delay: '0s' },
    {
      number: '850+',
      label: 'Projects Completed Successfully',
      icon: FiCheckCircle,
      delay: '0.1s',
    },
    {
      number: '100%',
      label: 'Client Satisfaction Guaranteed',
      icon: FiHeart,
      delay: '0.2s',
    },
    {
      number: '24/7',
      label: 'Emergency Support Available',
      icon: FiClock,
      delay: '0.3s',
    },
  ];

  const whyChooseUs = [
    {
      icon: FiUsers,
      title: 'Expert Team of Professionals',
      description:
        'Highly skilled and experienced operators with over a decade of industry expertise, ensuring precision and quality in every project.',
      delay: '0s',
    },
    {
      icon: FiCpu,
      title: 'State-of-the-Art Equipment',
      description:
        'Latest machinery and construction equipment including JCB, excavators, and bulldozers for efficient and timely project completion.',
      delay: '0.1s',
    },
    {
      icon: FiClock,
      title: 'On-Time Project Delivery',
      description:
        'Commitment to completing projects within deadlines without compromising on quality, backed by efficient project management.',
      delay: '0.2s',
    },
    {
      icon: FiShield,
      title: 'Safety-First Approach',
      description:
        'Strict adherence to safety protocols, industry standards, and regular equipment maintenance for maximum site safety.',
      delay: '0.3s',
    },
    {
      icon: FiDollarSign,
      title: 'Competitive & Transparent Pricing',
      description:
        'Best rates in the market with no hidden costs. Get detailed quotations and value-for-money services every time.',
      delay: '0.4s',
    },
    {
      icon: FiHeadphones,
      title: '24/7 Dedicated Support',
      description:
        'Round-the-clock customer support team ready to assist you with inquiries, updates, and emergency assistance anytime.',
      delay: '0.5s',
    },
  ];

  const testimonials = [
    {
      name: 'Action for Social Advertisement (ASA)',
      role: 'NGO, Bhopal',
      content:
        'Kose Construction was engaged by our NGO for the construction of Doha Modal and Dam projects. The team demonstrated exceptional professionalism, technical expertise, and commitment to quality throughout the project. They successfully delivered the infrastructure on time and within budget, meeting all our specifications. We are satisfied with their workmanship and dedication to community development projects.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/1.jpg',
    },
    {
      name: 'Betul Biofuel Pvt Ltd.',
      role: 'Corporate Client',
      content:
        'We hired Kose Construction for our industrial facility development. Their professional approach, modern equipment, and skilled workforce delivered outstanding results. They understood our requirements and completed the project within the committed timeline. A reliable choice for corporate construction needs.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/1.jpg',
    },
    {
      name: 'Radha Swami Satsang Vyas Betul',
      role: 'Community Organization',
      content:
        'Kose Construction regularly supplies quality construction materials for our projects in Betul. Their service is reliable, delivery is always on time, and the material quality is excellent. We are very satisfied with their professional approach and support.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/1.jpg',
    },
  ];

  const benefits = [
    '⚡ 30-Minute Response Time',
    '👷 Certified Expert Operators',
    '🏗️ Modern Equipment Fleet',
    '💰 Best Price Guarantee',
    '📋 Free Site Consultation',
    '✅ Quality Workmanship',
  ];

  const ThemeIcon = theme === 'light' ? FiMoon : FiSun;

  return (
    <>
      <Head>
        <title>{dict.seo_title}</title>
        <meta
          name='description'
          content={dict.seo_desc}
        />
        <meta
          name='keywords'
          content={dict.seo_keywords}
        />
        <meta
          name='viewport'
          content='width=device-width, initial-scale=1, viewport-fit=cover'
        />
        <meta
          property='og:title'
          content={dict.seo_title}
        />
        <meta
          property='og:description'
          content={dict.seo_desc}
        />
        <meta
          property='og:type'
          content='website'
        />
        <meta
          property='og:image'
          content={IMAGES.hero}
        />
        <meta
          name='theme-color'
          content='#2563eb'
        />
        <link
          rel='preconnect'
          href='https://images.unsplash.com'
        />
        <link
          rel='dns-prefetch'
          href='https://images.unsplash.com'
        />
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>

      {/* Skip to content link for accessibility */}
      <a
        href='#main'
        className='sr-only focus:not-sr-only fixed left-4 top-4 z-[60] rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg outline-none ring-2 ring-blue-500 dark:bg-slate-900 dark:text-white'>
        Skip to content
      </a>

      {/* Animated Background */}
      <div className='fixed inset-0 -z-10 overflow-hidden'>
        <div className='absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950/30' />
        <div className='absolute -top-1/4 -left-1/4 h-96 w-96 animate-blob rounded-full bg-gradient-to-br from-blue-400/30 to-cyan-400/20 opacity-50 blur-3xl dark:opacity-30' />
        <div
          className='absolute -bottom-1/4 -right-1/4 h-96 w-96 animate-blob rounded-full bg-gradient-to-br from-cyan-400/30 to-blue-400/20 opacity-50 blur-3xl dark:opacity-30'
          style={{ animationDelay: '2s' }}
        />
        <div
          className='absolute top-1/3 left-1/3 h-80 w-80 animate-blob rounded-full bg-gradient-to-br from-blue-300/20 to-cyan-300/10 opacity-40 blur-3xl dark:opacity-20'
          style={{ animationDelay: '4s' }}
        />
      </div>

      {/* Header */}
      <header
        className={cx(
          'fixed top-0 z-50 w-full transition-all duration-300',
          headerSolid
            ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200/50 shadow-lg dark:bg-slate-950/90 dark:border-slate-700/50'
            : 'bg-transparent',
        )}>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <div className='flex h-16 items-center justify-between gap-4 sm:h-20'>
            {/* Logo Section */}
            <a
              className='group flex flex-shrink-0 items-center gap-3 transition-all duration-300 hover:scale-105'
              href='#home'
              onClick={() => setMobileOpen(false)}>
              <div className='relative'>
                <div className='absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-60' />
                <div className='relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-blue-600 to-cyan-600 p-0.5 shadow-lg transition-all duration-300 group-hover:shadow-xl sm:h-12 sm:w-12'>
                  <div className='relative h-full w-full overflow-hidden rounded-lg bg-white'>
                    <Image
                      src='/kc-logo.jpeg'
                      alt={`${dict.brand} Logo`}
                      fill
                      className='object-contain p-1'
                      sizes='(max-width: 640px) 40px, 48px'
                      priority
                    />
                  </div>
                </div>
              </div>
              <div className='hidden flex-col sm:flex'>
                <span className='text-sm font-black leading-tight bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-400'>
                  {dict.brand}
                </span>
                <span className='text-xs text-slate-500 dark:text-slate-400'>
                  Construction & Excavation
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className='hidden lg:flex lg:items-center lg:gap-1'>
              {navItems.map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={active === id ? 'page' : undefined}
                  className={cx(
                    'relative rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all duration-200',
                    active === id
                      ? 'text-blue-600 dark:text-cyan-400'
                      : 'text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-cyan-400',
                  )}>
                  {label}
                  {active === id && (
                    <span className='absolute bottom-0 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500' />
                  )}
                </a>
              ))}
            </nav>

            {/* Right Controls */}
            <div className='flex items-center gap-2 sm:gap-3'>
              <select
                className='hidden rounded-lg border border-slate-300 bg-white/80 px-3 py-2 text-sm text-slate-800 shadow-sm outline-none transition-all hover:border-blue-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 sm:block dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-cyan-500 dark:focus:border-cyan-500 dark:focus:ring-cyan-500/20'
                value={lang}
                onChange={onChangeLang}
                aria-label='Select language'>
                {LANGS.map((l) => (
                  <option
                    key={l.code}
                    value={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>

              <button
                className='flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white/80 text-slate-700 shadow-sm transition-all hover:scale-105 hover:border-blue-500 active:scale-95 sm:h-10 sm:w-10 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:border-cyan-500'
                onClick={onToggleTheme}
                aria-label='Toggle theme'
                type='button'>
                <ThemeIcon className='h-4 w-4 sm:h-5 sm:w-5' />
              </button>

              <button
                className='flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white/80 text-slate-700 shadow-sm transition-all hover:scale-105 active:scale-95 lg:hidden dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-300'
                onClick={() => setMobileOpen(true)}
                aria-label='Open menu'
                type='button'>
                <FiMenu className='h-5 w-5' />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className='fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden'
          role='dialog'
          aria-modal='true'
          onClick={() => setMobileOpen(false)}>
          <div
            className='absolute right-0 top-0 h-full w-full max-w-sm overflow-y-auto bg-gradient-to-b from-white to-slate-50 p-6 shadow-2xl duration-300 dark:from-slate-950 dark:to-slate-900'
            onClick={(e) => e.stopPropagation()}>
            <div className='mb-8 flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-700'>
              <div className='flex items-center gap-3'>
                <div className='relative h-10 w-10 overflow-hidden rounded-xl bg-gradient-to-br from-blue-600 to-cyan-600 p-0.5 shadow-lg'>
                  <div className='relative h-full w-full overflow-hidden rounded-lg bg-white'>
                    <Image
                      src='/kc-logo.jpeg'
                      alt='Logo'
                      fill
                      className='object-contain p-1'
                      sizes='40px'
                    />
                  </div>
                </div>
                <span className='text-lg font-black bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-400'>
                  {dict.brand}
                </span>
              </div>
              <button
                className='flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white/80 text-slate-700 shadow-sm transition-all hover:scale-105 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-300'
                onClick={() => setMobileOpen(false)}
                aria-label='Close menu'
                type='button'>
                <FiX className='h-5 w-5' />
              </button>
            </div>

            <div className='mb-8 space-y-1'>
              {navItems.map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setMobileOpen(false)}
                  className='block rounded-lg px-4 py-3 font-semibold text-slate-800 transition-all hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 dark:text-slate-300 dark:hover:from-blue-950/30 dark:hover:to-cyan-950/30'>
                  {label}
                </a>
              ))}
            </div>

            <div className='space-y-3 border-t border-slate-200 pt-8 dark:border-slate-700'>
              <a
                className='flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-4 py-3 font-semibold text-white transition-all hover:scale-105 active:scale-95'
                href={`tel:${PHONE}`}>
                <FiPhone className='h-5 w-5' />
                {dict.cta_call}
              </a>
              <a
                className='flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-green-500 to-green-600 px-4 py-3 font-semibold text-white transition-all hover:scale-105 active:scale-95'
                href={whatsappLink()}
                target='_blank'
                rel='noopener noreferrer'>
                <SiWhatsapp className='h-5 w-5' />
                {dict.cta_whatsapp}
              </a>
            </div>

            <div className='mt-8 border-t border-slate-200 pt-6 dark:border-slate-700'>
              <label className='mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-300'>
                Language
              </label>
              <select
                className='w-full rounded-lg border border-slate-300 bg-white/80 px-3 py-2 text-sm text-slate-800 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-200'
                value={lang}
                onChange={onChangeLang}>
                {LANGS.map((l) => (
                  <option
                    key={l.code}
                    value={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      <main
        id='main'
        className='pt-16 sm:pt-20'>
        {/* Hero Section */}
        <section
          id='home'
          ref={heroRef}
          className='relative flex min-h-screen items-center overflow-hidden'>
          <div className='absolute inset-0 z-0'>
            <picture>
              <source
                media='(max-width: 768px)'
                srcSet={IMAGES.heroMobile}
              />
              <Image
                src={IMAGES.hero}
                alt='Construction site with heavy equipment'
                fill
                className='object-cover'
                priority
                sizes='100vw'
              />
            </picture>
            <div className='absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/50 dark:from-slate-950/97 dark:via-slate-950/90 dark:to-slate-950/70' />
            <div className='absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent dark:from-slate-950' />
          </div>

          <div className='relative z-20 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-32 lg:px-8'>
            <div className='max-w-4xl mx-auto text-center lg:text-left lg:mx-0'>
              <div
                className='animate-fade-in-up inline-block'
                data-scroll>
                <div className='inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md'>
                  <span className='relative flex h-2.5 w-2.5'>
                    <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75' />
                    <span className='relative inline-flex h-2.5 w-2.5 rounded-full bg-white' />
                  </span>
                  🏗️ Welcome to {dict.brand} - Your Trusted Construction Partner
                </div>
              </div>

              <h1
                className='animate-fade-in-up mt-6 text-4xl font-black leading-tight tracking-tight text-white drop-shadow-2xl sm:text-5xl lg:text-7xl'
                data-scroll
                data-scroll-speed='0.5'>
                {dict.hero_h1}
              </h1>

              <p
                className='animate-fade-in-up mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-white/95 drop-shadow-lg sm:text-xl'
                data-scroll
                data-scroll-delay='0.1'>
                {dict.hero_sub} We combine expertise, modern equipment, and
                dedicated service to bring your construction dreams to life.
              </p>

              <div
                className='animate-fade-in-up mt-8 flex flex-wrap justify-center lg:justify-start gap-4'
                data-scroll
                data-scroll-delay='0.2'>
                <a
                  className='group relative flex items-center gap-3 overflow-hidden rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-4 font-bold text-white shadow-lg transition-all hover:scale-105 active:scale-95'
                  href={`tel:${PHONE}`}>
                  <FiPhone className='h-5 w-5' />
                  Call Now: {PHONE}
                  <div className='absolute inset-0 -translate-x-full transform bg-white/20 transition-transform duration-300 group-hover:translate-x-0' />
                </a>
                <a
                  className='group relative flex items-center gap-3 overflow-hidden rounded-lg bg-gradient-to-r from-green-500 to-green-600 px-8 py-4 font-bold text-white shadow-lg transition-all hover:scale-105 active:scale-95'
                  href={whatsappLink()}
                  target='_blank'
                  rel='noopener noreferrer'>
                  <SiWhatsapp className='h-5 w-5' />
                  WhatsApp Inquiry
                  <div className='absolute inset-0 -translate-x-full transform bg-white/20 transition-transform duration-300 group-hover:translate-x-0' />
                </a>
                <button
                  className='rounded-lg border-2 border-white/40 bg-white/15 px-8 py-4 font-bold text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-white/25 active:scale-95'
                  onClick={scrollToContact}
                  type='button'>
                  Get Free Quote →
                </button>
              </div>

              <div
                className='animate-fade-in-up mt-8 flex flex-wrap justify-center lg:justify-start gap-3'
                data-scroll
                data-scroll-delay='0.3'>
                {benefits.map((t) => (
                  <span
                    key={t}
                    className='inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md'>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className='mt-20 grid grid-cols-2 gap-4 sm:mt-24 sm:grid-cols-4 sm:gap-6'>
              {stats.map((stat, i) => (
                <StatCard
                  key={i}
                  number={stat.number}
                  label={stat.label}
                  icon={stat.icon}
                  delay={stat.delay}
                />
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section
          id='about'
          className='scroll-mt-16 py-20 sm:py-28'>
          <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
            <SectionHeading
              eyebrow='About Us'
              title='Building Excellence Since 2012'
              desc='Kose Construction has been at the forefront of the construction industry, delivering quality, reliability, and excellence in every project we undertake.'
            />

            <div className='mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20'>
              <div
                className='grid grid-cols-2 gap-4'
                data-scroll>
                <div className='space-y-4'>
                  <div className='group relative h-56 overflow-hidden rounded-2xl shadow-xl sm:h-64'>
                    <Image
                      src={IMAGES.about1}
                      alt='Heavy equipment at work'
                      fill
                      className='object-cover transition duration-700 group-hover:scale-110'
                      sizes='(max-width: 768px) 50vw, 33vw'
                    />
                    <div className='absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100' />
                  </div>
                  <div className='group relative h-64 overflow-hidden rounded-2xl shadow-xl sm:h-72'>
                    <Image
                      src={IMAGES.about2}
                      alt='Construction site overview'
                      fill
                      className='object-cover transition duration-700 group-hover:scale-110'
                      sizes='(max-width: 768px) 50vw, 33vw'
                    />
                    <div className='absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100' />
                  </div>
                </div>
                <div className='space-y-4 pt-8 sm:pt-16'>
                  <div className='group relative h-64 overflow-hidden rounded-2xl shadow-xl sm:h-72'>
                    <Image
                      src={IMAGES.about3}
                      alt='Professional team working'
                      fill
                      className='object-cover transition duration-700 group-hover:scale-110'
                      sizes='(max-width: 768px) 50vw, 33vw'
                    />
                    <div className='absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100' />
                  </div>
                  <div className='group relative h-56 overflow-hidden rounded-2xl shadow-xl sm:h-64'>
                    <Image
                      src={IMAGES.about4}
                      alt='Modern construction equipment'
                      fill
                      className='object-cover transition duration-700 group-hover:scale-110'
                      sizes='(max-width: 768px) 50vw, 33vw'
                    />
                    <div className='absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100' />
                  </div>
                </div>
              </div>

              <div className='grid gap-6'>
                <p className='text-lg leading-relaxed text-slate-600 dark:text-slate-300'>
                  Over the past decade, Kose Construction has established itself
                  as a premier construction and excavation company in Betul and
                  surrounding areas. Our commitment to quality, safety, and
                  customer satisfaction has made us the preferred choice for
                  hundreds of satisfied clients.
                </p>
                <div className='grid gap-5'>
                  {[
                    {
                      title: '100+ Expert Team Members',
                      desc: 'Our skilled workforce includes certified operators, engineers, and support staff.',
                    },
                    {
                      title: 'Modern Equipment Fleet',
                      desc: 'We maintain a fleet of 50+ heavy machinery including JCBs, excavators, and bulldozers.',
                    },
                    {
                      title: 'Quality Assurance',
                      desc: 'Every project undergoes rigorous quality checks and follows industry best practices.',
                    },
                    {
                      title: 'Eco-Friendly Practices',
                      desc: 'We adopt sustainable construction methods and minimize environmental impact.',
                    },
                  ].map((c, i) => (
                    <div
                      key={c.title}
                      className='group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/80 to-white/40 p-5 shadow-lg backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:shadow-xl dark:from-slate-800/80 dark:to-slate-700/40'
                      data-scroll
                      data-scroll-delay={`${i * 0.1}s`}>
                      <div className='absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100' />
                      <div className='relative flex items-start gap-4'>
                        <div className='flex-shrink-0 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-2 transition-all duration-500 group-hover:scale-110'>
                          <FiCheck className='h-5 w-5 text-blue-600 dark:text-blue-400' />
                        </div>
                        <div>
                          <h3 className='text-lg font-bold text-slate-900 dark:text-white'>
                            {c.title}
                          </h3>
                          <p className='mt-1 text-sm text-slate-600 dark:text-slate-300'>
                            {c.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section
          id='services'
          className='scroll-mt-16 bg-gradient-to-b from-slate-50 to-white py-20 sm:py-28 dark:from-slate-900/50 dark:to-slate-900'>
          <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
            <SectionHeading
              eyebrow='Our Services'
              title='Comprehensive Construction Solutions'
              desc='From excavation to material supply, we offer a complete range of construction services tailored to your needs.'
            />

            <div className='mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
              {SERVICES.map((s, i) => {
                const k = `s_${s.key}`;
                const entry = dict[k];
                const IconComponent = serviceIconName(s.icon);
                return (
                  <div
                    key={s.key}
                    className='group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/80 to-white/40 p-6 shadow-lg backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl dark:from-slate-800/80 dark:to-slate-700/40'
                    data-scroll
                    data-scroll-delay={`${i * 0.05}s`}>
                    <div className='absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100' />
                    <div className='relative z-10'>
                      <div className='mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 transition-all duration-300 group-hover:scale-110'>
                        <IconComponent className='h-7 w-7 text-blue-600 dark:text-blue-400' />
                      </div>
                      <h3 className='text-xl font-bold text-slate-900 dark:text-white'>
                        {entry?.title}
                      </h3>
                      <p className='mt-2 text-sm text-slate-600 dark:text-slate-300'>
                        {entry?.desc}
                      </p>
                      <button
                        onClick={scrollToContact}
                        className='mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-600 transition-all duration-300 group-hover:gap-3 dark:text-cyan-400'
                        type='button'>
                        Get Quote
                        <FiArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-1' />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section
          id='why'
          className='scroll-mt-16 py-20 sm:py-28'>
          <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
            <SectionHeading
              eyebrow='Why Choose Us'
              title='We Deliver Excellence in Every Project'
              desc='Discover what makes Kose Construction the preferred choice for hundreds of satisfied customers across the region.'
            />

            <div className='mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
              {whyChooseUs.map((item, index) => (
                <WhyCard
                  key={index}
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                  delay={item.delay}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className='bg-gradient-to-b from-white to-slate-50 py-20 sm:py-28 dark:from-slate-900 dark:to-slate-900/50'>
          <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
            <SectionHeading
              eyebrow='Client Testimonials'
              title='What Our Clients Say'
              desc="Don't just take our word for it - hear from our satisfied customers about their experience with Kose Construction."
            />

            <div className='mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
              {testimonials.map((testimonial, i) => (
                <TestimonialCard
                  key={i}
                  {...testimonial}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section
          id='gallery'
          className='scroll-mt-16 py-20 sm:py-28'>
          <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
            <SectionHeading
              eyebrow='Our Work'
              title='Project Gallery'
              desc='Browse through our portfolio of successful projects showcasing our expertise and quality workmanship.'
            />

            <div className='mt-8 flex flex-wrap justify-center gap-2 sm:mt-12 sm:gap-3'>
              {[
                { id: 'all', label: 'All Projects' },
                { id: 'jcb', label: 'JCB Services' },
                { id: 'excavation', label: 'Excavation' },
                { id: 'level', label: 'Land Leveling' },
                { id: 'pond', label: 'Pond Construction' },
                { id: 'material', label: 'Material Supply' },
              ].map((f) => (
                <button
                  key={f.id}
                  className={cx(
                    'rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-300',
                    filter === f.id
                      ? 'scale-105 bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                      : 'border border-slate-300 bg-white/80 text-slate-700 shadow-sm backdrop-blur-sm transition-all hover:scale-105 hover:border-blue-500 dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:border-cyan-500',
                  )}
                  onClick={() => setFilter(f.id)}
                  type='button'>
                  {f.label}
                  {filter === f.id && filteredGallery.length > 0 && (
                    <span className='ml-2 rounded-full bg-white/20 px-2 py-0.5 text-xs'>
                      {filteredGallery.length}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className='mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
              {filteredGallery.length > 0 ? (
                filteredGallery.map((g, i) => (
                  <div
                    key={`${filter}-${g.id || i}`}
                    className='group relative cursor-pointer overflow-hidden rounded-2xl shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl'
                    onClick={() =>
                      setLightbox({
                        open: true,
                        src: g.src,
                        alt: g.alt || g.altKey || 'Gallery image',
                      })
                    }>
                    <div className='relative h-64 overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-700'>
                      <Image
                        src={g.src}
                        alt={g.alt || g.altKey || 'Gallery image'}
                        fill
                        className='object-cover transition duration-700 group-hover:scale-110'
                        sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw'
                        onError={(e) => {
                          console.error(`Failed to load image: ${g.src}`);
                          e.currentTarget.src =
                            'https://via.placeholder.com/400x300?text=Image+Not+Found';
                        }}
                      />
                      <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100' />
                      <div className='absolute bottom-0 left-0 right-0 translate-y-full p-4 text-left transition-transform duration-500 group-hover:translate-y-0'>
                        <p className='text-sm font-bold text-white'>
                          {g.alt || g.altKey || g.category || 'Gallery'}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className='col-span-full text-center py-12'>
                  <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800'>
                    <FiImage className='h-8 w-8 text-slate-400' />
                  </div>
                  <p className='text-slate-500 dark:text-slate-400'>
                    No images found in this category.
                  </p>
                  <button
                    onClick={() => setFilter('all')}
                    className='mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-blue-700'>
                    View all projects
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Contact Section - UPDATED with optional email field */}
        <section
          id='contact'
          className='scroll-mt-16 bg-gradient-to-b from-slate-50 to-white py-20 sm:py-28 dark:from-slate-900/50 dark:to-slate-900'>
          <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
            <SectionHeading
              eyebrow='Get In Touch'
              title='Start Your Project Today'
              desc='Contact us for a free consultation and quote. Our team is ready to bring your vision to life.'
            />

            <div className='mt-16 grid gap-8 lg:grid-cols-2 lg:gap-12'>
              {/* Contact Information */}
              <div
                className='rounded-2xl bg-gradient-to-br from-white/80 to-white/40 p-8 shadow-lg backdrop-blur-sm transition-all duration-500 hover:shadow-xl sm:p-10 dark:from-slate-800/80 dark:to-slate-700/40'
                data-scroll>
                <h3 className='text-2xl font-bold text-slate-900 dark:text-white'>
                  Contact Information
                </h3>
                <p className='mt-2 text-slate-600 dark:text-slate-300'>
                  We'd love to hear from you. Reach out anytime for inquiries or
                  support.
                </p>

                <div className='mt-8 space-y-6'>
                  <div className='group flex items-start gap-4'>
                    <div className='flex-shrink-0 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-3 transition-all duration-500 group-hover:scale-110'>
                      <FiMapPin className='h-5 w-5 text-blue-600 dark:text-blue-400' />
                    </div>
                    <div>
                      <div className='text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400'>
                        Visit Us
                      </div>
                      <div className='mt-1 text-sm font-semibold text-slate-800 dark:text-white'>
                        {ADDRESS}
                      </div>
                    </div>
                  </div>

                  <div className='group flex items-start gap-4'>
                    <div className='flex-shrink-0 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-3 transition-all duration-500 group-hover:scale-110'>
                      <FiPhone className='h-5 w-5 text-blue-600 dark:text-blue-400' />
                    </div>
                    <div>
                      <div className='text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400'>
                        Call Us
                      </div>
                      <a
                        href={`tel:${PHONE}`}
                        className='mt-1 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300'>
                        {PHONE}
                      </a>
                      <p className='text-xs text-slate-500 dark:text-slate-400'>
                        Available 24/7 for emergencies
                      </p>
                    </div>
                  </div>

                  <div className='group flex items-start gap-4'>
                    <div className='flex-shrink-0 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-3 transition-all duration-500 group-hover:scale-110'>
                      <FiMail className='h-5 w-5 text-blue-600 dark:text-blue-400' />
                    </div>
                    <div>
                      <div className='text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400'>
                        Email Us
                      </div>
                      <a
                        href={`mailto:${EMAIL}`}
                        className='mt-1 break-all text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-cyan-400 dark:hover:text-cyan-300'>
                        {EMAIL}
                      </a>
                      <p className='text-xs text-slate-500 dark:text-slate-400'>
                        We respond within 24 hours
                      </p>
                    </div>
                  </div>

                  <div className='pt-4'>
                    <div className='mb-4 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400'>
                      Connect With Us
                    </div>
                    <div className='flex gap-3'>
                      <a
                        href={SOCIAL_LINKS.instagram}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 text-white transition-all duration-300 hover:scale-110 hover:shadow-lg'
                        aria-label='Instagram'>
                        <FiInstagram className='h-5 w-5' />
                      </a>
                      <a
                        href={SOCIAL_LINKS.facebook}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 to-blue-800 text-white transition-all duration-300 hover:scale-110 hover:shadow-lg'
                        aria-label='Facebook'>
                        <FiFacebook className='h-5 w-5' />
                      </a>
                      <a
                        href={SOCIAL_LINKS.linkedin}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 to-blue-900 text-white transition-all duration-300 hover:scale-110 hover:shadow-lg'
                        aria-label='LinkedIn'>
                        <FiLinkedin className='h-5 w-5' />
                      </a>
                    </div>
                  </div>
                </div>

                <div className='mt-8 overflow-hidden rounded-xl shadow-lg'>
                  <iframe
                    title='Our Location'
                    src={mapEmbedUrl()}
                    loading='lazy'
                    className='h-64 w-full'
                    style={{ border: 0 }}
                    allowFullScreen
                  />
                </div>
              </div>

              {/* Contact Form - Email is now optional */}
              <div
                className='rounded-2xl bg-gradient-to-br from-white/80 to-white/40 p-8 shadow-lg backdrop-blur-sm transition-all duration-500 hover:shadow-xl sm:p-10 dark:from-slate-800/80 dark:to-slate-700/40'
                data-scroll
                data-scroll-delay='0.2s'>
                <h3 className='text-2xl font-bold text-slate-900 dark:text-white'>
                  Send us a Message
                </h3>
                <p className='mt-2 text-slate-600 dark:text-slate-300'>
                  Fill out the form and we'll get back to you within 24 hours.
                </p>

                <form
                  className='mt-8 space-y-5'
                  onSubmit={onSubmit}>
                  <div className='grid gap-5 sm:grid-cols-2'>
                    <div>
                      <label
                        className='mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-300'
                        htmlFor='name'>
                        Full Name *
                      </label>
                      <input
                        id='name'
                        className={cx(
                          'w-full rounded-lg border px-4 py-2.5 text-slate-900 shadow-sm outline-none transition-all focus:ring-2 dark:text-white',
                          fieldError('name')
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                            : 'border-slate-300 bg-white/80 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-600 dark:bg-slate-800/80 dark:focus:border-cyan-500',
                        )}
                        value={form.name}
                        onChange={(e) =>
                          setForm((s) => ({ ...s, name: e.target.value }))
                        }
                        onBlur={() => onBlur('name')}
                        placeholder='Enter your full name'
                        required
                        minLength={2}
                      />
                      {fieldError('name') && (
                        <div className='mt-1 text-xs font-bold text-red-500'>
                          Please enter at least 2 characters
                        </div>
                      )}
                    </div>

                    <div>
                      <label
                        className='mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-300'
                        htmlFor='mobile'>
                        Mobile Number *
                      </label>
                      <input
                        id='mobile'
                        className={cx(
                          'w-full rounded-lg border px-4 py-2.5 text-slate-900 shadow-sm outline-none transition-all focus:ring-2 dark:text-white',
                          fieldError('mobile')
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                            : 'border-slate-300 bg-white/80 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-600 dark:bg-slate-800/80 dark:focus:border-cyan-500',
                        )}
                        value={form.mobile}
                        onChange={(e) =>
                          setForm((s) => ({ ...s, mobile: e.target.value }))
                        }
                        onBlur={() => onBlur('mobile')}
                        placeholder='Enter 10-digit mobile number'
                        required
                        inputMode='numeric'
                        minLength={10}
                      />
                      {fieldError('mobile') && (
                        <div className='mt-1 text-xs font-bold text-red-500'>
                          Please enter a valid 10-digit number
                        </div>
                      )}
                    </div>
                  </div>

                  <div className='grid gap-5 sm:grid-cols-2'>
                    <div>
                      <label
                        className='mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-300'
                        htmlFor='email'>
                        Email Address <span className='text-xs font-normal text-slate-500'>(Optional)</span>
                      </label>
                      <input
                        id='email'
                        className={cx(
                          'w-full rounded-lg border px-4 py-2.5 text-slate-900 shadow-sm outline-none transition-all focus:ring-2 dark:text-white',
                          fieldError('email')
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                            : 'border-slate-300 bg-white/80 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-600 dark:bg-slate-800/80 dark:focus:border-cyan-500',
                        )}
                        value={form.email}
                        onChange={(e) =>
                          setForm((s) => ({ ...s, email: e.target.value }))
                        }
                        onBlur={() => onBlur('email')}
                        placeholder='your@email.com (optional)'
                        type='email'
                      />
                      {fieldError('email') && (
                        <div className='mt-1 text-xs font-bold text-red-500'>
                          Please enter a valid email address
                        </div>
                      )}
                    </div>

                    <div>
                      <label
                        className='mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-300'
                        htmlFor='service'>
                        Service Required *
                      </label>
                      <select
                        id='service'
                        className={cx(
                          'w-full rounded-lg border px-4 py-2.5 text-slate-900 shadow-sm outline-none transition-all focus:ring-2 dark:text-white',
                          fieldError('service')
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                            : 'border-slate-300 bg-white/80 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-600 dark:bg-slate-800/80 dark:focus:border-cyan-500',
                        )}
                        value={form.service}
                        onChange={(e) =>
                          setForm((s) => ({ ...s, service: e.target.value }))
                        }
                        onBlur={() => onBlur('service')}
                        required>
                        <option value=''>Select a service</option>
                        {SERVICES.map((s) => {
                          const k = `s_${s.key}`;
                          const entry = dict[k];
                          return (
                            <option
                              key={s.key}
                              value={entry?.title}>
                              {entry?.title}
                            </option>
                          );
                        })}
                      </select>
                      {fieldError('service') && (
                        <div className='mt-1 text-xs font-bold text-red-500'>
                          Please select a service
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      className='mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-300'
                      htmlFor='message'>
                      Message / Project Details *
                    </label>
                    <textarea
                      id='message'
                      className={cx(
                        'w-full rounded-lg border px-4 py-2.5 text-slate-900 shadow-sm outline-none transition-all focus:ring-2 dark:text-white',
                        fieldError('message')
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : 'border-slate-300 bg-white/80 focus:border-blue-500 focus:ring-blue-500/20 dark:border-slate-600 dark:bg-slate-800/80 dark:focus:border-cyan-500',
                      )}
                      value={form.message}
                      onChange={(e) =>
                        setForm((s) => ({ ...s, message: e.target.value }))
                      }
                      onBlur={() => onBlur('message')}
                      placeholder='Tell us about your project requirements, timeline, and budget...'
                      required
                      minLength={10}
                      rows={5}
                    />
                    {fieldError('message') && (
                      <div className='mt-1 text-xs font-bold text-red-500'>
                        Please provide more details (minimum 10 characters)
                      </div>
                    )}
                  </div>

                  <button
                    className='flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-3.5 font-bold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl active:scale-95 disabled:opacity-50 disabled:hover:scale-100'
                    type='submit'
                    disabled={sending}
                    aria-busy={sending}>
                    {sending ? (
                      <>
                        <span className='h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent' />
                        Sending...
                      </>
                    ) : (
                      'Send Message →'
                    )}
                  </button>
                  <p className='text-center text-xs font-medium text-slate-500 dark:text-slate-400'>
                    🔒 We respect your privacy. Your information is safe with
                    us.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className='border-t border-slate-200 bg-gradient-to-b from-white to-slate-50 py-12 dark:border-slate-800 dark:from-slate-950 dark:to-slate-900 sm:py-16'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-4'>
            {/* Brand Column with Logo */}
            <div className='text-center sm:text-left'>
              <div className='flex items-center justify-center gap-3 sm:justify-start'>
                <div className='relative h-12 w-12 overflow-hidden rounded-xl bg-gradient-to-br from-blue-600 to-cyan-600 p-0.5 shadow-lg'>
                  <div className='relative h-full w-full overflow-hidden rounded-lg bg-white'>
                    <Image
                      src='/kc-logo.jpeg'
                      alt={`${dict.brand} Logo`}
                      fill
                      className='object-contain p-1'
                      sizes='48px'
                    />
                  </div>
                </div>
                <div>
                  <h3 className='text-lg font-black bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-400'>
                    {dict.brand}
                  </h3>
                  <p className='text-xs text-slate-500 dark:text-slate-400'>
                    Est. 2012
                  </p>
                </div>
              </div>
              <p className='mt-4 text-sm text-slate-600 dark:text-slate-400'>
                {dict.footer_about} Quality construction and excavation services
                with over a decade of excellence.
              </p>
              <div className='mt-4 flex justify-center gap-2 sm:justify-start'>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 text-white transition-all hover:scale-110'
                  aria-label='Instagram'>
                  <FiInstagram className='h-4 w-4' />
                </a>
                <a
                  href={SOCIAL_LINKS.facebook}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-700 to-blue-800 text-white transition-all hover:scale-110'
                  aria-label='Facebook'>
                  <FiFacebook className='h-4 w-4' />
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-700 to-blue-900 text-white transition-all hover:scale-110'
                  aria-label='LinkedIn'>
                  <FiLinkedin className='h-4 w-4' />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className='text-center sm:text-left'>
              <h4 className='font-bold text-slate-900 dark:text-white'>
                Quick Links
              </h4>
              <ul className='mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400'>
                {navItems.map(([id, label]) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className='transition-colors duration-200 hover:text-blue-600 dark:hover:text-cyan-400'>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Services */}
            <div className='text-center sm:text-left'>
              <h4 className='font-bold text-slate-900 dark:text-white'>
                Our Services
              </h4>
              <ul className='mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400'>
                {SERVICES.slice(0, 4).map((s) => {
                  const k = `s_${s.key}`;
                  const entry = dict[k];
                  return (
                    <li key={s.key}>
                      <button
                        onClick={scrollToContact}
                        className='transition-colors duration-200 hover:text-blue-600 dark:hover:text-cyan-400'>
                        {entry?.title}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Contact Info */}
            <div className='text-center sm:text-left'>
              <h4 className='font-bold text-slate-900 dark:text-white'>
                Contact Info
              </h4>
              <ul className='mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400'>
                <li className='flex items-center justify-center gap-2 sm:justify-start'>
                  <FiPhone className='h-3.5 w-3.5 text-blue-500' />
                  <a
                    href={`tel:${PHONE}`}
                    className='transition-colors hover:text-blue-600 dark:hover:text-cyan-400'>
                    {PHONE}
                  </a>
                </li>
                <li className='flex items-start justify-center gap-2 sm:justify-start'>
                  <FiMail className='mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-blue-500' />
                  <a
                    href={`mailto:${EMAIL}`}
                    className='break-all transition-colors hover:text-blue-600 dark:hover:text-cyan-400'>
                    {EMAIL}
                  </a>
                </li>
                <li className='flex items-start justify-center gap-2 sm:justify-start'>
                  <FiMapPin className='mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-blue-500' />
                  <span className='text-xs break-words'>{ADDRESS}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className='mt-8 border-t border-slate-200 pt-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400'>
            &copy; {new Date().getFullYear()} {dict.brand}. All rights reserved.
            | Crafted with ❤️ for quality construction
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className='fixed bottom-4 right-4 z-40 flex flex-col gap-3 sm:bottom-6 sm:right-6 sm:gap-4'>
        <a
          className='group relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-green-600 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl active:scale-95 sm:h-14 sm:w-14'
          href={whatsappLink()}
          target='_blank'
          rel='noopener noreferrer'
          aria-label='WhatsApp'>
          <SiWhatsapp className='h-6 w-6 sm:h-7 sm:w-7' />
          <span className='absolute right-full mr-2 hidden whitespace-nowrap rounded-lg bg-slate-900 px-2 py-1 text-xs text-white group-hover:block dark:bg-slate-800'>
            WhatsApp
          </span>
        </a>
        <a
          className='group relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl active:scale-95 sm:h-14 sm:w-14'
          href={`tel:${PHONE}`}
          aria-label='Call'>
          <FiPhone className='h-6 w-6 sm:h-7 sm:w-7' />
          <span className='absolute right-full mr-2 hidden whitespace-nowrap rounded-lg bg-slate-900 px-2 py-1 text-xs text-white group-hover:block dark:bg-slate-800'>
            Call Now
          </span>
        </a>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className='fixed bottom-4 left-4 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl active:scale-95 dark:bg-slate-800 dark:text-white sm:bottom-6 sm:left-6 sm:h-12 sm:w-12'
        aria-label='Scroll to top'>
        <FiArrowUp className='h-5 w-5' />
      </button>

      <Suspense fallback={<LoadingFallback />}>
        <Lightbox
          open={lightbox.open}
          src={lightbox.src}
          alt={lightbox.alt}
          onClose={() => setLightbox({ open: false, src: '', alt: '' })}
        />
        {toast.message && (
          <Toast
            type={toast.type}
            message={toast.message}
            onClose={() => setToast({ type: 'success', message: '' })}
          />
        )}
      </Suspense>

      <style
        jsx
        global>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        html {
          scroll-behavior: smooth;
        }
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        ::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
      `}</style>
    </>
  );
}