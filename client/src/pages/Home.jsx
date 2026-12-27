
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import {
   ArrowRight,
   ArrowUpRight,
   BookOpen,
   GraduationCap,
   Users,
   Award,
   Trophy,
   Lightbulb,
   ShieldCheck,
   Heart,
   Star,
   CalendarDays,
   Clock3,
   MapPin,
   Phone,
   Mail,
   CheckCircle2,
   FlaskConical,
   Palette,
   Music,
   Dumbbell,
   Library,
   Target,
   Sparkles,
   Quote,
   ChevronRight,
   School,
   BookMarked,
   Globe2,
   Microscope,
   Medal,
   Bus,
   NotebookPen,
   Monitor,
   Building2,
   Brain,
   Atom,
   Camera,
   ArrowUp,
   Play,
   Compass,
   Gem,
   Laptop,
   Languages,
   Shield,
   Leaf,
} from "lucide-react";

/* =====================================================
   REVEAL ANIMATION
===================================================== */

function Reveal({ children, delay = 0, className = "" }) {
   const ref = useRef(null);
   const [visible, setVisible] = useState(false);

   useEffect(() => {
      const element = ref.current;
      if (!element) return;

      const observer = new IntersectionObserver(
         ([entry]) => {
            if (entry.isIntersecting) {
               setVisible(true);
               observer.unobserve(element);
            }
         },
         { threshold: 0.1 }
      );

      observer.observe(element);
      return () => observer.disconnect();
   }, []);

   return (
      <div
         ref={ref}
         style={{ transitionDelay: `${delay}ms` }}
         className={`${className} transition-all duration-700 ease-out ${visible
               ? "translate-y-0 opacity-100"
               : "translate-y-10 opacity-0"
            }`}
      >
         {children}
      </div>
   );
}

/* =====================================================
   ANIMATED COUNTER
===================================================== */

function Counter({ end, suffix = "" }) {
   const ref = useRef(null);
   const [count, setCount] = useState(0);
   const [started, setStarted] = useState(false);

   useEffect(() => {
      const element = ref.current;
      if (!element) return;

      const observer = new IntersectionObserver(
         ([entry]) => {
            if (entry.isIntersecting) {
               setStarted(true);
               observer.disconnect();
            }
         },
         { threshold: 0.3 }
      );

      observer.observe(element);
      return () => observer.disconnect();
   }, []);

   useEffect(() => {
      if (!started) return;

      let frame;
      let startTime;

      const animate = (timestamp) => {
         if (!startTime) startTime = timestamp;

         const progress = Math.min((timestamp - startTime) / 1600, 1);
         const eased = 1 - Math.pow(1 - progress, 4);

         setCount(Math.floor(eased * end));

         if (progress < 1) {
            frame = requestAnimationFrame(animate);
         }
      };

      frame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(frame);
   }, [started, end]);

   return (
      <span ref={ref}>
         {count}
         {suffix}
      </span>
   );
}

/* =====================================================
   SECTION HEADING
===================================================== */

function SectionHeading({
   eyebrow,
   title,
   description,
   center = true,
}) {
   return (
      <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
         <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d8bd96]/20 bg-[#d8bd96]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#e5c99f] sm:text-xs">
            <Sparkles size={14} />
            {eyebrow}
         </div>

         <h2 className="text-3xl font-black leading-tight tracking-tight text-[#fff3e2] sm:text-4xl md:text-5xl">
            {title}
         </h2>

         {description && (
            <p className="mt-5 text-sm leading-8 text-[#b8a994] sm:text-base">
               {description}
            </p>
         )}
      </div>
   );
}

/* =====================================================
   3D FLOATING SCHOOL SCENE
===================================================== */

