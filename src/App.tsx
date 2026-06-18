import { useEffect, useState } from "react";
import CountUpRaw from "react-countup";
import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Route, Routes } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  CircleDollarSign,
  Camera,
  ClipboardCheck,
  FileSignature,
  Landmark,
  MapPin,
  Menu,
  Phone,
  Share2,
  ShieldCheck,
  MapPinned,
  Target,
  TrendingUp,
  UserRoundCheck,
  X,
} from "lucide-react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

const projects = [
  {
    name: "Alameda",
    location: "Jr. Bolivar",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Andahuaylas%20panoramic%20view.jpg",
    description:
      "Lotes urbanos con acceso rapido, trazado eficiente y proyeccion para familias que buscan crecer con respaldo.",
  },
  {
    name: "Chumbibamba",
    location: "Chumbibamba",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
    videoSrc:
      "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1658084255473703%2F&show_text=false&width=267&t=0",
    description:
      "Proyecto rodeado de naturaleza, ideal para inversionistas que priorizan amplitud, calma y valorizacion.",
  },
  {
    name: "Yunca",
    location: "Puquio Pampa",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=85",
    videoSrc:
      "https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F956117093923987%2F&show_text=false&width=267&t=0",
    description:
      "Terrenos con vision de desarrollo, ubicacion estrategica y alto potencial para construir patrimonio.",
  },
  {
    name: "Tonlinco",
    location: "CP. de Tonlinco",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Pacucha%20lagoon%20-%20Andahuaylas.jpg",
    description:
      "Una propuesta inmobiliaria pensada para conectar inversion, seguridad juridica y crecimiento sostenible.",
  },
];

const whatsappNumber = "51983301058";
const displayPhone = "983 301 058";
const facebookUrl = "https://www.facebook.com/grupovax/";

type CountUpComponentProps = {
  end: number;
  duration?: number;
  enableScrollSpy?: boolean;
  scrollSpyOnce?: boolean;
};

const CountUp =
  (CountUpRaw as unknown as { default?: React.ComponentType<CountUpComponentProps> }).default ??
  (CountUpRaw as unknown as React.ComponentType<CountUpComponentProps>);

const reveal = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 },
};

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M16.04 3.2A12.73 12.73 0 0 0 5.2 22.6L3.7 28.8l6.34-1.43A12.71 12.71 0 1 0 16.04 3.2Zm0 2.43a10.29 10.29 0 1 1-5.24 19.16l-.37-.22-3.73.84.88-3.6-.24-.38A10.29 10.29 0 0 1 16.04 5.63Zm-4.8 5.62c-.24 0-.62.09-.95.45-.33.36-1.25 1.22-1.25 2.97s1.28 3.45 1.45 3.69c.18.24 2.47 3.95 6.1 5.37 3.02 1.19 3.64.95 4.3.89.66-.06 2.12-.86 2.42-1.7.3-.83.3-1.55.21-1.7-.09-.15-.33-.24-.69-.42-.36-.18-2.12-1.05-2.45-1.17-.33-.12-.57-.18-.81.18-.24.36-.93 1.17-1.14 1.41-.21.24-.42.27-.78.09-.36-.18-1.52-.56-2.9-1.79-1.07-.96-1.8-2.14-2.01-2.5-.21-.36-.02-.55.16-.73.16-.16.36-.42.54-.63.18-.21.24-.36.36-.6.12-.24.06-.45-.03-.63-.09-.18-.81-1.95-1.11-2.67-.29-.7-.59-.6-.81-.61h-.69Z" />
    </svg>
  );
}

