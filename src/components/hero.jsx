import { useEffect, useState } from 'react';
import { motion, easeInOut, spring } from 'framer-motion';
import { Button } from '@/components/ui/button';
import releyBoard from '../assets/releyBoard.png';
import {
  ArrowRight,
  Database,
  Sparkles,
  Zap,
  ArrowUpRight,
} from 'lucide-react';

export default function AppHero() {
  const [stats, setStats] = useState({
    users: 0,
    transactions: 0,
    networks: 0,
  });
  
  //Whatsapp link
  const handleWhatsAppRedirect = () => {
  const phoneNumber = "7797973486";
  const message = "Hello! matlink, I am interested in your services. Please provide more information.";
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
};
  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prev) => {
        const newUsers = prev.users >= 10 ? 10 : prev.users + 5;
        const newTransactions =
          prev.transactions >= 150 ? 150 : prev.transactions + 90;

        if (newUsers === 10 && newTransactions === 150) {
          clearInterval(interval);
        }

        return {
          users: newUsers,
          transactions: newTransactions,
        };
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: spring, stiffness: 100 },
    },
  };

  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: easeInOut,
    },
  };

  const rotateAnimation = {
    rotate: 360,
    transition: {
      duration: 20,
      repeat: Infinity,
      ease: 'linear',
    },
  };

  const glowAnimation = {
    opacity: [0.5, 0.85, 0.5],
    scale: [1, 1.05, 1],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: easeInOut,
    },
  };

  const tooltipVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: spring,
        stiffness: 100,
        delay: 1.2,
      },
    },
  };

  const badgePulse = {
    scale: [1, 1.05, 1],
    opacity: [0.9, 1, 0.9],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  };

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center overflow-hidden bg-black py-16 text-white sm:px-6 lg:px-8 lg:py-2">
      <div className="absolute inset-0 z-0 h-full w-full rotate-180 items-center px-5 py-24 opacity-80 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#ffb84d_100%)]"></div>

      <svg id="noice" className="absolute inset-0 z-10 h-full w-full opacity-30">
        <filter id="noise-filter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="1.34"
            numOctaves="4"
            stitchTiles="stitch"
          ></feTurbulence>
          <feColorMatrix type="saturate" values="0"></feColorMatrix>
          <feComponentTransfer>
            <feFuncR type="linear" slope="0.46"></feFuncR>
            <feFuncG type="linear" slope="0.46"></feFuncG>
            <feFuncB type="linear" slope="0.47"></feFuncB>
            <feFuncA type="linear" slope="0.37"></feFuncA>
          </feComponentTransfer>
          <feComponentTransfer>
            <feFuncR type="linear" slope="1.47" intercept="-0.23" />
            <feFuncG type="linear" slope="1.47" intercept="-0.23" />
            <feFuncB type="linear" slope="1.47" intercept="-0.23" />
          </feComponentTransfer>
        </filter>
        <rect width="100%" height="100%" filter="url(#noise-filter)"></rect>
      </svg>

      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-400 via-orange-400 to-amber-400 blur-3xl"></div>

        <div className="absolute inset-0 opacity-10">
          <div className="h-full w-full bg-[linear-gradient(to_right,rgba(255,255,255,0.22)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        </div>

        <div className="absolute top-20 -left-20 h-60 w-60 rounded-full bg-amber-400 blur-[100px]"></div>
        <div className="absolute -right-20 bottom-20 h-60 w-60 rounded-full bg-orange-400 blur-[100px]"></div>

        <motion.div
          animate={glowAnimation}
          className="absolute top-1/3 left-1/4 h-40 w-40 rounded-full bg-amber-400 blur-[80px]"
        ></motion.div>
        <motion.div
          animate={glowAnimation}
          className="absolute right-1/4 bottom-1/3 h-40 w-40 rounded-full bg-orange-400 blur-[80px]"
        ></motion.div>

        <div className="absolute inset-0 opacity-20">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-1 w-1 rounded-full bg-white"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.2, 0.8, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </div>

      <div className="fadein-blur relative z-0 mx-auto mb-10 h-[300px] w-[300px] lg:absolute lg:top-70 lg:right-1/2 lg:mx-0 lg:mb-0 lg:h-[500px] lg:w-[500px] lg:translate-x-1/2 lg:-translate-y-2/3">
        <img
          src={releyBoard}
          alt="releyBoard"
          className="h-full w-full object-contain drop-shadow-[0_0_35px_#ffb84d85] transition-all duration-1000 hover:scale-110"
        />

        <motion.div
          variants={tooltipVariants}
          className="absolute top-4 left-4 rounded-lg border border-amber-400/30 bg-black/80 p-2 backdrop-blur-md lg:top-1/4 lg:-left-0"
        >
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-amber-400" />
            <span className="text-xs font-medium text-amber-200">Fast Response</span>
          </div>
        </motion.div>

        <motion.div
          variants={tooltipVariants}
          className="absolute top-1/2 -right-4 rounded-lg border border-orange-400/30 bg-black/80 p-2 backdrop-blur-md lg:-right-24"
        >
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-orange-400" />
            <span className="text-xs font-medium text-orange-200">Access from cloud</span>
          </div>
        </motion.div>

        <motion.div
          variants={tooltipVariants}
          className="absolute bottom-4 left-4 rounded-lg border border-amber-400/30 bg-black/80 p-2 backdrop-blur-md lg:bottom-1/3 lg:left-0"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-400" />
            <span className="text-xs font-medium text-amber-200">User Friendly</span>
          </div>
        </motion.div>
      </div>

      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mb-10 flex w-full max-w-[1450px] flex-grow flex-col items-center justify-center px-4 text-center sm:px-8 lg:mb-0 lg:items-start lg:justify-end lg:text-left"
      >
        <motion.div className="flex w-full flex-col items-center justify-between lg:flex-row lg:items-start">
          <div className="w-full lg:w-auto">
            <motion.div
              variants={itemVariants}
              className="mb-4 inline-flex items-center rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-sm text-amber-300"
            >
              <span className="mr-2 rounded-full bg-amber-400 px-2 py-0.5 text-xs font-semibold text-black">
                New
              </span>
              Introducing MatLink
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="mb-6 bg-gradient-to-r from-white/70 via-white to-slate-500/80 bg-clip-text text-3xl leading-tight text-transparent sm:text-4xl md:text-5xl lg:text-6xl"
            >
              Stuck On Your Final Project <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-400 bg-clip-text text-transparent">
                We Build It For You
              </span>
            </motion.h1>

            <motion.div
              variants={itemVariants}
              className="mb-6 flex flex-wrap justify-center gap-4 md:gap-6 lg:justify-start"
            >
              <div className="rounded-lg border border-amber-400/20 bg-black/40 px-4 py-2 backdrop-blur-sm">
                <p className="text-2xl font-bold text-white">
                  {stats.users.toLocaleString()}+
                </p>
                <p className="text-xs text-gray-400">Active Users</p>
              </div>
              <div className="rounded-lg border border-orange-400/20 bg-black/40 px-4 py-2 backdrop-blur-sm">
                <p className="text-2xl font-bold text-white">
                  {stats.transactions.toLocaleString()}+
                </p>
                <p className="text-xs text-gray-400">Projects Works</p>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mb-8 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
            >
              <span className="text-xs font-medium text-gray-400">Integrates with:</span>

              <div className="flex cursor-pointer items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-2 py-1 text-xs font-medium text-slate-300 backdrop-blur-sm transition-all hover:bg-orange-950">
                <div className="h-2 w-2 rounded-full bg-orange-400"></div>
                Esp32
              </div>

              <div className="flex cursor-pointer items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-2 py-1 text-xs font-medium text-slate-300 backdrop-blur-sm transition-all hover:bg-orange-950">
                <div className="h-2 w-2 rounded-full bg-amber-400"></div>
                Arduino
              </div>

              <div className="flex cursor-pointer items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-2 py-1 text-xs font-medium text-slate-300 backdrop-blur-sm transition-all hover:bg-orange-950">
                <div className="h-2 w-2 rounded-full bg-lime-400"></div>
                Raspberry Pi
              </div>

              <div className="flex cursor-pointer items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-2 py-1 text-xs font-medium text-slate-300 backdrop-blur-sm transition-all hover:bg-orange-950">
                <div className="h-2 w-2 rounded-full bg-yellow-400"></div>
                +5 more
              </div>
            </motion.div>
          </div>

          <div className="mt-6 flex flex-col items-center lg:mt-0 lg:items-end">
            <motion.p
              variants={itemVariants}
              className="mb-8 max-w-md px-6 text-center text-lg leading-relaxed text-slate-300/90 lg:text-end"
            >
              Matlink: Where Student Ideas Become Real IoT Solutions.
              Professional Development. Stress-Free Delivery.
              From Concept to Code, We Build Your Project.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mb-8 flex flex-col flex-wrap gap-4 sm:flex-row lg:justify-end"
            >
              <Button
                className="group cursor-pointer rounded-full border-t border-amber-400 bg-gradient-to-b from-amber-500 to-orange-900 px-6 py-6 text-white shadow-lg shadow-amber-600/20 transition-all hover:shadow-amber-600/40"
                size="lg"
                onClick={handleWhatsAppRedirect}
              >
                Connect Us
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>

              {/* <Button
                variant="outline"
                className="rounded-full pt-6 pb-6 pl-4 pr-4 cursor-pointer border-amber-400/30 bg-transparent text-white hover:bg-amber-400/10 hover:text-white"
                size="lg"
              >
                View Demo
              </Button> */}
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mx-auto flex items-center gap-3 rounded-full border border-slate-800 bg-slate-900/50 px-3 py-1 backdrop-blur-sm lg:mx-0 lg:ml-auto"
            >
              <span className="text-xs text-slate-300">
                <span className="font-semibold text-white">10+</span>{' '}
                students already conected
              </span>
              <ArrowUpRight className="h-3 w-3 text-amber-400" />
            </motion.div>
          </div>
        </motion.div>
      </motion.main>

      <div className="absolute right-auto -bottom-40 left-1/2 h-96 w-20 -translate-x-1/2 -rotate-45 rounded-full bg-gray-200/30 blur-[80px] lg:right-96 lg:left-auto lg:translate-x-0"></div>
      <div className="absolute right-auto -bottom-52 left-1/2 h-96 w-20 -translate-x-1/2 -rotate-45 rounded-full bg-gray-300/20 blur-[80px] lg:right-auto lg:left-auto lg:translate-x-0"></div>
      <div className="absolute right-auto -bottom-60 left-1/2 h-96 w-10 -translate-x-20 -rotate-45 rounded-full bg-gray-300/20 blur-[80px] lg:right-96 lg:left-auto lg:-translate-x-40"></div>
    </section>
  );
}