function SchoolScene() {
   return (
      <div className="school-scene relative mx-auto h-[390px] w-full max-w-[590px] sm:h-[480px]">
         <div className="scene-glow absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#cba36c]/20 blur-[80px]" />

         <div className="scene-orbit scene-orbit-one absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d8bd96]/20 sm:h-[380px] sm:w-[380px]" />

         <div className="scene-orbit scene-orbit-two absolute left-1/2 top-1/2 h-[245px] w-[245px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#d8bd96]/30 sm:h-[320px] sm:w-[320px]" />

         <div className="scene-orbit scene-orbit-three absolute left-1/2 top-1/2 h-[185px] w-[185px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d8bd96]/10 sm:h-[260px] sm:w-[260px]" />

         <div className="school-building absolute left-1/2 top-1/2 z-10 w-[235px] -translate-x-1/2 -translate-y-1/2 sm:w-[290px]">
            <div className="relative rounded-t-[90px] border border-[#e8cda2]/30 bg-gradient-to-b from-[#dbc39c] via-[#98734d] to-[#463324] px-5 pb-5 pt-10 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
               <div className="absolute -top-5 left-1/2 h-10 w-28 -translate-x-1/2 rounded-t-full border border-[#f3dbb3]/30 bg-gradient-to-b from-[#f1d7a9] to-[#8b6844]" />

               <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/30 bg-[#38281c] text-[#e9c998] shadow-lg">
                  <School size={27} />
               </div>

               <div className="mt-4 text-center">
                  <p className="text-[9px] font-black tracking-[2px] text-[#3b2a1d]">
                     DEMO PUBLIC SCHOOL
                  </p>
                  <div className="mx-auto mt-2 h-0.5 w-16 bg-[#e9d0a6]" />
               </div>

               <div className="mt-6 grid grid-cols-5 gap-2">
                  {Array.from({ length: 10 }).map((_, index) => (
                     <div
                        key={index}
                        className="h-8 rounded-t-lg border border-[#f0d7ad]/30 bg-gradient-to-b from-[#382b20] to-[#60452d] shadow-inner"
                     />
                  ))}
               </div>

               <div className="mx-auto mt-4 h-16 w-14 rounded-t-full border border-[#f1d6a7]/40 bg-gradient-to-b from-[#3b291b] to-[#1e1711] shadow-inner" />

               <div className="absolute -left-7 bottom-0 h-24 w-7 rounded-t-lg border border-[#e5c99f]/20 bg-gradient-to-b from-[#a7855d] to-[#3b291d]" />
               <div className="absolute -right-7 bottom-0 h-24 w-7 rounded-t-lg border border-[#e5c99f]/20 bg-gradient-to-b from-[#a7855d] to-[#3b291d]" />
            </div>

            <div className="h-5 rounded-b-xl border border-[#d8bd96]/30 bg-gradient-to-r from-[#59412c] via-[#c19b6a] to-[#59412c] shadow-xl" />

            <div className="mx-auto h-3 w-[112%] -translate-x-[5%] rounded-full bg-[#d8bd96]/30 blur-sm" />
         </div>

         {/* Floating learning cards */}
         <div className="scene-float-one absolute left-0 top-12 z-20 rounded-2xl border border-white/15 bg-[#34281d]/90 p-3 shadow-2xl backdrop-blur-xl sm:left-3 sm:p-4">
            <div className="flex items-center gap-3">
               <div className="rounded-xl bg-[#d8bd96]/15 p-3 text-[#e9ca99]">
                  <BookOpen size={22} />
               </div>
               <div>
                  <p className="text-[9px] text-[#bca98e]">Learning</p>
                  <p className="text-xs font-black text-[#fff0d9]">
                     Knowledge First
                  </p>
               </div>
            </div>
         </div>

         <div className="scene-float-two absolute right-0 top-20 z-20 rounded-2xl border border-white/15 bg-[#34281d]/90 p-3 shadow-2xl backdrop-blur-xl sm:right-2 sm:p-4">
            <div className="flex items-center gap-3">
               <div className="rounded-xl bg-[#d8bd96]/15 p-3 text-[#e9ca99]">
                  <Atom size={22} />
               </div>
               <div>
                  <p className="text-[9px] text-[#bca98e]">Discovery</p>
                  <p className="text-xs font-black text-[#fff0d9]">
                     Think Beyond
                  </p>
               </div>
            </div>
         </div>

         <div className="scene-float-three absolute bottom-10 left-0 z-20 rounded-2xl border border-white/15 bg-[#34281d]/90 p-3 shadow-2xl backdrop-blur-xl sm:left-2 sm:p-4">
            <div className="flex items-center gap-3">
               <div className="rounded-xl bg-[#d8bd96]/15 p-3 text-[#e9ca99]">
                  <Trophy size={22} />
               </div>
               <div>
                  <p className="text-[9px] text-[#bca98e]">Student Life</p>
                  <p className="text-xs font-black text-[#fff0d9]">
                     Grow With Confidence
                  </p>
               </div>
            </div>
         </div>

         <div className="scene-float-four absolute bottom-12 right-0 z-20 rounded-2xl border border-white/15 bg-[#34281d]/90 p-3 shadow-2xl backdrop-blur-xl sm:right-1 sm:p-4">
            <div className="flex items-center gap-3">
               <div className="rounded-xl bg-[#d8bd96]/15 p-3 text-[#e9ca99]">
                  <Heart size={22} />
               </div>
               <div>
                  <p className="text-[9px] text-[#bca98e]">Our Values</p>
                  <p className="text-xs font-black text-[#fff0d9]">
                     Every Child Matters
                  </p>
               </div>
            </div>
         </div>

         <div className="absolute bottom-0 left-1/2 z-0 h-8 w-[80%] -translate-x-1/2 rounded-full bg-black/40 blur-xl" />
      </div>
   );
}

/* =====================================================
   MAIN HOME PAGE
===================================================== */

export default function Home() {
   const stats = [
      { number: 1500, suffix: "+", label: "Happy Students", icon: Users },
      { number: 80, suffix: "+", label: "Expert Teachers", icon: GraduationCap },
      { number: 25, suffix: "+", label: "Years of Learning", icon: Award },
      { number: 95, suffix: "%", label: "Academic Results", icon: Trophy },
   ];

   const features = [
      {
         icon: BookOpen,
         title: "Quality Education",
         description:
            "Strong academic foundations through engaging lessons, individual attention and conceptual understanding.",
      },
      {
         icon: ShieldCheck,
         title: "Safe Environment",
         description:
            "A caring and disciplined campus where students feel supported, respected and confident.",
      },
      {
         icon: Lightbulb,
         title: "Creative Thinking",
         description:
            "Practical learning that encourages curiosity, independent thinking and problem-solving.",
      },
      {
         icon: Trophy,
         title: "All-Round Growth",
         description:
            "Sports, competitions and activities that help students discover their talents.",
      },
      {
         icon: Users,
         title: "Personal Attention",
         description:
            "Supportive teachers, regular feedback and a positive learning experience for every student.",
      },
      {
         icon: Globe2,
         title: "Future Ready",
         description:
            "Digital awareness, communication skills and modern learning for tomorrow.",
      },
   ];

   const programs = [
      {
         icon: BookMarked,
         title: "Pre-Primary",
         classes: "Nursery – UKG",
         description:
            "A joyful beginning through stories, activities, discovery and playful learning.",
         color: "from-[#82613e] to-[#3d2b1d]",
         image:
            "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=85",
      },
      {
         icon: Library,
         title: "Primary School",
         classes: "Class I – V",
         description:
            "Building strong foundations through exploration, creativity and confidence.",
         color: "from-[#66704e] to-[#303b2a]",
         image:
            "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85",
      },
      {
         icon: GraduationCap,
         title: "Middle School",
         classes: "Class VI – VIII",
         description:
            "Developing knowledge, curiosity and independent thinking across subjects.",
         color: "from-[#765747] to-[#3e2b24]",
         image:
            "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=900&q=85",
      },
      {
         icon: Medal,
         title: "Secondary School",
         classes: "Class IX – X",
         description:
            "Strengthening subject knowledge, critical thinking and academic confidence.",
         color: "from-[#465d70] to-[#263646]",
         image:
            "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=85",
      },
      {
         icon: Microscope,
         title: "Senior Secondary",
         classes: "Class XI – XII",
         description:
            "Focused learning, subject pathways and preparation for future opportunities.",
         color: "from-[#73554d] to-[#3e2926]",
         image:
            "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=85",
      },
   ];

   const facilities = [
      {
         icon: Monitor,
         title: "Smart Classrooms",
         text: "Interactive learning experiences supported by digital tools.",
      },
      {
         icon: FlaskConical,
         title: "Science Laboratories",
         text: "Hands-on exploration and practical understanding of science.",
      },
      {
         icon: Library,
         title: "Learning Library",
         text: "A welcoming space for reading, research and imagination.",
      },
      {
         icon: Dumbbell,
         title: "Sports & Fitness",
         text: "Opportunities to develop teamwork, discipline and healthy habits.",
      },
      {
         icon: Laptop,
         title: "Computer Learning",
         text: "Digital awareness and technology skills for the future.",
      },
      {
         icon: Bus,
         title: "Transport Support",
         text: "School transport information and route assistance for families.",
      },
   ];

   const activities = [
      {
         icon: FlaskConical,
         title: "Science & Discovery",
         text: "Explore, experiment and learn through practical activities.",
      },
      {
         icon: Palette,
         title: "Art & Creativity",
         text: "Express imagination through art, craft and creative projects.",
      },
      {
         icon: Music,
         title: "Music & Culture",
         text: "Celebrate expression, rhythm and cultural traditions.",
      },
      {
         icon: Dumbbell,
         title: "Sports & Fitness",
         text: "Build teamwork, discipline and a healthy lifestyle.",
      },
      {
         icon: Microscope,
         title: "Practical Learning",
         text: "Discover new ideas through observation and exploration.",
      },
      {
         icon: NotebookPen,
         title: "Learning Skills",
         text: "Develop communication, curiosity and independent thinking.",
      },
   ];

   const notices = [
      {
         date: "05",
         month: "DEC",
         category: "Admissions",
         title: "Admissions Open for Academic Session 2026–27",
         description:
            "Registration enquiries are welcome for the available classes.",
      },
      {
         date: "12",
         month: "DEC",
         category: "School Event",
         title: "Annual Cultural Celebration",
         description:
            "A showcase of student creativity, performances and activities.",
      },
      {
         date: "18",
         month: "DEC",
         category: "Academics",
         title: "Term Assessment Information",
         description:
            "Assessment information and instructions for students and parents.",
      },
   ];

   const testimonials = [
      {
         quote:
            "A positive learning environment helps children feel encouraged to ask questions and learn with confidence.",
         name: "Parent of Class VI Student",
         role: "Illustrative Demo Feedback",
         initial: "P",
      },
      {
         quote:
            "Classroom discussions and creative activities make learning an enjoyable experience.",
         name: "Student, Class VIII",
         role: "Illustrative Demo Feedback",
         initial: "S",
      },
      {
         quote:
            "A supportive school environment can make a meaningful difference in a child's growth.",
         name: "Parent of Class IV Student",
         role: "Illustrative Demo Feedback",
         initial: "P",
      },
   ];

   return (
      <main className="relative min-h-screen overflow-hidden bg-[#17130f] text-[#f7eddd]">

         {/* GLOBAL STYLES */}
         <style>{`
        html {
          scroll-behavior: smooth;
        }

        .school-scene {
          perspective: 1100px;
          transform-style: preserve-3d;
        }

        .school-building {
          transform-style: preserve-3d;
          animation: buildingFloat 6s ease-in-out infinite;
          filter: drop-shadow(0 25px 35px rgba(0,0,0,.3));
        }

        .scene-orbit {
          animation: orbitRotate 22s linear infinite;
          transform-style: preserve-3d;
        }

        .scene-orbit-two {
          animation-direction: reverse;
          animation-duration: 17s;
        }

        .scene-orbit-three {
          animation-duration: 28s;
        }

        .scene-float-one {
          animation: sceneFloat 5s ease-in-out infinite;
        }

        .scene-float-two {
          animation: sceneFloat 6s ease-in-out infinite reverse;
        }

        .scene-float-three {
          animation: sceneFloat 5.5s ease-in-out infinite;
        }

        .scene-float-four {
          animation: sceneFloat 7s ease-in-out infinite reverse;
        }

        .premium-card {
          transform-style: preserve-3d;
          transition: transform .5s ease, border-color .5s ease;
        }

        .premium-card:hover {
          transform: perspective(900px) rotateX(3deg) rotateY(-3deg) translateY(-8px);
        }

        .glass-panel {
          background: rgba(53, 40, 29, .65);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }

        .hero-grid {
          background-image:
            linear-gradient(rgba(222,194,153,.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(222,194,153,.035) 1px, transparent 1px);
          background-size: 46px 46px;
          mask-image: linear-gradient(to bottom, black, transparent);
        }

        .gold-text {
          background: linear-gradient(110deg, #f5dfb7, #c59a64, #f0d2a0);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        @keyframes buildingFloat {
          0%,100% { transform: translateY(0) rotateY(-5deg); }
          50% { transform: translateY(-12px) rotateY(5deg); }
        }

        @keyframes orbitRotate {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        @keyframes sceneFloat {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-13px); }
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

         {/* BACKGROUND */}
         <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
            <div className="absolute -left-48 top-40 h-[450px] w-[450px] rounded-full bg-[#9b7042]/10 blur-[130px]" />
            <div className="absolute -right-48 top-[900px] h-[500px] w-[500px] rounded-full bg-[#c09a67]/10 blur-[140px]" />
            <div className="absolute left-1/2 top-[2200px] h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-[#715033]/10 blur-[140px]" />
         </div>

         {/* HERO */}
         <section className="relative isolate overflow-hidden border-b border-[#d7b98b]/10 bg-[#211a14]">
            <div className="hero-grid pointer-events-none absolute inset-0" />

            <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#9b7042]/15 blur-[100px]" />
            <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#c09a67]/10 blur-[100px]" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 md:grid-cols-2 md:py-24 lg:px-8">

               <Reveal>
                  <div className="relative z-10">
                     <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d7b98b]/30 bg-[#d7b98b]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#e5c89b] sm:text-xs">
                        <Sparkles size={17} />
                        Welcome to Demo Public School
                     </div>

                     <h1 className="max-w-2xl text-4xl font-black leading-[1.12] tracking-tight text-[#fff5e6] sm:text-5xl md:text-6xl lg:text-[4.3rem]">
                        Discover.
                        <span className="block gold-text">Dream.</span>
                        <span className="block text-[#fff5e6]">
                           Become More.
                        </span>
                     </h1>

                     <p className="mt-7 max-w-xl text-base leading-8 text-[#c5b5a1] sm:text-lg">
                        Welcome to Demo Public School, a place where curiosity is
                        encouraged, ideas take shape and every learner is inspired
                        to build a brighter future.
                     </p>

                     <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                        <Link
                           to="/admissions"
                           className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#e3c69a] to-[#bd9460] px-7 py-4 text-sm font-black text-[#302217] shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
                        >
                           Apply for Admission
                           <ArrowRight
                              size={18}
                              className="transition group-hover:translate-x-1"
                           />
                        </Link>

                        <Link
                           to="/about"
                           className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#d4b58b]/40 bg-white/[0.04] px-7 py-4 text-sm font-bold text-[#f2dfc4] transition duration-300 hover:-translate-y-1 hover:bg-white/10"
                        >
                           Discover Our School
                           <ArrowUpRight size={17} />
                        </Link>
                     </div>

                     <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-7 text-xs font-semibold text-[#b9a891] sm:text-sm">
                        <span className="inline-flex items-center gap-2">
                           <CheckCircle2 size={16} className="text-[#c9aa7c]" />
                           Student-Centred Learning
                        </span>
                        <span className="inline-flex items-center gap-2">
                           <CheckCircle2 size={16} className="text-[#c9aa7c]" />
                           Holistic Development
                        </span>
                     </div>
                  </div>
               </Reveal>

               <Reveal delay={180}>
                  <SchoolScene />
               </Reveal>
            </div>

            <div className="relative mx-auto flex max-w-7xl items-center justify-between border-t border-white/10 px-4 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#a99478] sm:px-6 lg:px-8">
               <span>Learn • Explore • Achieve</span>
               <a href="#school-intro" className="flex items-center gap-2 hover:text-[#f0d5a9]">
                  Scroll to explore
                  <ArrowRight size={14} />
               </a>
            </div>
         </section>

         {/* STATS */}
         <section className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-3 rounded-[2rem] border border-[#d7b98b]/15 bg-[#241c15] p-4 shadow-2xl sm:gap-5 sm:p-7 md:grid-cols-4">
               {stats.map((stat, index) => {
                  const Icon = stat.icon;

                  return (
                     <Reveal key={stat.label} delay={index * 80}>
                        <div className="group rounded-2xl px-2 py-5 text-center transition hover:bg-[#d7b98b]/[0.07] sm:px-4">
                           <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d7b98b]/20 bg-[#d7b98b]/10 text-[#d9b989] transition group-hover:rotate-6 group-hover:scale-110">
                              <Icon size={23} />
                           </div>
                           <h3 className="mt-4 text-3xl font-black text-[#f0d7b0] sm:text-4xl">
                              <Counter end={stat.number} suffix={stat.suffix} />
                           </h3>
                           <p className="mt-2 text-xs font-semibold text-[#b5a28b] sm:text-sm">
                              {stat.label}
                           </p>
                        </div>
                     </Reveal>
                  );
               })}
            </div>

            <p className="mt-3 text-center text-[10px] text-[#8f806e]">
               Illustrative demo figures. Replace with verified school information.
            </p>
         </section>

         {/* INTRODUCTION */}
         <section
            id="school-intro"
            className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8"
         >
            <div className="grid items-center gap-14 md:grid-cols-2">
               <Reveal>
                  <div className="relative mx-auto w-full max-w-lg">
                     <div className="absolute -left-4 -top-4 h-24 w-24 rounded-tl-[3rem] border-l-2 border-t-2 border-[#b9915f]" />

                     <div className="relative overflow-hidden rounded-[2rem] border border-[#d7b98b]/20 bg-[#2b2118] p-3 shadow-2xl">
                        <img
                           src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85"
                           alt="Students learning together"
                           loading="lazy"
                           className="h-[390px] w-full rounded-[1.5rem] object-cover sm:h-[470px]"
                        />

                        <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/20 bg-[#211a14]/90 p-5 backdrop-blur-xl">
                           <div className="flex items-center gap-3">
                              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#d9bd91] text-[#2b2118]">
                                 <GraduationCap size={26} />
                              </div>
                              <div>
                                 <p className="text-xs text-[#cbb99f]">Our Philosophy</p>
                                 <h3 className="text-base font-black text-[#fff2df]">
                                    Every Learner Matters
                                 </h3>
                              </div>
                           </div>
                        </div>
                     </div>

                     <div className="absolute -bottom-5 -right-5 h-24 w-24 rounded-br-[3rem] border-b-2 border-r-2 border-[#b9915f]" />
                  </div>
               </Reveal>

               <Reveal delay={150}>
                  <div>
                     <SectionHeading
                        eyebrow="About Our School"
                        title="A Learning Community That Inspires."
                        description="Demo Public School is presented as a learning community focused on nurturing curious minds, strong character and a lifelong love of learning. Our vision brings together academic development, creativity and a supportive school culture."
                        center={false}
                     />

                     <div className="mt-8 grid grid-cols-2 gap-4">
                        <div className="premium-card rounded-2xl border border-[#d7b98b]/15 bg-[#241c15] p-5">
                           <Target className="text-[#d6b27e]" size={26} />
                           <h3 className="mt-4 font-black text-[#f4e4cc]">Our Mission</h3>
                           <p className="mt-2 text-xs leading-6 text-[#b5a28b] sm:text-sm">
                              Help every learner develop their abilities and confidence.
                           </p>
                        </div>

                        <div className="premium-card rounded-2xl border border-[#d7b98b]/15 bg-[#241c15] p-5">
                           <Lightbulb className="text-[#d6b27e]" size={26} />
                           <h3 className="mt-4 font-black text-[#f4e4cc]">Our Vision</h3>
                           <p className="mt-2 text-xs leading-6 text-[#b5a28b] sm:text-sm">
                              Encourage responsible, thoughtful and creative citizens.
                           </p>
                        </div>
                     </div>

                     <Link
                        to="/about"
                        className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-[#d9bd91] px-6 py-4 text-sm font-black text-[#2b2118] transition hover:-translate-y-1 hover:bg-[#f0d8b2]"
                     >
                        Know More About Us
                        <ArrowRight size={18} className="transition group-hover:translate-x-1" />
                     </Link>
                  </div>
               </Reveal>
            </div>
         </section>

         {/* WHY CHOOSE US */}
         <section className="relative bg-[#211a14] px-4 py-20 sm:px-6 md:py-28 lg:px-8">
            <div className="mx-auto max-w-7xl">
               <Reveal>
                  <SectionHeading
                     eyebrow="Why Choose Demo Public School"
                     title="More Than Just a Classroom."
                     description="An enriching learning experience combines knowledge, creativity, confidence and opportunities to discover new interests."
                  />
               </Reveal>

               <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {features.map((feature, index) => {
                     const Icon = feature.icon;

                     return (
                        <Reveal key={feature.title} delay={index * 70}>
                           <div className="premium-card group relative h-full overflow-hidden rounded-[1.7rem] border border-[#d7b98b]/15 bg-[#2b2118] p-7 hover:border-[#d7b98b]/40 hover:shadow-2xl sm:p-8">
                              <span className="absolute right-6 top-5 text-5xl font-black text-white/[0.04]">
                                 0{index + 1}
                              </span>

                              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d7b98b]/20 bg-[#d7b98b]/10 text-[#dfc092] transition group-hover:rotate-6 group-hover:bg-[#d7b98b] group-hover:text-[#2b2118]">
                                 <Icon size={26} />
                              </div>

                              <h3 className="mt-7 text-xl font-black text-[#f6e8d4]">
                                 {feature.title}
                              </h3>

                              <p className="mt-3 text-sm leading-7 text-[#b6a590]">
                                 {feature.description}
                              </p>

                              <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d5b17d]">
                                 Learn & Explore
                                 <ArrowUpRight size={15} />
                              </div>
                           </div>
                        </Reveal>
                     );
                  })}
               </div>
            </div>
         </section>

         {/* ACADEMIC PROGRAMS */}
         <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
            <Reveal>
               <SectionHeading
                  eyebrow="Academic Programs"
                  title="Learning at Every Stage."
                  description="A structured learning journey designed to support students as they develop knowledge, skills and confidence."
               />
            </Reveal>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
               {programs.map((program, index) => {
                  const Icon = program.icon;

                  return (
                     <Reveal key={program.title} delay={index * 90}>
                        <div className="premium-card group h-full overflow-hidden rounded-[1.8rem] border border-[#d7b98b]/15 bg-[#241c15] hover:border-[#d7b98b]/40 hover:shadow-2xl">
                           <div className="relative h-52 overflow-hidden">
                              <img
                                 src={program.image}
                                 alt={program.title}
                                 loading="lazy"
                                 className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                              />
                              <div className={`absolute inset-0 bg-gradient-to-t ${program.color} opacity-65`} />

                              <div className="absolute left-5 top-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur-lg">
                                 <Icon size={27} />
                              </div>

                              <span className="absolute bottom-5 right-5 rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">
                                 {program.classes}
                              </span>
                           </div>

                           <div className="p-7">
                              <h3 className="text-2xl font-black text-[#f4e5d0]">
                                 {program.title}
                              </h3>

                              <p className="mt-3 text-sm leading-7 text-[#b6a590]">
                                 {program.description}
                              </p>

                              <Link
                                 to="/academics"
                                 className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#d8b786] transition hover:gap-4"
                              >
                                 Explore Program
                                 <ArrowRight size={17} />
                              </Link>
                           </div>
                        </div>
                     </Reveal>
                  );
               })}
            </div>
         </section>

         {/* FACILITIES */}
         <section className="relative overflow-hidden bg-[#302419] px-4 py-20 sm:px-6 md:py-28 lg:px-8">
            <div className="absolute -right-40 top-0 h-96 w-96 rounded-full border border-[#d7b98b]/10" />

            <div className="relative mx-auto max-w-7xl">
               <Reveal>
                  <SectionHeading
                     eyebrow="Campus & Facilities"
                     title="Spaces That Make Learning Come Alive."
                     description="Explore the facilities featured in our school website demonstration. Actual availability should be confirmed by the school."
                  />
               </Reveal>

               <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {facilities.map((facility, index) => {
                     const Icon = facility.icon;

                     return (
                        <Reveal key={facility.title} delay={index * 80}>
                           <div className="premium-card group h-full rounded-[1.7rem] border border-white/10 bg-white/[0.045] p-7 hover:border-[#d7b98b]/40 hover:bg-white/[0.08]">
                              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d7b98b]/20 bg-[#d7b98b]/10 text-[#e2c394] transition group-hover:rotate-6 group-hover:bg-[#d7b98b] group-hover:text-[#302419]">
                                 <Icon size={26} />
                              </div>

                              <h3 className="mt-6 text-xl font-black text-[#f7e9d5]">
                                 {facility.title}
                              </h3>

                              <p className="mt-3 text-sm leading-7 text-[#c0ae98]">
                                 {facility.text}
                              </p>
                           </div>
                        </Reveal>
                     );
                  })}
               </div>
            </div>
         </section>

         {/* BEYOND ACADEMICS */}
         <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
            <div className="grid items-center gap-12 md:grid-cols-2">
               <Reveal>
                  <div>
                     <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d7b98b]/25 bg-[#d7b98b]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e4c393]">
                        <Sparkles size={15} />
                        Beyond Academics
                     </div>

                     <h2 className="text-3xl font-black leading-tight text-[#fff1df] sm:text-4xl md:text-5xl">
                        Discover Talents.
                        <span className="block text-[#dcb984]">
                           Build Confidence.
                        </span>
                     </h2>

                     <p className="mt-6 max-w-xl text-sm leading-8 text-[#c2b09a] sm:text-base">
                        Education goes beyond textbooks. Creative experiences,
                        teamwork and participation help students develop confidence,
                        leadership and communication skills.
                     </p>

                     <Link
                        to="/gallery"
                        className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-[#d9bd91] px-6 py-4 text-sm font-black text-[#302217] transition hover:-translate-y-1 hover:bg-[#f0d8b2]"
                     >
                        Explore Student Life
                        <ArrowRight size={18} />
                     </Link>
                  </div>
               </Reveal>

               <div className="grid grid-cols-2 gap-4">
                  {activities.map((activity, index) => {
                     const Icon = activity.icon;

                     return (
                        <Reveal key={activity.title} delay={index * 80}>
                           <div className="premium-card group h-full rounded-2xl border border-white/10 bg-white/[0.05] p-5 hover:bg-white/[0.10] sm:p-7">
                              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#d7b98b]/20 bg-[#d7b98b]/10 text-[#e2c394] transition group-hover:rotate-6">
                                 <Icon size={24} />
                              </div>

                              <h3 className="mt-5 text-base font-black text-[#f7e9d5] sm:text-lg">
                                 {activity.title}
                              </h3>

                              <p className="mt-3 text-xs leading-6 text-[#c0ae98] sm:text-sm">
                                 {activity.text}
                              </p>
                           </div>
                        </Reveal>
                     );
                  })}
               </div>
            </div>
         </section>

         {/* CAMPUS SHOWCASE */}
         <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
            <Reveal>
               <div className="grid overflow-hidden rounded-[2rem] border border-[#d7b98b]/20 bg-[#241c15] md:grid-cols-2">
                  <div className="relative min-h-[300px] overflow-hidden">
                     <img
                        src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=85"
                        alt="School campus building"
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-105"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-[#17130f]/70 to-transparent" />

                     <div className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-bold text-white backdrop-blur-md">
                        <MapPin size={13} className="mr-2 inline" />
                        School Campus Showcase
                     </div>
                  </div>

                  <div className="flex flex-col justify-center p-7 sm:p-10 md:p-12">
                     <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d7b98b]/10 text-[#e2c394]">
                        <Building2 size={28} />
                     </div>

                     <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d6b17d]">
                        A Place to Belong
                     </p>

                     <h2 className="mt-4 text-3xl font-black leading-tight text-[#fff1df] sm:text-4xl">
                        A Campus That Inspires Learning.
                     </h2>

                     <p className="mt-5 text-sm leading-8 text-[#b9a791]">
                        A welcoming learning environment gives students the space
                        to explore new ideas, build friendships and discover what
                        they can achieve.
                     </p>

                     <Link
                        to="/gallery"
                        className="group mt-8 inline-flex w-fit items-center gap-3 rounded-xl border border-[#d7b98b]/35 px-6 py-4 text-sm font-bold text-[#e8c99a] transition hover:bg-[#d7b98b]/10"
                     >
                        View School Gallery
                        <ArrowUpRight size={17} />
                     </Link>
                  </div>
               </div>
            </Reveal>
         </section>

         {/* NOTICE BOARD */}
         <section className="bg-[#211a14] px-4 py-20 sm:px-6 md:py-28 lg:px-8">
            <div className="mx-auto max-w-7xl">
               <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                  <Reveal>
                     <SectionHeading
                        eyebrow="Latest Updates"
                        title="What's Happening at School?"
                        description="Stay informed about school announcements, events and academic updates."
                        center={false}
                     />
                  </Reveal>

                  <Link
                     to="/notices"
                     className="group inline-flex w-fit items-center gap-2 rounded-xl border border-[#d7b98b]/30 px-5 py-3 text-sm font-bold text-[#e1c08f] transition hover:bg-[#d7b98b]/10"
                  >
                     View All Notices
                     <ArrowUpRight size={17} />
                  </Link>
               </div>

               <div className="mt-12 grid gap-5 lg:grid-cols-3">
                  {notices.map((notice, index) => (
                     <Reveal key={notice.title} delay={index * 100}>
                        <div className="premium-card group flex h-full gap-5 rounded-[1.5rem] border border-[#d7b98b]/15 bg-[#2b2118] p-5 hover:border-[#d7b98b]/40 sm:p-6">
                           <div className="flex h-[76px] w-[70px] shrink-0 flex-col items-center justify-center rounded-2xl bg-[#d7b98b]/10 text-[#e4c391]">
                              <span className="text-2xl font-black">{notice.date}</span>
                              <span className="text-[10px] font-bold tracking-[0.2em]">
                                 {notice.month}
                              </span>
                           </div>

                           <div className="min-w-0">
                              <span className="inline-block rounded-full bg-[#d7b98b]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#d9b783]">
                                 {notice.category}
                              </span>

                              <h3 className="mt-3 text-base font-black leading-snug text-[#f6e8d4] transition group-hover:text-[#e3c18f]">
                                 {notice.title}
                              </h3>

                              <p className="mt-2 text-xs leading-6 text-[#b8a590] sm:text-sm">
                                 {notice.description}
                              </p>
                           </div>
                        </div>
                     </Reveal>
                  ))}
               </div>

               <p className="mt-4 text-center text-[10px] text-[#92816c]">
                  Sample notice board content for website demonstration.
               </p>
            </div>
         </section>

         {/* TESTIMONIALS */}
         <section className="px-4 py-20 sm:px-6 md:py-28 lg:px-8">
            <div className="mx-auto max-w-7xl">
               <Reveal>
                  <SectionHeading
                     eyebrow="Voices of Our Community"
                     title="A School Built on Trust."
                     description="A positive school experience grows through the partnership of students, parents and educators."
                  />
               </Reveal>

               <div className="mt-14 grid gap-5 md:grid-cols-3">
                  {testimonials.map((item, index) => (
                     <Reveal key={item.name} delay={index * 100}>
                        <div className="premium-card relative h-full rounded-[1.7rem] border border-[#d7b98b]/15 bg-[#241c15] p-7 hover:border-[#d7b98b]/35 hover:shadow-2xl">
                           <Quote size={35} className="text-[#b28b5a]" fill="currentColor" />

                           <div className="mt-5 flex gap-1 text-[#d9b783]">
                              {[1, 2, 3, 4, 5].map((star) => (
                                 <Star key={star} size={15} fill="currentColor" />
                              ))}
                           </div>

                           <p className="mt-5 text-sm leading-8 text-[#c8b8a3]">
                              "{item.quote}"
                           </p>

                           <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5">
                              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#d7b98b] text-lg font-black text-[#302217]">
                                 {item.initial}
                              </div>

                              <div>
                                 <h4 className="text-sm font-black text-[#f6e8d4]">
                                    {item.name}
                                 </h4>
                                 <p className="mt-1 text-xs text-[#a9967d]">
                                    {item.role}
                                 </p>
                              </div>
                           </div>
                        </div>
                     </Reveal>
                  ))}
               </div>

               <p className="mt-5 text-center text-[10px] text-[#92816c]">
                  Illustrative demo testimonials. Replace with genuine approved feedback before publishing.
               </p>
            </div>
         </section>

         {/* TEACHER PROMO */}
         <section className="px-4 pb-20 sm:px-6 lg:px-8">
            <Reveal>
               <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#d7b98b]/20 bg-gradient-to-br from-[#35271c] to-[#201810] p-7 shadow-2xl sm:p-12 md:p-14">
                  <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#d7b98b]/10" />
                  <div className="absolute -right-8 -top-12 h-44 w-44 rounded-full border border-[#d7b98b]/10" />

                  <div className="relative grid items-center gap-10 md:grid-cols-[1fr_auto]">
                     <div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#d7b98b]/25 bg-[#d7b98b]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e4c393]">
                           <Users size={15} />
                           Teacher Community
                        </div>

                        <h2 className="mt-6 max-w-2xl text-3xl font-black leading-tight text-[#fff1df] sm:text-4xl md:text-5xl">
                           Empowering Teachers.
                           <span className="block text-[#dcb984]">
                              Inspiring Students.
                           </span>
                        </h2>

                        <p className="mt-5 max-w-xl text-sm leading-8 text-[#c2b09a] sm:text-base">
                           Teachers play an important role in every student's
                           learning journey. Explore the faculty section and
                           discover our teacher community.
                        </p>

                        <Link
                           to="/teacher"
                           className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-[#d9bd91] px-7 py-4 text-sm font-black text-[#302217] transition hover:-translate-y-1 hover:bg-[#f0d8b2]"
                        >
                           Meet Our Teachers
                           <ArrowRight size={18} />
                        </Link>
                     </div>

                     <div className="hidden h-48 w-48 items-center justify-center rounded-[2rem] border border-[#d7b98b]/20 bg-[#d7b98b]/10 text-[#e6c99d] md:flex">
                        <Users size={85} strokeWidth={1.2} />
                     </div>
                  </div>
               </div>
            </Reveal>
         </section>

         {/* ADMISSION CTA */}
         <section className="px-4 pb-20 sm:px-6 md:pb-24 lg:px-8">
            <Reveal>
               <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#d8bc91] to-[#b58b58] px-6 py-14 text-center shadow-2xl shadow-black/20 sm:px-12 sm:py-20">
                  <div className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full border border-[#3e2c1b]/15" />
                  <div className="pointer-events-none absolute -right-20 -bottom-24 h-80 w-80 rounded-full border border-[#3e2c1b]/15" />

                  <div className="relative mx-auto max-w-3xl">
                     <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#3e2c1b]/15 bg-[#3e2c1b]/10 text-[#3e2c1b]">
                        <GraduationCap size={34} />
                     </div>

                     <p className="mt-7 text-xs font-black uppercase tracking-[0.25em] text-[#513b25]">
                        Begin Your Journey
                     </p>

                     <h2 className="mt-4 text-3xl font-black leading-tight text-[#2d2117] sm:text-4xl md:text-5xl">
                        Give Your Child a
                        <span className="block text-[#fff3df]">
                           Brighter Tomorrow.
                        </span>
                     </h2>

                     <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#4d3925] sm:text-base">
                        Take the first step towards a meaningful learning journey.
                        Connect with our admissions team and explore the school.
                     </p>

                     <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                        <Link
                           to="/admissions"
                           className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[#302217] px-7 py-4 text-sm font-black text-[#f8e8cf] transition hover:-translate-y-1 hover:bg-[#493526]"
                        >
                           Start Admission Enquiry
                           <ArrowRight size={18} />
                        </Link>

                        <Link
                           to="/contact"
                           className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#493526]/35 px-7 py-4 text-sm font-black text-[#302217] transition hover:bg-white/20"
                        >
                           Contact Our School
                           <ArrowUpRight size={17} />
                        </Link>
                     </div>
                  </div>
               </div>
            </Reveal>
         </section>

         {/* CONTACT STRIP */}
         <section className="border-y border-[#d7b98b]/15 bg-[#241c15] px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto grid max-w-7xl gap-7 sm:grid-cols-3">
               <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#d7b98b]/10 text-[#d9b783]">
                     <Phone size={21} />
                  </div>
                  <div>
                     <p className="text-xs font-semibold text-[#aa987f]">Call Us</p>
                     <p className="mt-1 text-sm font-black text-[#f4e5d0]">
                        Contact School Office
                     </p>
                  </div>
               </div>

               <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#d7b98b]/10 text-[#d9b783]">
                     <Mail size={21} />
                  </div>
                  <div>
                     <p className="text-xs font-semibold text-[#aa987f]">Email Enquiries</p>
                     <p className="mt-1 text-sm font-black text-[#f4e5d0]">
                        Reach Admissions Team
                     </p>
                  </div>
               </div>

               <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#d7b98b]/10 text-[#d9b783]">
                     <MapPin size={21} />
                  </div>
                  <div>
                     <p className="text-xs font-semibold text-[#aa987f]">Visit Us</p>
                     <p className="mt-1 text-sm font-black text-[#f4e5d0]">
                        Jodhpur, Rajasthan
                     </p>
                  </div>
               </div>
            </div>
         </section>

         {/* BACK TO TOP */}
         <div className="bg-[#17130f] px-4 py-6 text-center">
            <a
               href="#top"
               onClick={(event) => {
                  event.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
               }}
               className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#c9aa7c] transition hover:text-[#f5dfb7]"
            >
               Back to Top
               <ArrowUp size={15} />
            </a>
         </div>
      </main>
   );
}