function TypewriterTitle() {
  const text = "La mejor inversion en terrenos en Andahuaylas";
  const highlight = "en Andahuaylas";
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const atEnd = count === text.length;
    const atStart = count === 0;
    const delay = atEnd && !deleting ? 1400 : atStart && deleting ? 500 : deleting ? 38 : 62;

    const timer = window.setTimeout(() => {
      if (atEnd && !deleting) {
        setDeleting(true);
        return;
      }

      if (atStart && deleting) {
        setDeleting(false);
        return;
      }

      setCount((value) => value + (deleting ? -1 : 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [count, deleting]);

  const visible = text.slice(0, count);
  const highlightIndex = visible.indexOf(highlight);

  if (highlightIndex === -1) {
    return (
      <>
        {visible}
        <span className="type-cursor" />
      </>
    );
  }

  return (
    <>
      {visible.slice(0, highlightIndex)}
      <span className="text-vax-gold">{visible.slice(highlightIndex)}</span>
      <span className="type-cursor" />
    </>
  );
}

function SectionReveal({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.16 });

  return (
    <motion.section
      id={id}
      ref={ref}
      className={className}
      variants={reveal}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}

function Logo() {
  return (
    <a href="#inicio" className="group flex items-center">
      <img
        src="/logo-vax-transparent.png"
        alt="Grupo VAX - Corporacion Inmobiliaria"
        className="h-14 w-auto object-contain transition group-hover:scale-[1.02]"
      />
    </a>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const links = ["Inicio", "Nosotros", "Proyectos", "Ventajas", "Proceso", "Contacto"];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <motion.nav
        className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-[#002D5B]/78 px-4 py-3 shadow-sm backdrop-blur-xl transition-all duration-500"
        animate={{ maxWidth: scrolled ? 1080 : 1280, paddingTop: scrolled ? 8 : 12, paddingBottom: scrolled ? 8 : 12 }}
      >
        <Logo />
        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium text-white/78 transition hover:text-vax-gold"
            >
              {link}
            </a>
          ))}
        </div>
        <a className="hidden rounded-full bg-vax-gold px-6 py-3 text-sm font-bold text-vax-blue transition hover:bg-[#ffc43d] lg:inline-flex">
          Cotizar
        </a>
        <button
          className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </motion.nav>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-3 max-w-lg rounded-3xl border border-white/10 bg-vax-blue/95 p-5 shadow-lg backdrop-blur-xl lg:hidden"
        >
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-4 py-3 text-white/85 hover:bg-white/10 hover:text-vax-gold"
            >
              {link}
            </a>
          ))}
        </motion.div>
      )}
    </header>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 170]);

  return (
    <section id="inicio" className="relative min-h-screen overflow-hidden bg-vax-blue text-white">
      <motion.img
        style={{ y }}
        src="https://upload.wikimedia.org/wikipedia/commons/0/06/%C2%A8vista_panor%C3%A1mica_de_Andahuaylas_%C2%A8.jpg"
        alt="Paisaje panoramico de Andahuaylas"
        className="absolute inset-0 h-[115%] w-full object-cover opacity-76"
      />
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(0,45,91,.96),rgba(0,45,91,.76)_48%,rgba(0,0,0,.28))]" />
      <div className="particles" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 pb-16 pt-36">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl"
        >
          <h1 className="min-h-[7.2rem] max-w-5xl text-[2.1rem] font-black leading-[1.02] text-white md:min-h-[10.4rem] md:text-[3.15rem] lg:min-h-[8.8rem] lg:text-[4.2rem]">
            <TypewriterTitle />
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/78 md:text-xl">
            En Grupo VAX desarrollamos oportunidades inmobiliarias con respaldo legal, ubicaciones estrategicas y alto potencial de crecimiento para familias e inversionistas.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#proyectos" className="shine-btn inline-flex items-center justify-center gap-2 rounded-full bg-vax-gold px-7 py-4 font-bold text-vax-blue">
              Ver proyectos <ArrowRight className="h-5 w-5" />
            </a>
            <a href={`https://wa.me/${whatsappNumber}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 font-bold text-white backdrop-blur-xl transition hover:bg-white/18">
              <WhatsAppIcon className="h-5 w-5 text-vax-gold" /> {displayPhone}
            </a>
          </div>
        </motion.div>
        <div className="mt-14 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            ["300", "Clientes satisfechos", "+"],
            ["4", "Proyectos activos", ""],
            ["100", "Seguridad juridica", "%"],
          ].map(([value, label, suffix]) => (
            <div key={label} className="rounded-2xl border border-white/12 bg-white/8 p-5 backdrop-blur-md">
              <div className="text-[1.75rem] font-black text-vax-gold">
                {suffix === "+" && "+"}
                <CountUp end={Number(value)} duration={2.6} enableScrollSpy scrollSpyOnce />
                {suffix === "%" && "%"}
              </div>
              <p className="mt-2 text-sm text-white/70">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <SectionReveal id="nosotros" className="relative overflow-hidden bg-white py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1fr_.92fr]">
        <div className="tilt-card flex min-h-[560px] items-center justify-center overflow-hidden rounded-3xl bg-vax-blue p-5 shadow-sm">
          <iframe
            title="Video Grupo VAX"
            src="https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2253134865494060%2F&show_text=false&width=267&t=0"
            className="h-[520px] w-[292px] max-w-full rounded-2xl border-0 shadow-md"
            scrolling="no"
            allowFullScreen
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          />
        </div>
        <div>
          <span className="text-sm font-bold uppercase tracking-[0.32em] text-vax-gold">Nosotros</span>
          <h2 className="mt-4 text-[1.75rem] font-black leading-tight text-vax-blue md:text-[2.625rem]">
            Mas que terrenos, construimos oportunidades
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Integramos criterio urbano, gestion legal y acompanamiento comercial para que cada lote sea una decision con claridad, respaldo y potencial real de valorizacion.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {["Confianza", "Seguridad", "Plusvalia", "Acompanamiento"].map((item) => (
              <motion.div
                key={item}
                whileHover={{ y: -8, rotateX: 4 }}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <BadgeCheck className="mb-4 h-7 w-7 text-vax-gold" />
                <p className="font-bold text-vax-blue">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}

function Projects() {
  return (
    <SectionReveal id="proyectos" className="relative overflow-hidden bg-[#f4f7fb] py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.32em] text-vax-gold">Proyectos</span>
            <h2 className="mt-4 text-[1.75rem] font-black text-vax-blue md:text-[2.625rem]">
              Portafolio con vision de plusvalia
            </h2>
          </div>
          <p className="max-w-md text-slate-600">
            Cards inmersivas con ubicaciones activas para descubrir oportunidades inmobiliarias de forma visual.
          </p>
        </div>
        <Swiper
          modules={[Autoplay, EffectCoverflow, Pagination]}
          effect="coverflow"
          grabCursor
          centeredSlides
          loop
          autoplay={{ delay: 3200 }}
          pagination={{ clickable: true }}
          coverflowEffect={{ rotate: 0, stretch: 0, depth: 120, modifier: 2.2, slideShadows: false }}
          breakpoints={{ 0: { slidesPerView: 1 }, 780: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } }}
          className="project-swiper !pb-14"
        >
          {projects.map((project) => (
            <SwiperSlide key={project.name}>
              <motion.article whileHover={{ y: -6 }} className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className={`relative overflow-hidden bg-vax-blue ${project.videoSrc ? "h-[27rem]" : "h-72"}`}>
                  {project.videoSrc ? (
                    <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_center,rgba(244,176,0,.18),transparent_55%)] p-4">
                      <iframe
                        title={`Video ${project.name}`}
                        src={project.videoSrc}
                        className="h-full w-[240px] max-w-full rounded-2xl border-0 shadow-md"
                        scrolling="no"
                        allowFullScreen
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      />
                    </div>
                  ) : (
                    <img src={project.image} alt={project.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  )}
                  <span className="absolute left-5 top-5 rounded-full bg-vax-gold px-4 py-2 text-xs font-black uppercase tracking-widest text-vax-blue">
                    Disponible
                  </span>
                  {project.videoSrc && (
                    <span className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-xl">
                      Reel del proyecto
                    </span>
                  )}
                </div>
                <div className="p-7">
                  <h3 className="text-3xl font-black text-vax-blue">{project.name}</h3>
                  <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-500">
                    <MapPin className="h-4 w-4 text-vax-gold" /> {project.location}
                  </p>
                  <p className="mt-5 leading-7 text-slate-600">{project.description}</p>
                  <button className="mt-7 inline-flex items-center gap-2 rounded-full border border-vax-blue/10 px-5 py-3 font-bold text-vax-blue transition hover:border-vax-gold hover:bg-vax-gold">
                    Ver detalles <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </motion.article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </SectionReveal>
  );
}

function Advantages() {
  const items = [
    ["Seguridad juridica", ShieldCheck],
    ["Alta plusvalia", TrendingUp],
    ["Ubicaciones estrategicas", Target],
    ["Financiamiento flexible", CircleDollarSign],
    ["Atencion personalizada", UserRoundCheck],
    ["Proyectos con vision de crecimiento", Landmark],
  ] as const;

  return (
    <SectionReveal id="ventajas" className="relative overflow-hidden bg-vax-blue py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(244,176,0,.18),transparent_30%),radial-gradient(circle_at_80%_70%,rgba(255,255,255,.10),transparent_28%)]" />
      <div className="relative mx-auto max-w-7xl px-5">
        <span className="text-sm font-bold uppercase tracking-[0.32em] text-vax-gold">Ventajas</span>
        <h2 className="mt-4 max-w-4xl text-[1.75rem] font-black md:text-[2.625rem]">
          Respaldo premium para invertir con claridad
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map(([title, Icon], index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              className="glow-card rounded-2xl border border-white/10 bg-white/7 p-7 backdrop-blur-md"
            >
              <Icon className="h-9 w-9 text-vax-gold" />
              <h3 className="mt-6 text-xl font-black">{title}</h3>
              <p className="mt-3 leading-7 text-white/64">
                Procesos claros, documentacion organizada y acompanamiento experto en cada etapa.
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}

function Process() {
  const steps = [
    {
      title: "Asesoria personalizada",
      text: "Te orientamos segun tu presupuesto, objetivo y proyecto de interes.",
      icon: UserRoundCheck,
    },
    {
      title: "Visita al proyecto",
      text: "Conoce la ubicacion, accesos y potencial real del terreno.",
      icon: MapPinned,
    },
    {
      title: "Separacion del lote",
      text: "Reservamos tu lote con informacion clara y acompanamiento.",
      icon: ClipboardCheck,
    },
    {
      title: "Firma y entrega",
      text: "Formalizamos la compra y cerramos el proceso con respaldo.",
      icon: FileSignature,
    },
  ];

  return (
    <SectionReveal id="proceso" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.32em] text-vax-gold">Proceso</span>
          <h2 className="mt-4 text-[1.75rem] font-black text-vax-blue md:text-[2.625rem]">
            Compra guiada de inicio a entrega
          </h2>
        </div>
        <div className="relative mt-16 grid gap-8 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-vax-gold to-transparent lg:block" />
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              className="relative rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:border-vax-gold/50"
            >
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-2xl border border-vax-gold/25 bg-vax-gold/10 text-vax-gold">
                <Icon className="h-9 w-9" />
              </div>
              <p className="mt-6 text-sm font-bold uppercase tracking-widest text-slate-400">Paso {index + 1}</p>
              <h3 className="mt-2 text-xl font-black text-vax-blue">{step.title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-slate-500">{step.text}</p>
            </motion.div>
          )})}
        </div>
      </div>
    </SectionReveal>
  );
}

function Contact() {
  const [whatsappOpen, setWhatsappOpen] = useState(true);

  return (
    <SectionReveal id="contacto" className="bg-[#f4f7fb] py-24">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <span className="text-sm font-bold uppercase tracking-[0.32em] text-vax-gold">Contacto</span>
          <h2 className="mt-4 text-[1.75rem] font-black text-vax-blue md:text-[2.625rem]">
            Hablemos de tu proxima inversion
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Completa tus datos y un asesor de Grupo VAX te contactara para orientarte sobre el proyecto ideal.
          </p>
          <div className="mt-7 inline-flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-vax-gold text-vax-blue">
              <Phone className="h-6 w-6" />
            </span>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400">Contactanos</p>
              <a href={`tel:+51${displayPhone.replaceAll(" ", "")}`} className="text-2xl font-black text-vax-blue">
                {displayPhone}
              </a>
            </div>
          </div>
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <iframe
              title="Mapa Grupo VAX"
              src="https://www.google.com/maps?q=Ayacucho%20Peru&output=embed"
              className="h-80 w-full"
              loading="lazy"
            />
          </div>
        </div>
        <form className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-9">
          {["Nombre", "Celular", "Proyecto de interes"].map((label) => (
            <label key={label} className="mb-5 block">
              <span className="mb-2 block text-sm font-bold text-vax-blue">{label}</span>
              <input className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-vax-gold focus:ring-4 focus:ring-vax-gold/20" />
            </label>
          ))}
          <label className="block">
            <span className="mb-2 block text-sm font-bold text-vax-blue">Mensaje</span>
            <textarea className="h-36 w-full resize-none rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-vax-gold focus:ring-4 focus:ring-vax-gold/20" />
          </label>
          <button className="shine-btn mt-6 w-full rounded-full bg-vax-gold px-7 py-4 font-black text-vax-blue">
            Enviar solicitud
          </button>
        </form>
      </div>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {whatsappOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="w-[290px] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-black text-vax-blue">Hola, somos Grupo VAX</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Escribenos y te ayudamos a elegir el proyecto ideal en Andahuaylas.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setWhatsappOpen(false)}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
                aria-label="Cerrar mensaje de WhatsApp"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <a
              href={`https://wa.me/${whatsappNumber}?text=Hola%20Grupo%20VAX%2C%20quiero%20informacion%20sobre%20sus%20proyectos.`}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-black text-white transition hover:bg-[#20bd5a]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Iniciar chat
            </a>
          </motion.div>
        )}
        <button
          type="button"
          onClick={() => setWhatsappOpen((value) => !value)}
          className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
          aria-label="Abrir WhatsApp"
        >
          <WhatsAppIcon className="h-8 w-8" />
        </button>
      </div>
    </SectionReveal>
  );
}

function Footer() {
  return (
    <footer className="bg-vax-blue px-5 py-12 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
        <Logo />
        <div className="flex flex-wrap gap-5 text-sm text-white/70">
          {["Inicio", "Nosotros", "Proyectos", "Ventajas", "Proceso", "Contacto"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-vax-gold">
              {item}
            </a>
          ))}
        </div>
        <div className="flex gap-3">
          <a
            href={facebookUrl}
            target="_blank"
            rel="noreferrer"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 transition hover:border-vax-gold hover:bg-white/15"
            aria-label="Facebook Grupo VAX"
          >
            <Share2 className="h-5 w-5 text-vax-gold" />
          </a>
          <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10">
            <Camera className="h-5 w-5 text-vax-gold" />
          </span>
          <a
            href={`tel:+51${displayPhone.replaceAll(" ", "")}`}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 transition hover:border-vax-gold hover:bg-white/15"
            aria-label="Llamar a Grupo VAX"
          >
            <Phone className="h-5 w-5 text-vax-gold" />
          </a>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-sm text-white/50">
        Copyright 2026 Grupo VAX - Corporacion Inmobiliaria. Contactanos: {displayPhone}.
      </p>
    </footer>
  );
}

function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Advantages />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}
