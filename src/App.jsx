import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Leaf,
  ShieldCheck,
  Flag,
  Scissors,
  Bath,
  Sparkles,
  PawPrint,
  Heart,
  Calendar,
  ChevronRight,
  Star,
  ShoppingBag,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  TIFF AND CO – Single-file React component                          */
/*  Stack: React + TailwindCSS + framer-motion + lucide-react          */
/*  Palette: Tiffany #0ABAB5 / Off-white #FAF9F6 / Anthracite #1F2937  */
/* ------------------------------------------------------------------ */

const TIFFANY = "#0ABAB5";
const OFFWHITE = "#FAF9F6";
const ANTHRACITE = "#1F2937";

const HUNIMALIS_URL = "https://www.hunimalis.com";

/* ---------- Reusable scroll-fade wrapper -------------------------- */
const FadeUp = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ---------- Inject Google Fonts once on mount --------------------- */
const useGoogleFonts = () => {
  useEffect(() => {
    const id = "tiff-google-fonts";
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap";
    document.head.appendChild(link);
  }, []);
};

/* ---------- Data: navigation, values, pricing --------------------- */
const NAV_LINKS = [
  { label: "Accueil", href: "#hero" },
  { label: "Valeurs", href: "#valeurs" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "Boutique", href: "#boutique" },
  { label: "Contact", href: "#contact" },
];

const VALUES = [
  {
    icon: Flag,
    title: "100% Français",
    desc:
      "Des produits sélectionnés et fabriqués en France, pour soutenir un savoir-faire local et garantir une traçabilité irréprochable.",
  },
  {
    icon: Leaf,
    title: "Naturel & Éco-Chic",
    desc:
      "Des soins formulés à partir d'ingrédients naturels, respectueux de la peau de votre compagnon et de la planète.",
  },
  {
    icon: ShieldCheck,
    title: "Sans Allergènes",
    desc:
      "Des formules douces, sans parfums irritants ni substances controversées, pensées pour les peaux les plus sensibles.",
  },
];

const PRICING = {
  gardiennage: {
    label: "Gardiennage & NAC",
    icon: Heart,
    intro: "Une seconde maison, douce et attentive, pour vos compagnons.",
    items: [
      { name: "Journée complète", desc: "Accueil, jeux et câlins toute la journée", price: "30 €" },
      { name: "Demi-journée", desc: "Une parenthèse de bien-être de quelques heures", price: "16 €" },
      { name: "NAC (Nouveaux Animaux de Compagnie)", desc: "Lapins, rongeurs, oiseaux — soins adaptés", price: "20 €" },
    ],
  },
  soins: {
    label: "Soins & Options",
    icon: Sparkles,
    intro: "Des soins ciblés pour sublimer le poil et apaiser la peau.",
    items: [
      { name: "Coupe des griffes", desc: "Geste précis et sans stress", price: "8 €" },
      { name: "Démêlage", desc: "Travail minutieux pour préserver le pelage", price: "30 €" },
      { name: "Shampoing antiparasitaire", desc: "Action ciblée puces & tiques", price: "10 €" },
      { name: "Soin nourrissant", desc: "Masque revitalisant pour un poil soyeux", price: "10 €" },
    ],
  },
  toilettage: {
    label: "Toilettage par Races",
    icon: Scissors,
    intro: "Tarifs indicatifs selon la race et le type de prestation.",
    items: [
      { name: "Akita / Barzoï", desc: "Bain complet", price: "60 €" },
      { name: "Akita / Barzoï", desc: "Débourrage en profondeur", price: "90 €" },
      { name: "Barbet / Berger de Brie", desc: "Bain + Coupe", price: "95 €" },
      { name: "Basset / Beagle", desc: "Bain complet", price: "50 €" },
      { name: "Berger Australien / Allemand", desc: "Bain complet", price: "60 €" },
    ],
  },
};

const TAB_KEYS = Object.keys(PRICING);

