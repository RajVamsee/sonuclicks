import React, { useEffect, useRef, useState, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MapPin, Camera, Calendar, ArrowUpRight, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// -------------------------------------------------------------
// COMPONENTS
// -------------------------------------------------------------

const Navbar = ({ onOpenModal }) => {
  const navRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 transition-all duration-500">
      <nav
        ref={navRef}
        className={`flex items-center justify-between px-10 py-5 rounded-full transition-all duration-700 ${
          scrolled
            ? 'bg-primary/80 backdrop-blur-xl border border-accent/20 shadow-2xl w-full max-w-6xl text-background'
            : 'bg-transparent w-full max-w-7xl text-background'
        }`}
      >
        <div className="font-bold tracking-tight text-6xl">SonuClicks.</div>
        <div className="hidden md:flex items-center space-x-12 text-lg font-medium">
          <a href="#features" className="hover:-translate-y-[1px] transition-transform opacity-80 hover:opacity-100">Features</a>
          <a href="#philosophy" className="hover:-translate-y-[1px] transition-transform opacity-80 hover:opacity-100">Philosophy</a>
          <a href="#protocol" className="hover:-translate-y-[1px] transition-transform opacity-80 hover:opacity-100">Protocol</a>
        </div>
        <button 
          onClick={onOpenModal}
          className="magnetic-button bg-background text-primary px-8 py-4 rounded-full text-lg font-bold"
        >
          <span>Join Waitlist</span>
        </button>
      </nav>
    </div>
  );
};

const Hero = ({ onOpenModal }) => {
  const container = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.hero-elem', {
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.2
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative h-[100dvh] w-full flex flex-col justify-end px-6 md:px-16 pb-24 overflow-hidden">
      {/* Background Image: Dark atmospheric wedding/luxury shot */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 scale-105"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2938&auto=format&fit=crop")' }}
      ></div>
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent z-0"></div>
      
      <div className="relative z-10 max-w-5xl">
        <h1 className="flex flex-col mb-8 leading-none">
          <span className="hero-elem font-heading font-bold text-3xl md:text-5xl lg:text-6xl tracking-tight mb-2 opacity-90">
            Fleeting Moments meet
          </span>
          <span className="hero-elem font-drama italic text-5xl md:text-7xl lg:text-8xl text-accent">
            Lasting Memories.
          </span>
        </h1>
        <p className="hero-elem max-w-md text-slate-300 text-base md:text-lg mb-10 leading-relaxed opacity-80 hover:opacity-100 transition-opacity">
          From fleeting moments to lasting memories — explore our work and reserve your shoot.
        </p>
        <div className="hero-elem">
          <button 
            onClick={onOpenModal}
            className="magnetic-button bg-accent text-primary px-8 py-4 rounded-full text-lg font-bold flex items-center gap-3"
          >
            <span>Join the waitlist</span>
            <ArrowRight className="w-5 h-5 relative z-10" />
          </button>
        </div>
      </div>
    </section>
  );
};

