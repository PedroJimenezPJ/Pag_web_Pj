import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FadingVideo } from './components/FadingVideo';
import { BlurText } from './components/BlurText';
import {
  ArrowUpRight,
  PlayIcon,
  ClockIcon,
  GlobeIcon,
  ImageIcon,
  MovieIcon,
  LightbulbIcon,
} from './components/Icons';

const sharedMotionProps = {
  initial: { filter: 'blur(10px)', opacity: 0, y: 20 },
  animate: { filter: 'blur(0px)', opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
};

export default function App() {
  const navItems = [
    { name: 'Sobre mí', href: '#sobre-mi' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Proceso', href: '#proceso' },
  ];

  const brandLogos = ['Veni,', 'Vidi,', 'Vici.'];

  const [formStatus, setFormStatus] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFormStatus("Enviando mensaje...");

    const formData = new FormData(event.currentTarget);
    formData.append("access_key", "928fdf04-a53d-472b-97c5-65b01a58f380");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setFormStatus("¡Mensaje enviado con éxito! Me pondré en contacto contigo muy pronto.");
        (event.target as HTMLFormElement).reset();
      } else {
        setFormStatus("Ocurrió un error al enviar. Por favor intenta de nuevo.");
      }
    } catch (error) {
      setFormStatus("Ocurrió un error de red. Revisa tu conexión e intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToContact = () => {
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="bg-black text-white selection:bg-white selection:text-black scroll-smooth relative">
      {/* HEADER GLOBAL FIX: Posicionado fuera de las secciones con z-50 para permitir clics en toda la página */}
      <header className="fixed top-4 left-0 right-0 z-50 flex items-center justify-between px-8 lg:px-16 pointer-events-auto">
        {/* Brand Circle */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="liquid-glass h-12 w-12 rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
          title="Volver arriba"
        >
          <span className="font-heading italic text-xl font-bold tracking-tighter text-white">PJ</span>
        </div>

        {/* Navigation Pill */}
        <nav className="hidden md:flex liquid-glass rounded-full px-1.5 py-1.5 items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="px-3.5 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors"
            >
              {item.name}
            </a>
          ))}
          <button 
            onClick={scrollToContact}
            className="bg-white text-black font-body font-medium text-sm px-4 py-2 rounded-full flex items-center gap-1.5 hover:bg-white/90 transition-colors ml-1 cursor-pointer"
          >
            Hablemos
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </nav>

        {/* Spacer */}
        <div className="h-12 w-12" />
      </header>

      {/* SECTION 1: HERO */}
      <section className="relative h-screen overflow-hidden bg-black">
        <FadingVideo
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260619_191346_9d19d66e-86a4-47f7-8dc6-712c1788c3b2.mp4"
          className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0"
          style={{ width: '120%', height: '120%' }}
        />

        <div className="relative z-10 flex flex-col h-full">
          <div className="flex-1 flex flex-col items-center justify-center pt-24 px-4 text-center">
            <motion.div
              {...sharedMotionProps}
              transition={{ ...sharedMotionProps.transition, delay: 0.4 }}
              className="liquid-glass rounded-full px-3 py-1.5 text-xs md:text-sm font-body text-white/90 flex items-center gap-2"
            >
              <span className="bg-white text-black px-2 py-0.5 rounded-full font-medium text-xs">
                Nuevo
              </span>
              <span>Disponible para nuevos proyectos</span>
            </motion.div>

            <div className="mt-6 max-w-3xl">
              <BlurText
                text="Desarrollo Web Frontend de Alto Impacto Visual"
                className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.8] tracking-[-4px]"
              />
            </div>

            <motion.p
              {...sharedMotionProps}
              transition={{ ...sharedMotionProps.transition, delay: 0.8 }}
              className="mt-4 text-sm md:text-base text-white/90 max-w-2xl font-body font-light leading-tight"
            >
              Soy desarrollador Frontend especializado en crear sitios web modernos, 
              rápidos y con animaciones fluidas que ayudan a negocios a destacar.
            </motion.p>

            <motion.div
              {...sharedMotionProps}
              transition={{ ...sharedMotionProps.transition, delay: 1.1 }}
              className="mt-6 flex items-center gap-6"
            >
              <button 
                onClick={scrollToContact}
                className="liquid-glass-strong rounded-full px-5 py-2.5 flex items-center gap-2 text-white font-body text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer"
              >
                Hablemos
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button className="flex items-center gap-2 text-white/90 font-body text-sm font-medium hover:text-white transition-colors cursor-pointer">
                <PlayIcon className="w-4 h-4" />
                Ver Showreel
              </button>
            </motion.div>

            <motion.div
              {...sharedMotionProps}
              transition={{ ...sharedMotionProps.transition, delay: 1.3 }}
              className="mt-8 flex gap-4 flex-wrap justify-center"
            >
              <div className="liquid-glass p-5 w-[220px] rounded-[1.25rem] text-left flex flex-col justify-between">
                <ClockIcon className="w-6 h-6 text-white/80" />
                <div>
                  <div className="text-3xl font-heading italic tracking-[-1px] leading-none mt-4 text-white">
                    100% Medida
                  </div>
                  <div className="text-xs text-white/70 font-body mt-2 leading-snug">
                    Diseños únicos sin plantillas
                  </div>
                </div>
              </div>

              <div className="liquid-glass p-5 w-[220px] rounded-[1.25rem] text-left flex flex-col justify-between">
                <GlobeIcon className="w-6 h-6 text-white/80" />
                <div>
                  <div className="text-3xl font-heading italic tracking-[-1px] leading-none mt-4 text-white">
                    React / Next.js
                  </div>
                  <div className="text-xs text-white/70 font-body mt-2 leading-snug">
                    Tecnología moderna y rápida
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            {...sharedMotionProps}
            transition={{ ...sharedMotionProps.transition, delay: 1.4 }}
            className="flex flex-col items-center gap-4 pb-8 mt-auto"
          >
            <div className="liquid-glass rounded-full px-4 py-1.5 text-xs text-white/80 font-body">
              Diseño e ingeniería en los que confían marcas y startups
            </div>
            <div className="flex items-center gap-12 md:gap-16">
              {brandLogos.map((logo) => (
                <span key={logo} className="font-heading italic text-2xl md:text-3xl tracking-tight text-white/80">
                  {logo}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: SOBRE MÍ */}
      <section id="sobre-mi" className="relative min-h-screen bg-black pt-32 pb-24 px-8 md:px-16 lg:px-20 flex flex-col justify-center z-10 border-t border-white/5">
        <div className="max-w-6xl mx-auto w-full">
          <span className="text-sm font-body text-white/80 block mb-4">
            // Sobre mí
          </span>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
            <div className="lg:col-span-7">
              <h2 className="font-heading italic text-5xl md:text-6xl lg:text-7xl leading-[0.95] text-white tracking-[-2px]">
                Creando experiencias digitales que combinan estética y rendimiento.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-4 text-white/80 font-body font-light text-base leading-relaxed">
              <p>
                Soy un desarrollador Frontend apasionado por convertir diseños complejos en código limpio, fluido e interactivo.
              </p>
              <p>
                No solo construyo sitios web; creo herramientas de conversión para marcas y proyectos que buscan destacar en un mercado saturado de plantillas genéricas.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="liquid-glass rounded-[1.25rem] p-8">
              <div className="text-xs uppercase tracking-widest text-white/50 mb-3 font-body">01 / Precisión</div>
              <h3 className="font-heading italic text-2xl text-white mb-2">Atención al detalle</h3>
              <p className="text-sm text-white/70 font-body font-light leading-relaxed">
                Cada píxel, espacio y animación está cuidadosamente ajustado para ofrecer una navegación pulida y profesional.
              </p>
            </div>

            <div className="liquid-glass rounded-[1.25rem] p-8">
              <div className="text-xs uppercase tracking-widest text-white/50 mb-3 font-body">02 / Velocidad</div>
              <h3 className="font-heading italic text-2xl text-white mb-2">Código optimizado</h3>
              <p className="text-sm text-white/70 font-body font-light leading-relaxed">
                Desarrollo utilizando React y Next.js para asegurar tiempos de carga ultra rápidos y excelente SEO.
              </p>
            </div>

            <div className="liquid-glass rounded-[1.25rem] p-8">
              <div className="text-xs uppercase tracking-widest text-white/50 mb-3 font-body">03 / Trato Directo</div>
              <h3 className="font-heading italic text-2xl text-white mb-2">Sin intermediarios</h3>
              <p className="text-sm text-white/70 font-body font-light leading-relaxed">
                Trabajas directamente conmigo desde la idea inicial hasta el lanzamiento final de tu proyecto web.
              </p>
            </div>
          </div>

          <div className="mt-12 liquid-glass rounded-full px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs uppercase font-body tracking-wider text-white/60">Tecnologías principales:</span>
            <div className="flex flex-wrap gap-2">
              {['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Figma', 'Vercel'].map((tech) => (
                <span key={tech} className="bg-white/10 text-white font-body text-xs px-3 py-1 rounded-full border border-white/10">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SERVICIOS */}
      <section id="servicios" className="relative min-h-screen overflow-hidden bg-black border-t border-white/5">
        <FadingVideo
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_093722_ccfc7ebf-182f-419f-8a62-2dc02db7dd9d.mp4"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        <div className="relative z-10 px-8 md:px-16 lg:px-20 pt-32 pb-16 flex flex-col min-h-screen">
          <div className="mb-auto">
            <span className="text-sm font-body text-white/80 block mb-6">
              // Capacidades
            </span>
            <h2 className="font-heading italic text-6xl md:text-7xl lg:text-[6rem] leading-[0.9] tracking-[-3px] text-white whitespace-pre-line">
              {"Artesanía digital,\nde principio a fin"}
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="liquid-glass rounded-[1.25rem] p-6 min-h-[360px] flex flex-col justify-between">
              <div className="flex items-start justify-between gap-2">
                <div className="liquid-glass h-11 w-11 rounded-[0.75rem] flex items-center justify-center shrink-0">
                  <ImageIcon className="w-5 h-5 text-white/90" />
                </div>
                <div className="flex flex-wrap gap-1.5 justify-end max-w-[70%]">
                  {["Figma", "Diseño UI/UX", "Identidad", "Animación"].map((tag) => (
                    <span key={tag} className="liquid-glass rounded-full px-3 py-1 text-[11px] text-white/90 font-body whitespace-nowrap">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-heading italic text-3xl md:text-4xl tracking-[-1px] leading-none text-white mb-3">
                  Diseño UI / UX
                </h3>
                <p className="text-sm text-white/90 font-body font-light leading-snug max-w-[32ch]">
                  Diseño interfaces limpias, atractivas y funcionales adaptadas a la identidad de tu marca para transmitir valor desde el primer segundo.
                </p>
              </div>
            </div>

            <div className="liquid-glass rounded-[1.25rem] p-6 min-h-[360px] flex flex-col justify-between">
              <div className="flex items-start justify-between gap-2">
                <div className="liquid-glass h-11 w-11 rounded-[0.75rem] flex items-center justify-center shrink-0">
                  <MovieIcon className="w-5 h-5 text-white/90" />
                </div>
                <div className="flex flex-wrap gap-1.5 justify-end max-w-[70%]">
                  {["React", "Next.js", "Tailwind CSS", "TypeScript"].map((tag) => (
                    <span key={tag} className="liquid-glass rounded-full px-3 py-1 text-[11px] text-white/90 font-body whitespace-nowrap">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-heading italic text-3xl md:text-4xl tracking-[-1px] leading-none text-white mb-3">
                  Desarrollo Frontend
                </h3>
                <p className="text-sm text-white/90 font-body font-light leading-snug max-w-[32ch]">
                  Código limpio, rápido y optimizado para todo tipo de dispositivos. Animaciones fluidas que crean una experiencia memorable.
                </p>
              </div>
            </div>

            <div className="liquid-glass rounded-[1.25rem] p-6 min-h-[360px] flex flex-col justify-between">
              <div className="flex items-start justify-between gap-2">
                <div className="liquid-glass h-11 w-11 rounded-[0.75rem] flex items-center justify-center shrink-0">
                  <LightbulbIcon className="w-5 h-5 text-white/90" />
                </div>
                <div className="flex flex-wrap gap-1.5 justify-end max-w-[70%]">
                  {["SEO", "Rendimiento", "Conversión", "Estrategia"].map((tag) => (
                    <span key={tag} className="liquid-glass rounded-full px-3 py-1 text-[11px] text-white/90 font-body whitespace-nowrap">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-heading italic text-3xl md:text-4xl tracking-[-1px] leading-none text-white mb-3">
                  Optimización y SEO
                </h3>
                <p className="text-sm text-white/90 font-body font-light leading-snug max-w-[32ch]">
                  Webs pensadas para vender. Estructura optimizada para motores de búsqueda y enfocada en convertir visitantes en clientes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: PROCESO */}
      <section id="proceso" className="relative min-h-screen bg-black pt-32 pb-24 px-8 md:px-16 lg:px-20 flex flex-col justify-center z-10 border-t border-white/5">
        <div className="max-w-6xl mx-auto w-full">
          <span className="text-sm font-body text-white/80 block mb-3">
            // Proceso de trabajo
          </span>
          <h2 className="font-heading italic text-5xl md:text-6xl text-white mb-16">
            Paso a paso, sin sorpresas
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="liquid-glass rounded-[1.25rem] p-6 flex flex-col justify-between min-h-[280px]">
              <div>
                <span className="font-heading italic text-4xl text-white/30 block mb-4">01</span>
                <h3 className="font-heading italic text-2xl text-white mb-2">Descubrimiento</h3>
                <p className="text-xs text-white/70 font-body font-light leading-relaxed">
                  Analizamos tus objetivos, tu audiencia y la competencia para definir la estrategia ideal de tu web.
                </p>
              </div>
              <span className="text-[10px] uppercase font-body text-white/40 tracking-wider">Fase 1 • Planificación</span>
            </div>

            <div className="liquid-glass rounded-[1.25rem] p-6 flex flex-col justify-between min-h-[280px]">
              <div>
                <span className="font-heading italic text-4xl text-white/30 block mb-4">02</span>
                <h3 className="font-heading italic text-2xl text-white mb-2">Diseño UI/UX</h3>
                <p className="text-xs text-white/70 font-body font-light leading-relaxed">
                  Creo prototipos interactivos en Figma para que visualices la estructura y la estética antes de programar.
                </p>
              </div>
              <span className="text-[10px] uppercase font-body text-white/40 tracking-wider">Fase 2 • Dirección de Arte</span>
            </div>

            <div className="liquid-glass rounded-[1.25rem] p-6 flex flex-col justify-between min-h-[280px]">
              <div>
                <span className="font-heading italic text-4xl text-white/30 block mb-4">03</span>
                <h3 className="font-heading italic text-2xl text-white mb-2">Desarrollo</h3>
                <p className="text-xs text-white/70 font-body font-light leading-relaxed">
                  Traduzco el diseño a código React/Next.js moderno, añadiendo animaciones fluidas y optimización.
                </p>
              </div>
              <span className="text-[10px] uppercase font-body text-white/40 tracking-wider">Fase 3 • Construcción</span>
            </div>

            <div className="liquid-glass rounded-[1.25rem] p-6 flex flex-col justify-between min-h-[280px]">
              <div>
                <span className="font-heading italic text-4xl text-white/30 block mb-4">04</span>
                <h3 className="font-heading italic text-2xl text-white mb-2">Lanzamiento</h3>
                <p className="text-xs text-white/70 font-body font-light leading-relaxed">
                  Pruebas finales, optimización SEO y despliegue público del sitio web en servidores de alta velocidad.
                </p>
              </div>
              <span className="text-[10px] uppercase font-body text-white/40 tracking-wider">Fase 4 • Puesta en marcha</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CONTACT FORM */}
      <section id="contacto" className="relative min-h-screen bg-black pt-32 pb-24 px-8 md:px-16 lg:px-20 flex flex-col justify-center items-center z-10 border-t border-white/5">
        <div className="w-full max-w-3xl">
          <span className="text-sm font-body text-white/80 block mb-3 text-center">
            // Contacto
          </span>
          <h2 className="font-heading italic text-5xl md:text-6xl text-center text-white mb-4">
            Iniciar un proyecto
          </h2>
          <p className="text-center text-white/70 font-body text-sm md:text-base max-w-lg mx-auto mb-10">
            ¿Tienes una idea en mente o necesitas elevar la presencia digital de tu negocio? Escríbeme y hablemos.
          </p>

          <div className="liquid-glass rounded-[1.5rem] p-8 md:p-12 shadow-2xl backdrop-blur-xl border border-white/10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-body uppercase tracking-wider text-white/80 mb-2">
                    Tu Nombre
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Ej. María García"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white/50 transition-colors font-body text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-body uppercase tracking-wider text-white/80 mb-2">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="tu@email.com"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white/50 transition-colors font-body text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-body uppercase tracking-wider text-white/80 mb-2">
                  ¿En qué puedo ayudarte?
                </label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="Cuéntame sobre tu proyecto, objetivos y plazos estimados..."
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-white/50 transition-colors font-body text-sm resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-white text-black font-body font-medium py-3.5 px-6 rounded-full hover:bg-white/90 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <span>{isSubmitting ? "Enviando..." : "Enviar Mensaje"}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>

            {formStatus && (
              <p className="mt-4 text-center text-sm font-body text-white/90 bg-white/10 py-2 px-4 rounded-xl border border-white/10">
                {formStatus}
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}