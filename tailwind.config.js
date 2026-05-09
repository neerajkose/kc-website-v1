/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class', '[data-theme="dark"]'],
  content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Box Shadows
      boxShadow: {
        soft: '0 18px 55px rgba(2, 6, 23, 0.18)',
        'soft-lg': '0 25px 50px -12px rgba(2, 6, 23, 0.25)',
        glow: '0 0 20px rgba(var(--brand), 0.3)',
        'glow-lg': '0 0 35px rgba(var(--brand), 0.4)',
        inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)',
        card: '0 20px 35px -10px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.02)',
        'card-hover': '0 30px 45px -15px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(var(--brand), 0.1)',
      },

      // Animations
      animation: {
        // Existing
        floaty: 'floaty 10s ease-in-out infinite',
        
        // Fade Animations
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.7s cubic-bezier(0.34, 1.2, 0.64, 1) forwards',
        'fade-in-down': 'fadeInDown 0.7s cubic-bezier(0.34, 1.2, 0.64, 1) forwards',
        'fade-in-left': 'fadeInLeft 0.7s cubic-bezier(0.34, 1.2, 0.64, 1) forwards',
        'fade-in-right': 'fadeInRight 0.7s cubic-bezier(0.34, 1.2, 0.64, 1) forwards',
        
        // Scale Animations
        'scale-in': 'scaleIn 0.5s cubic-bezier(0.34, 1.2, 0.64, 1) forwards',
        'scale-pulse': 'scalePulse 0.5s ease-in-out',
        'scale-up': 'scaleUp 0.4s ease-out',
        
        // Float Animations
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'floatSlow 12s ease-in-out infinite',
        'float-reverse': 'floatReverse 8s ease-in-out infinite',
        
        // Card & Hover Animations
        'card-hover': 'cardHover 0.4s cubic-bezier(0.34, 1.2, 0.64, 1)',
        'card-shine': 'cardShine 0.6s ease-out',
        'card-ripple': 'ripple 0.6s ease-out',
        
        // Button Animations
        'btn-pulse': 'btnPulse 2s ease-in-out infinite',
        'btn-ripple': 'ripple 0.4s ease-out',
        
        // Loading Animations
        spin: 'spin 1s linear infinite',
        'spin-slow': 'spin 3s linear infinite',
        shimmer: 'shimmer 1.5s linear infinite',
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        
        // Special Effects
        bounce: 'bounce 2s ease-in-out infinite',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
        wiggle: 'wiggle 0.3s ease-in-out',
        shake: 'shake 0.5s ease-in-out',
        blink: 'blink 1s step-end infinite',
        
        // Slide Animations
        'slide-in-left': 'slideInLeft 0.5s ease-out forwards',
        'slide-in-right': 'slideInRight 0.5s ease-out forwards',
        'slide-in-up': 'slideInUp 0.5s ease-out forwards',
        'slide-in-down': 'slideInDown 0.5s ease-out forwards',
        
        // Rotate Animations
        'rotate-in': 'rotateIn 0.5s ease-out',
        'rotate-360': 'rotate360 0.5s ease-out',
      },

      // Keyframes
      keyframes: {
        // Existing
        floaty: {
          '0%, 100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(0,-12px,0)' },
        },

        // Fade Animations
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        fadeInRight: {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },

        // Scale Animations
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        scalePulse: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        },
        scaleUp: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.1)' },
        },

        // Float Animations
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(2deg)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '25%': { transform: 'translateY(-10px) translateX(10px)' },
          '50%': { transform: 'translateY(0px) translateX(20px)' },
          '75%': { transform: 'translateY(10px) translateX(10px)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '25%': { transform: 'translateY(10px) translateX(-10px)' },
          '50%': { transform: 'translateY(0px) translateX(-20px)' },
          '75%': { transform: 'translateY(-10px) translateX(-10px)' },
        },

        // Card Effects
        cardHover: {
          '0%': { transform: 'translateY(0) scale(1)' },
          '100%': { transform: 'translateY(-8px) scale(1.02)' },
        },
        cardShine: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        ripple: {
          '0%': { width: '0', height: '0', opacity: '0.5' },
          '100%': { width: '300px', height: '300px', opacity: '0' },
        },

        // Button Effects
        btnPulse: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(var(--brand), 0.4)' },
          '50%': { boxShadow: '0 0 0 15px rgba(var(--brand), 0)' },
        },

        // Loading Effects
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1', filter: 'brightness(1)' },
          '50%': { opacity: '0.7', filter: 'brightness(1.2)' },
        },

        // Special Effects
        bounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-5deg)' },
          '75%': { transform: 'rotate(5deg)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px)' },
          '75%': { transform: 'translateX(5px)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },

        // Slide Animations
        slideInLeft: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideInDown: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },

        // Rotate Animations
        rotateIn: {
          '0%': { transform: 'rotate(-180deg)', opacity: '0' },
          '100%': { transform: 'rotate(0)', opacity: '1' },
        },
        rotate360: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },

      // Transition Timing Functions
      transitionTimingFunction: {
        'bounce': 'cubic-bezier(0.34, 1.2, 0.64, 1)',
        'smooth': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'spring': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },

      // Transition Duration
      transitionDuration: {
        '2000': '2000ms',
        '3000': '3000ms',
      },

      // Transition Delay
      transitionDelay: {
        '0': '0ms',
        '100': '100ms',
        '200': '200ms',
        '300': '300ms',
        '400': '400ms',
        '500': '500ms',
        '600': '600ms',
        '700': '700ms',
        '800': '800ms',
        '900': '900ms',
        '1000': '1000ms',
      },

      // Background Gradients
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'shimmer': 'linear-gradient(110deg, transparent 8%, rgba(255,255,255,0.2) 18%, transparent 33%)',
        'dark-shimmer': 'linear-gradient(110deg, transparent 8%, rgba(255,255,255,0.05) 18%, transparent 33%)',
      },

      // Backdrop Blur
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        DEFAULT: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        '2xl': '40px',
      },
    },
  },
  plugins: [],
}