// Shuffler Component
const DiagnosticShuffler = () => {
  const [cards, setCards] = useState([
    { id: 1, title: 'Generational Value', desc: 'Photos that outlive the moment.' },
    { id: 2, title: 'Emotional Recall', desc: 'Triggering the exact feeling 10 years later.' },
    { id: 3, title: 'Timeless Aesthetic', desc: 'Skipping trends for enduring beauty.' },
  ]);

  const handleInteraction = () => {
    setCards(prev => {
      const newArr = [...prev];
      const last = newArr.pop();
      newArr.unshift(last);
      return newArr;
    });
  };

  useEffect(() => {
    const interval = setInterval(handleInteraction, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-64 w-full flex items-center justify-center">
      {cards.map((card, i) => (
        <div 
          key={card.id} 
          className="absolute w-[85%] bg-slate border border-accent/20 rounded-[2rem] p-6 shadow-2xl transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] backdrop-blur-md"
          style={{
            transform: `translateY(${i * 18}px) scale(${1 - i * 0.05})`,
            opacity: 1 - i * 0.3,
            zIndex: cards.length - i
          }}
        >
          <div className="text-accent text-xs font-data mb-3 tracking-widest uppercase">Recall {card.id}</div>
          <h4 className="font-bold text-xl mb-2 text-background">{card.title}</h4>
          <p className="text-sm opacity-70 text-background">{card.desc}</p>
        </div>
      ))}
      
      {/* Invisible interaction layer to catch clicks comfortably */}
      <div 
        className="absolute inset-0 z-50 cursor-pointer group"
        onClick={handleInteraction}
      >
        <div className="absolute inset-x-0 bottom-[-20px] text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="bg-primary/80 backdrop-blur text-accent text-xs font-data px-3 py-1 rounded-full border border-accent/20">Click to Recall</span>
        </div>
      </div>
    </div>
  );
};

// Typewriter Component
const TelemetryTypewriter = () => {
  const [text, setText] = useState('');
  const fullText = "Atmosphere normalized. Capturing raw emotional data...";
  
  useEffect(() => {
    let currentIdx = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, currentIdx));
      currentIdx++;
      if (currentIdx > fullText.length) {
        setTimeout(() => { currentIdx = 0; setText(''); }, 3000);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-64 w-full bg-slate border border-accent/20 rounded-[2rem] p-6 shadow-2xl flex flex-col justify-between">
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-accent animate-pulse shadow-[0_0_8px_rgba(201,168,76,0.6)]"></div>
        <span className="text-xs font-data text-accent tracking-widest uppercase">Live Feed</span>
      </div>
      <div className="font-data text-sm md:text-base text-background opacity-90 h-16">
        &gt; {text}<span className="inline-block w-2 bg-accent h-4 ml-1 animate-pulse"></span>
      </div>
      <div className="flex justify-between items-end border-t border-accent/10 pt-4 mt-auto">
        <div className="text-xs font-data opacity-50">STATUS: RECORDING</div>
        <Camera className="w-5 h-5 text-accent opacity-50" />
      </div>
    </div>
  );
};

// Scheduler Component
const CursorProtocolScheduler = () => {
  const days = ['S','M','T','W','T','F','S'];
  const [activeDay, setActiveDay] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 10, y: 10 });
  const [clicking, setClicking] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let isActive = true;
    const runSequence = async () => {
      while(isActive) {
        setSaved(false); setActiveDay(null); setClicking(false);
        setCursorPos({ x: 0, y: 0 });
        await new Promise(r => setTimeout(r, 600));
        
        // Move to Day 4 (Thursday) - assume cell is approx 60% across and 40% down
        setCursorPos({ x: 65, y: 40 });
        await new Promise(r => setTimeout(r, 800));
        
        // Click Day
        setClicking(true);
        await new Promise(r => setTimeout(r, 200));
        setActiveDay(4);
        setClicking(false);
        await new Promise(r => setTimeout(r, 500));
        
        // Move to Save
        setCursorPos({ x: 80, y: 85 });
        await new Promise(r => setTimeout(r, 800));
        
        // Click Save
        setClicking(true);
        await new Promise(r => setTimeout(r, 200));
        setSaved(true);
        setClicking(false);
        
        // Reset
        await new Promise(r => setTimeout(r, 1500));
      }
    };
    runSequence();
    return () => { isActive = false; };
  }, []);

  return (
    <div className="h-64 w-full bg-slate border border-accent/20 rounded-[2rem] p-6 shadow-2xl relative overflow-hidden flex flex-col">
      <div className="text-xs font-data text-accent tracking-widest uppercase mb-4">Availability</div>
      
      <div className="flex justify-between mb-auto px-2">
        {days.map((d, i) => (
          <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${activeDay === i ? 'bg-accent text-primary' : 'bg-primary/50 text-background/50'}`}>
            {d}
          </div>
        ))}
      </div>
      
      <div className="flex justify-between items-center bg-primary/30 p-3 rounded-xl border border-white/5">
        <span className="text-xs font-data">Fair Pricing. No Hidden Fees.</span>
        <button className={`text-xs px-3 py-1.5 rounded-lg transition-colors font-bold ${saved ? 'bg-green-500 text-primary' : 'bg-background/10'}`}>
          {saved ? 'Reserved' : 'Book'}
        </button>
      </div>

      {/* SVG Cursor animated via state */}
      <div 
        className="absolute pointer-events-none transition-all ease-[cubic-bezier(0.25,0.46,0.45,0.94)] duration-700 z-10"
        style={{ 
          left: `${cursorPos.x}%`, 
          top: `${cursorPos.y}%`,
          transform: `scale(${clicking ? 0.8 : 1})`
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-lg">
          <path d="M4.32986 1.83853C3.60627 1.11438 2.21528 1.62589 2.21528 2.65089V21.1611C2.21528 22.0838 3.23896 22.6393 4.00845 22.1332L9.46237 18.5463C9.76182 18.3493 10.1177 18.2435 10.4811 18.2435H18.9954C19.9928 18.2435 20.5188 17.0601 19.8459 16.3216L4.32986 1.83853Z" fill="white" stroke="#111" strokeWidth="1.5"/>
        </svg>
      </div>
    </div>
  );
};

const Features = () => {
  const container = useRef(null);
  
  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: container.current,
          start: 'top 75%',
        },
        y: 80,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: 'power3.out'
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section id="features" ref={container} className="py-32 px-6 md:px-16 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">The SonuClicks Standard.</h2>
        <p className="text-accent font-data uppercase tracking-widest text-sm">Value Propositions</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Card 1 */}
        <div className="feature-card flex flex-col gap-6">
          <DiagnosticShuffler />
          <div>
            <h3 className="text-2xl font-bold mb-2">Timeless Nostalgia</h3>
            <p className="text-slate-400 leading-relaxed">Photographs crafted to bring back the exact same emotions even 10 years from now.</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="feature-card flex flex-col gap-6 pt-0 lg:pt-12">
          <TelemetryTypewriter />
          <div>
            <h3 className="text-2xl font-bold mb-2">Moments, Not Just Photos</h3>
            <p className="text-slate-400 leading-relaxed">We create a comfortable, welcoming atmosphere so every shot captures the true experience of the moment.</p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="feature-card flex flex-col gap-6 pt-0 lg:pt-24">
          <CursorProtocolScheduler />
          <div>
            <h3 className="text-2xl font-bold mb-2">Honest Craft</h3>
            <p className="text-slate-400 leading-relaxed">High-quality photography at fair pricing — driven by passion for smiles, not profits.</p>
          </div>
        </div>

      </div>
    </section>
  );
};

const Philosophy = () => {
  const cRef = useRef(null);
  
  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.phil-split', {
        scrollTrigger: {
          trigger: cRef.current,
          start: 'top 65%',
        },
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 1.2,
        ease: 'power2.out'
      });
    }, cRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" ref={cRef} className="relative py-40 px-6 md:px-16 overflow-hidden bg-primary border-y border-white/5">
      {/* Texture bg */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20 hover:scale-105 transition-transform duration-[10s] ease-linear"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1544928147-79a2dbc1f389?q=80&w=2000&auto=format&fit=crop")' }}
      ></div>
      <div className="absolute inset-0 bg-primary/60 backdrop-blur-sm"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col gap-12">
        <p className="phil-split text-xl md:text-3xl text-slate-400 max-w-2xl font-medium tracking-tight">
          Most photography focuses on: rigid poses and artificial setups.
        </p>
        <p className="phil-split font-drama italic text-4xl md:text-7xl lg:text-8xl text-background leading-tight">
          We focus on: <span className="text-accent not-italic font-heading tracking-tight inline-block hover:-rotate-2 transition-transform cursor-pointer">genuine emotion.</span>
        </p>
      </div>
    </section>
  );
};

const ProtocolSteps = [
  {
    num: '01',
    title: 'The Consultation',
    desc: 'We align on aesthetic, mood, and logistical details.',
    Anim: () => (
      <div className="w-full h-full flex items-center justify-center opacity-50">
        <svg className="animate-[spin_20s_linear_infinite]" width="160" height="160" viewBox="0 0 160 160">
          <circle cx="80" cy="80" r="78" fill="none" stroke="#C9A84C" strokeWidth="1" strokeDasharray="4 8"/>
          <circle cx="80" cy="80" r="60" fill="none" stroke="#FAF8F5" strokeWidth="0.5" />
          <path d="M80 10 L80 150 M10 80 L150 80" stroke="#FAF8F5" strokeWidth="0.5" opacity="0.5"/>
          <rect x="50" y="50" w="60" h="60" fill="none" stroke="#C9A84C" strokeWidth="1" transform="rotate(45 80 80)"/>
        </svg>
      </div>
    )
  },
  {
    num: '02',
    title: 'The Session',
    desc: 'Creating a comfortable space for candid moments.',
    Anim: () => (
      <div className="w-full h-full flex items-center justify-center relative overflow-hidden bg-primary/20 rounded-2xl">
        <div className="grid grid-cols-10 grid-rows-10 w-full h-full opacity-20">
          {Array.from({length: 100}).map((_, i) => (
            <div key={i} className="border border-white/10"></div>
          ))}
        </div>
        <div className="absolute top-0 left-0 w-full h-[2px] bg-accent shadow-[0_0_15px_#C9A84C] animate-[ping_3s_ease-in-out_infinite_alternate]" style={{animationName: 'scan'}}>
          <style>{`@keyframes scan { 0% { top: 0% } 100% { top: 100% } }`}</style>
        </div>
      </div>
    )
  },
  {
    num: '03',
    title: 'The Archive',
    desc: 'High-quality delivery of your lasting memories.',
    Anim: () => (
      <div className="w-full h-full flex items-center justify-center">
        <svg width="200" height="100" viewBox="0 0 200 100" className="opacity-80">
          <path 
            className="animate-[dash_2s_linear_infinite]"
            d="M0 50 L50 50 L60 20 L75 80 L90 10 L105 90 L120 40 L130 50 L200 50" 
            fill="none" stroke="#C9A84C" strokeWidth="2"
            strokeDasharray="250" strokeDashoffset="250"
          >
            <style>{`@keyframes dash { to { stroke-dashoffset: 0; } }`}</style>
          </path>
        </svg>
      </div>
    )
  }
];

const Protocol = () => {
  const container = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card');
      
      cards.forEach((card, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top top+=100',
          endTrigger: container.current,
          end: 'bottom bottom',
          pin: true,
          pinSpacing: false,
          animation: gsap.to(card, {
            scale: 0.9 - (cards.length - 1 - i) * 0.05,
            opacity: 0.5,
            filter: 'blur(10px)',
            ease: 'none'
          }),
          scrub: true,
        });
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section id="protocol" ref={container} className="py-24 px-6 md:px-16 min-h-[300vh] relative bg-primary/95 text-background">
      <div className="max-w-4xl mx-auto mb-20 sticky top-24 z-10">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">The Methodology.</h2>
        <p className="font-data uppercase tracking-widest text-sm text-background/60">Systematic execution for artistic delivery</p>
      </div>
      
      <div className="max-w-4xl mx-auto relative h-full">
        {ProtocolSteps.map((step, i) => (
          <div 
            key={i} 
            className="protocol-card w-full h-[60vh] bg-slate text-background rounded-[3rem] p-8 md:p-16 mb-8 flex flex-col md:flex-row gap-12 border border-accent/10 shadow-2xl relative z-20 origin-top"
          >
            <div className="flex-1 flex flex-col justify-between">
              <div className="font-data text-accent text-xl mb-8">P-_{step.num}</div>
              <div>
                <h3 className="text-3xl md:text-5xl font-bold mb-4">{step.title}</h3>
                <p className="text-lg opacity-70 max-w-sm">{step.desc}</p>
              </div>
            </div>
            <div className="flex-1 bg-slate rounded-3xl overflow-hidden p-6 relative flex items-center justify-center">
              <step.Anim />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const GetStarted = ({ onOpenModal }) => {
  return (
    <section className="py-32 px-6 md:px-16 flex justify-center items-center relative overflow-hidden bg-primary">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-accent/5 pointer-events-none"></div>
      <div className="max-w-3xl w-full text-center relative z-10 border border-white/10 rounded-[3rem] p-12 md:p-24 bg-slate/50 backdrop-blur-md shadow-2xl">
        <h2 className="text-4xl md:text-6xl font-bold mb-6">Ready for your shoot?</h2>
        <p className="text-xl text-slate-400 mb-12">Join the waitlist to secure your session and craft memories that will endure a lifetime.</p>
        <button 
          onClick={onOpenModal}
          className="magnetic-button bg-accent text-primary px-10 py-5 rounded-full text-xl font-bold inline-flex items-center gap-3"
        >
          <span>Join the waitlist</span>
          <ArrowUpRight className="w-6 h-6 relative z-10" />
        </button>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#02050A] pt-24 pb-8 px-6 md:px-16 rounded-t-[4rem] text-slate-400 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <div className="text-3xl font-bold text-background tracking-tight mb-4">SonuClicks.</div>
          <p className="max-w-sm leading-relaxed mb-6">From fleeting moments to lasting memories — explore our work and reserve your shoot.</p>
          <div className="inline-flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/10">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="font-data text-xs tracking-widest uppercase text-background">System Operational</span>
          </div>
        </div>
        <div>
          <h4 className="font-bold text-background mb-6">Navigation</h4>
          <ul className="space-y-4">
            <li><a href="#features" className="hover:text-accent transition-colors">Features</a></li>
            <li><a href="#philosophy" className="hover:text-accent transition-colors">Philosophy</a></li>
            <li><a href="#protocol" className="hover:text-accent transition-colors">Protocol</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-background mb-6">Legal</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Client Agreement</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-data">
        <p>© {new Date().getFullYear()} SonuClicks. All rights reserved.</p>
        <p>Built with precision.</p>
      </div>
    </footer>
  );
};

// Waitlist Modal Component
const WaitlistModal = ({ isOpen, onClose }) => {
  const [status, setStatus] = useState('idle'); // idle, loading, success

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulate network request
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => {
        onClose();
        setTimeout(() => setStatus('idle'), 500);
      }, 3000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-primary/90 backdrop-blur-md cursor-pointer"
        onClick={onClose}
      ></div>
      
      {/* Modal Container */}
      <div className="relative w-full max-w-md bg-slate text-background rounded-[2rem] p-8 border border-white/10 shadow-2xl scale-100 animate-[fadeInUp_0.3s_ease-out]">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors"
        >✕</button>

        {status === 'success' ? (
          <div className="flex flex-col items-center justify-center py-12 text-center animate-[fadeInUp_0.5s_ease-out]">
            <CheckCircle2 className="w-16 h-16 text-accent mb-4 drop-shadow-[0_0_15px_rgba(201,168,76,0.5)]" />
            <h3 className="text-2xl font-bold mb-2">Signal Received.</h3>
            <p className="text-slate-400">You have secured your position in the queue. We will reach out shortly to craft your session.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">Initialize Session</h3>
              <p className="text-sm text-slate-400">Enter your core data to secure a position.</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-data text-accent tracking-widest uppercase mb-1">Identity [Name]</label>
                <input required type="text" className="w-full bg-primary/50 border border-white/10 rounded-xl px-4 py-3 text-background placeholder-white/20 focus:outline-none focus:border-accent transition-colors" placeholder="John Doe" />
              </div>
              
              <div>
                <label className="block text-xs font-data text-accent tracking-widest uppercase mb-1">Signal [Email]</label>
                <input required type="email" className="w-full bg-primary/50 border border-white/10 rounded-xl px-4 py-3 text-background placeholder-white/20 focus:outline-none focus:border-accent transition-colors" placeholder="john@example.com" />
              </div>
              
              <div>
                <label className="block text-xs font-data text-accent tracking-widest uppercase mb-1">Comlink [Phone]</label>
                <input required type="tel" className="w-full bg-primary/50 border border-white/10 rounded-xl px-4 py-3 text-background placeholder-white/20 focus:outline-none focus:border-accent transition-colors" placeholder="+1 (555) 000-0000" />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={status === 'loading'}
              className="w-full py-4 mt-2 rounded-xl bg-accent text-primary font-bold text-lg flex justify-center items-center hover:bg-accent/90 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? (
                <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              ) : (
                'Transmit Request'
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

function App() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="bg-primary min-h-screen text-background antialiased font-heading selection:bg-accent selection:text-primary">
      <Navbar onOpenModal={() => setModalOpen(true)} />
      <Hero onOpenModal={() => setModalOpen(true)} />
      <Features />
      <Philosophy />
      <Protocol />
      <GetStarted onOpenModal={() => setModalOpen(true)} />
      <Footer />
      
      <WaitlistModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  );
}

export default App;