/* ---------- Navbar ------------------------------------------------ */
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#FAF9F6]/85 backdrop-blur-md shadow-[0_2px_24px_rgba(31,41,55,0.06)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2 group">
          <span
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ backgroundColor: TIFFANY }}
          >
            <PawPrint className="w-5 h-5 text-white" strokeWidth={2.2} />
          </span>
          <span
            className="text-2xl tracking-wide"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: ANTHRACITE }}
          >
            Tiff <span style={{ color: TIFFANY }}>&amp;</span> Co
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative text-sm tracking-wide text-[#1F2937]/80 hover:text-[#0ABAB5] transition-colors duration-300
                           after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[#0ABAB5]
                           after:transition-all after:duration-300 hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={HUNIMALIS_URL}
          target="_blank"
          rel="noreferrer"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white
                     transition-all duration-300 hover:shadow-[0_8px_30px_rgba(10,186,181,0.45)] hover:-translate-y-0.5"
          style={{ backgroundColor: TIFFANY }}
        >
          <Calendar className="w-4 h-4" />
          Réserver sur Hunimalis
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 rounded-md text-[#1F2937]"
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="md:hidden overflow-hidden bg-[#FAF9F6] border-t border-[#1F2937]/10"
          >
            <ul className="px-6 py-5 flex flex-col gap-4">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    onClick={() => setOpen(false)}
                    href={l.href}
                    className="block py-1 text-[#1F2937]/85"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <a
                onClick={() => setOpen(false)}
                href={HUNIMALIS_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-white text-sm"
                style={{ backgroundColor: TIFFANY }}
              >
                <Calendar className="w-4 h-4" /> Réserver sur Hunimalis
              </a>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

/* ---------- Hero -------------------------------------------------- */
const Hero = () => (
  <section
    id="hero"
    className="relative pt-32 pb-24 md:pt-44 md:pb-32 overflow-hidden"
    style={{ backgroundColor: OFFWHITE }}
  >
    {/* Decorative blobs */}
    <div
      className="absolute -top-32 -right-24 w-[520px] h-[520px] rounded-full blur-3xl opacity-30"
      style={{ backgroundColor: TIFFANY }}
    />
    <div className="absolute bottom-0 -left-32 w-[420px] h-[420px] rounded-full blur-3xl opacity-20 bg-[#0ABAB5]" />

    <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-14 items-center">
      <FadeUp>
        <span
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs tracking-[0.18em] uppercase border"
          style={{ borderColor: TIFFANY, color: TIFFANY, backgroundColor: "rgba(10,186,181,0.06)" }}
        >
          <Sparkles className="w-3.5 h-3.5" /> Salon éco-chic
        </span>
        <h1
          className="mt-6 text-5xl sm:text-6xl md:text-7xl leading-[1.05] tracking-tight"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: ANTHRACITE }}
        >
          Le <em className="not-italic" style={{ color: TIFFANY }}>luxe naturel</em>
          <br /> pour vos compagnons.
        </h1>
        <p
          className="mt-7 max-w-xl text-lg leading-relaxed text-[#1F2937]/75"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Toilettage haut de gamme, soins naturels et gardiennage attentionné.
          Chez Tiff &amp; Co, chaque animal est traité comme un membre de la famille,
          dans un écrin pensé pour son bien-être.
        </p>

        <div className="mt-9 flex flex-wrap gap-4">
          <a
            href={HUNIMALIS_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 px-7 py-4 rounded-full text-white font-medium tracking-wide
                       shadow-[0_10px_40px_rgba(10,186,181,0.35)] hover:shadow-[0_14px_50px_rgba(10,186,181,0.55)]
                       hover:-translate-y-0.5 transition-all duration-300"
            style={{ backgroundColor: TIFFANY }}
          >
            <Calendar className="w-5 h-5" /> Réserver sur Hunimalis
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#tarifs"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-medium border border-[#1F2937]/15
                       text-[#1F2937] hover:border-[#0ABAB5] hover:text-[#0ABAB5] transition-all duration-300"
          >
            Découvrir nos tarifs
          </a>
        </div>

        <div className="mt-10 flex items-center gap-6 text-sm text-[#1F2937]/70">
          <div className="flex items-center gap-1.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#0ABAB5] text-[#0ABAB5]" />
            ))}
          </div>
          <span>Plus de 200 compagnons chouchoutés</span>
        </div>
      </FadeUp>

      <FadeUp delay={0.15}>
        <div className="relative">
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative rounded-[2.2rem] overflow-hidden shadow-[0_30px_80px_-20px_rgba(31,41,55,0.35)]"
          >
            <img
              src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1400&q=80"
              alt="Chien heureux après toilettage"
              className="w-full h-[560px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1F2937]/30 via-transparent to-transparent" />
          </motion.div>

          {/* Floating badge */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="absolute -bottom-6 -left-4 sm:-left-8 bg-white/95 backdrop-blur rounded-2xl shadow-xl
                       px-5 py-4 flex items-center gap-3"
          >
            <span
              className="w-11 h-11 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "rgba(10,186,181,0.12)" }}
            >
              <Leaf className="w-5 h-5" style={{ color: TIFFANY }} />
            </span>
            <div>
              <p className="text-xs uppercase tracking-widest text-[#1F2937]/60">
                Produits
              </p>
              <p
                className="text-base font-medium"
                style={{ color: ANTHRACITE, fontFamily: "'Inter', sans-serif" }}
              >
                100% naturels &amp; français
              </p>
            </div>
          </motion.div>
        </div>
      </FadeUp>
    </div>
  </section>
);

/* ---------- Section title helper ---------------------------------- */
const SectionTitle = ({ overline, title, subtitle, light = false }) => (
  <FadeUp className="text-center max-w-2xl mx-auto mb-14">
    <p
      className="text-xs tracking-[0.3em] uppercase mb-4"
      style={{ color: TIFFANY }}
    >
      {overline}
    </p>
    <h2
      className="text-4xl md:text-5xl leading-tight"
      style={{
        fontFamily: "'Cormorant Garamond', serif",
        color: light ? OFFWHITE : ANTHRACITE,
      }}
    >
      {title}
    </h2>
    {subtitle && (
      <p
        className={`mt-5 text-base md:text-lg leading-relaxed ${
          light ? "text-white/75" : "text-[#1F2937]/70"
        }`}
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {subtitle}
      </p>
    )}
  </FadeUp>
);

/* ---------- Values section ---------------------------------------- */
const Values = () => (
  <section id="valeurs" className="py-24 md:py-32" style={{ backgroundColor: "#FFFFFF" }}>
    <div className="max-w-7xl mx-auto px-5 sm:px-8">
      <SectionTitle
        overline="Nos engagements"
        title="Une autre idée du soin animal."
        subtitle="Trois piliers guident chaque geste, chaque produit, chaque rendez-vous au salon."
      />

      <div className="grid md:grid-cols-3 gap-6 md:gap-8">
        {VALUES.map((v, i) => (
          <FadeUp key={v.title} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35 }}
              className="group relative h-full p-8 rounded-2xl border border-[#1F2937]/10 bg-[#FAF9F6]
                         hover:border-[#0ABAB5]/40 hover:shadow-[0_20px_60px_-20px_rgba(10,186,181,0.35)]
                         transition-all duration-500"
            >
              <span
                className="inline-flex w-14 h-14 rounded-2xl items-center justify-center mb-6
                           transition-all duration-500 group-hover:scale-110 group-hover:rotate-3"
                style={{
                  backgroundColor: "rgba(10,186,181,0.12)",
                  color: TIFFANY,
                }}
              >
                <v.icon className="w-6 h-6" strokeWidth={1.8} />
              </span>
              <h3
                className="text-2xl mb-3"
                style={{ fontFamily: "'Cormorant Garamond', serif", color: ANTHRACITE }}
              >
                {v.title}
              </h3>
              <p
                className="text-sm leading-relaxed text-[#1F2937]/70"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {v.desc}
              </p>
              <span
                className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#0ABAB5] to-transparent
                           opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
            </motion.div>
          </FadeUp>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- Pricing tabs ------------------------------------------ */
const Pricing = () => {
  const [tab, setTab] = useState(TAB_KEYS[0]);
  const current = PRICING[tab];

  return (
    <section
      id="tarifs"
      className="py-24 md:py-32"
      style={{ backgroundColor: OFFWHITE }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionTitle
          overline="Grille tarifaire"
          title="Des prestations transparentes."
          subtitle="Sélectionnez une catégorie pour découvrir nos tarifs détaillés."
        />

        {/* Tabs */}
        <FadeUp className="flex justify-center mb-12">
          <div
            className="inline-flex flex-wrap gap-2 p-1.5 rounded-full bg-white border border-[#1F2937]/10
                       shadow-[0_8px_30px_-12px_rgba(31,41,55,0.15)]"
          >
            {TAB_KEYS.map((k) => {
              const active = tab === k;
              const Icon = PRICING[k].icon;
              return (
                <button
                  key={k}
                  onClick={() => setTab(k)}
                  className={`relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium
                              transition-colors duration-300 ${
                                active ? "text-white" : "text-[#1F2937]/70 hover:text-[#0ABAB5]"
                              }`}
                >
                  {active && (
                    <motion.span
                      layoutId="tab-pill"
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: TIFFANY }}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative flex items-center gap-2">
                    <Icon className="w-4 h-4" /> {PRICING[k].label}
                  </span>
                </button>
              );
            })}
          </div>
        </FadeUp>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45 }}
          >
            <p
              className="text-center text-[#1F2937]/65 mb-10 italic"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.25rem" }}
            >
              {current.intro}
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {current.items.map((item, idx) => (
                <motion.article
                  key={item.name + idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  whileHover={{ y: -8 }}
                  className="group relative p-7 rounded-2xl bg-white border border-[#1F2937]/10
                             hover:border-[#0ABAB5] hover:shadow-[0_24px_60px_-20px_rgba(10,186,181,0.4)]
                             transition-all duration-500 overflow-hidden"
                >
                  <span
                    className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100
                               transition-opacity duration-500 blur-2xl"
                    style={{ backgroundColor: "rgba(10,186,181,0.25)" }}
                  />
                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <h4
                        className="text-xl mb-1.5"
                        style={{ fontFamily: "'Cormorant Garamond', serif", color: ANTHRACITE }}
                      >
                        {item.name}
                      </h4>
                      <p
                        className="text-sm text-[#1F2937]/65 leading-relaxed"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {item.desc}
                      </p>
                    </div>
                    <div
                      className="shrink-0 text-2xl font-medium tabular-nums"
                      style={{ color: TIFFANY, fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {item.price}
                    </div>
                  </div>
                  <span
                    className="absolute left-0 top-0 h-full w-1 origin-bottom scale-y-0 group-hover:scale-y-100
                               transition-transform duration-500"
                    style={{ backgroundColor: TIFFANY }}
                  />
                </motion.article>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <FadeUp delay={0.1}>
          <p
            className="mt-12 text-center text-xs md:text-sm text-[#1F2937]/55 italic max-w-2xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            * Les tarifs présentés sont indicatifs et peuvent évoluer selon
            l'état du poil de l'animal (nœuds, salissures, durée de prestation).
            Un devis précis vous sera communiqué lors du rendez-vous.
          </p>
        </FadeUp>
      </div>
    </section>
  );
};

/* ---------- Atavik Boutique --------------------------------------- */
const Boutique = () => {
  const products = [
    {
      name: "Croquettes Atavik",
      tag: "Made in France",
      desc: "Recette riche en protéines fraîches, sans céréales, fabriquée en France.",
      img: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Friandises naturelles",
      tag: "Bio & Naturel",
      desc: "Petits plaisirs sains pour récompenser vos compagnons sans culpabilité.",
      img: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Soins capillaires",
      tag: "Salon exclusif",
      desc: "Shampoings et soins doux, formulés pour le pelage le plus délicat.",
      img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80",
    },
  ];

  return (
    <section id="boutique" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionTitle
          overline="Boutique Atavik"
          title="Une nutrition d'exception, signée France."
          subtitle="Nous avons sélectionné Atavik, une marque française qui partage notre exigence : naturalité, traçabilité et plaisir."
        />

        <div className="grid md:grid-cols-3 gap-7">
          {products.map((p, i) => (
            <FadeUp key={p.name} delay={i * 0.1}>
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4 }}
                className="group rounded-2xl overflow-hidden bg-[#FAF9F6] border border-[#1F2937]/10
                           hover:shadow-[0_30px_70px_-25px_rgba(31,41,55,0.35)] transition-all duration-500"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                  />
                  <span
                    className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] tracking-widest uppercase
                               text-white"
                    style={{ backgroundColor: TIFFANY }}
                  >
                    {p.tag}
                  </span>
                </div>
                <div className="p-7">
                  <h3
                    className="text-2xl mb-2"
                    style={{ fontFamily: "'Cormorant Garamond', serif", color: ANTHRACITE }}
                  >
                    {p.name}
                  </h3>
                  <p className="text-sm text-[#1F2937]/70 leading-relaxed mb-5">
                    {p.desc}
                  </p>
                  <span
                    className="inline-flex items-center gap-1.5 text-sm font-medium
                               text-[#0ABAB5] group-hover:gap-3 transition-all duration-300"
                  >
                    Découvrir au salon
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.article>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.15} className="mt-14 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-medium border border-[#0ABAB5]
                       text-[#0ABAB5] hover:bg-[#0ABAB5] hover:text-white transition-all duration-300"
          >
            <ShoppingBag className="w-4 h-4" /> Visiter la boutique au salon
          </a>
        </FadeUp>
      </div>
    </section>
  );
};

/* ---------- Contact / Reservation --------------------------------- */
const Contact = () => (
  <section
    id="contact"
    className="relative py-24 md:py-32 overflow-hidden"
    style={{ backgroundColor: ANTHRACITE }}
  >
    <div
      className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-3xl opacity-20"
      style={{ backgroundColor: TIFFANY }}
    />
    <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
      <SectionTitle
        overline="Réservation"
        title="Offrez-leur le meilleur. Aujourd'hui."
        subtitle="Réservez en quelques clics via notre partenaire Hunimalis, ou contactez-nous directement."
        light
      />

      <FadeUp delay={0.1}>
        <a
          href={HUNIMALIS_URL}
          target="_blank"
          rel="noreferrer"
          className="group block w-full max-w-3xl mx-auto rounded-3xl p-10 md:p-14 text-center
                     transition-all duration-500 hover:-translate-y-1
                     hover:shadow-[0_40px_120px_-30px_rgba(10,186,181,0.7)]"
          style={{
            background: `linear-gradient(135deg, ${TIFFANY} 0%, #08a09c 100%)`,
          }}
        >
          <Calendar className="w-10 h-10 mx-auto mb-5 text-white/90" strokeWidth={1.5} />
          <h3
            className="text-3xl md:text-5xl text-white mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Réserver via Hunimalis
          </h3>
          <p className="text-white/85 text-base md:text-lg max-w-xl mx-auto">
            Choisissez votre prestation, votre créneau, et confirmez votre rendez-vous en ligne 24h/24.
          </p>
          <span className="inline-flex items-center gap-2 mt-7 text-white font-medium">
            Prendre rendez-vous
            <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1.5" />
          </span>
        </a>
      </FadeUp>

      <FadeUp delay={0.2} className="mt-10 grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
        <a
          href="tel:+33686044439"
          className="group flex items-center gap-4 p-6 rounded-2xl border border-white/15 bg-white/5
                     backdrop-blur hover:bg-white/10 hover:border-[#0ABAB5] transition-all duration-300"
        >
          <span
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "rgba(10,186,181,0.2)", color: TIFFANY }}
          >
            <Phone className="w-5 h-5" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-widest text-white/55">Appelez-nous</p>
            <p className="text-white text-lg font-medium">06 86 04 44 39</p>
          </div>
        </a>

        <a
          href="mailto:tiffandco.contact@gmail.com"
          className="group flex items-center gap-4 p-6 rounded-2xl border border-white/15 bg-white/5
                     backdrop-blur hover:bg-white/10 hover:border-[#0ABAB5] transition-all duration-300"
        >
          <span
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "rgba(10,186,181,0.2)", color: TIFFANY }}
          >
            <Mail className="w-5 h-5" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-widest text-white/55">Écrivez-nous</p>
            <p className="text-white text-base font-medium break-all">
              tiffandco.contact@gmail.com
            </p>
          </div>
        </a>
      </FadeUp>
    </div>
  </section>
);

/* ---------- Practical Info / Footer ------------------------------- */
const InfoFooter = () => (
  <footer style={{ backgroundColor: OFFWHITE }} className="border-t border-[#1F2937]/10">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 grid md:grid-cols-4 gap-12">
      <FadeUp>
        <a href="#hero" className="flex items-center gap-2 mb-5">
          <span
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ backgroundColor: TIFFANY }}
          >
            <PawPrint className="w-5 h-5 text-white" strokeWidth={2.2} />
          </span>
          <span
            className="text-2xl"
            style={{ fontFamily: "'Cormorant Garamond', serif", color: ANTHRACITE }}
          >
            Tiff <span style={{ color: TIFFANY }}>&amp;</span> Co
          </span>
        </a>
        <p className="text-sm text-[#1F2937]/70 leading-relaxed">
          Salon de toilettage et de gardiennage éco-chic.
          Nous prenons soin de vos compagnons comme s'ils étaient les nôtres.
        </p>
      </FadeUp>

      <FadeUp delay={0.05}>
        <h4
          className="text-lg mb-5"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: ANTHRACITE }}
        >
          Horaires
        </h4>
        <ul className="space-y-2 text-sm text-[#1F2937]/75">
          <li className="flex items-start gap-2">
            <Clock className="w-4 h-4 mt-0.5 shrink-0" style={{ color: TIFFANY }} />
            <span>Mardi – Samedi : 9h – 18h</span>
          </li>
          <li className="flex items-start gap-2">
            <Clock className="w-4 h-4 mt-0.5 shrink-0 opacity-0" />
            <span>Dimanche &amp; Lundi : sur rendez-vous</span>
          </li>
          <li className="flex items-start gap-2 pt-2">
            <MapPin className="w-4 h-4 mt-0.5 shrink-0" style={{ color: TIFFANY }} />
            <span>France — uniquement sur rendez-vous</span>
          </li>
        </ul>
      </FadeUp>

      <FadeUp delay={0.1}>
        <h4
          className="text-lg mb-5"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: ANTHRACITE }}
        >
          Politique d'annulation
        </h4>
        <p className="text-sm text-[#1F2937]/75 leading-relaxed">
          Toute annulation doit être effectuée au minimum
          <strong className="text-[#1F2937]"> 2 jours </strong>
          avant le rendez-vous. Au-delà, la prestation pourra être facturée
          afin de respecter le travail des artisans qui vous accompagnent.
        </p>
      </FadeUp>

      <FadeUp delay={0.15}>
        <h4
          className="text-lg mb-5"
          style={{ fontFamily: "'Cormorant Garamond', serif", color: ANTHRACITE }}
        >
          Suivez-nous
        </h4>
        <div className="flex gap-3 mb-6">
          {[
            { Icon: Instagram, href: "https://instagram.com", label: "Instagram" },
            { Icon: Facebook, href: "https://facebook.com", label: "Facebook" },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="w-11 h-11 rounded-full flex items-center justify-center border border-[#1F2937]/15
                         text-[#1F2937] hover:bg-[#0ABAB5] hover:text-white hover:border-[#0ABAB5]
                         hover:-translate-y-0.5 transition-all duration-300"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
        <a
          href={HUNIMALIS_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white
                     transition-all duration-300 hover:shadow-[0_10px_30px_rgba(10,186,181,0.45)]"
          style={{ backgroundColor: TIFFANY }}
        >
          <Calendar className="w-4 h-4" /> Réserver
        </a>
      </FadeUp>
    </div>

    <div className="border-t border-[#1F2937]/10">
      <div
        className="max-w-7xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3
                   text-xs text-[#1F2937]/55"
      >
        <p>© {new Date().getFullYear()} Tiff &amp; Co — Le luxe naturel pour vos compagnons.</p>
        <p>
          Conçu avec <Heart className="inline w-3 h-3" style={{ color: TIFFANY }} /> en France.
        </p>
      </div>
    </div>
  </footer>
);

/* ---------- Root component ---------------------------------------- */
export default function App() {
  useGoogleFonts();
  return (
    <div
      className="min-h-screen antialiased selection:bg-[#0ABAB5] selection:text-white"
      style={{
        backgroundColor: OFFWHITE,
        color: ANTHRACITE,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <Navbar />
      <main>
        <Hero />
        <Values />
        <Pricing />
        <Boutique />
        <Contact />
      </main>
      <InfoFooter />
    </div>
  );
}
