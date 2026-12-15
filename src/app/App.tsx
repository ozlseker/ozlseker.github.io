import { useState } from "react";
import { Instagram, Linkedin, Mail, ArrowUpRight, ChevronLeft, Home } from "lucide-react";
import ff01 from "../imports/experimental-film-festival-01.png";
import ff02 from "../imports/experimental-film-festival-02.jpg";
import ff03 from "../imports/experimental-film-festival-03.jpg";
import ff04 from "../imports/experimental-film-festival-04.jpg";
import ff05 from "../imports/experimental-film-festival-05.jpg";
import ff06 from "../imports/experimental-film-festival-06.jpg";
import ff07 from "../imports/experimental-film-festival-07.jpg";
import ff08 from "../imports/experimental-film-festival-08.jpg";
import ff09 from "../imports/experimental-film-festival-09.mp4";
import mosVideo from "../imports/memory-of-stone-video.mp4";
import otlIntro from "../imports/open-till-late-intro.jpg";
import otlReel1 from "../imports/open-reel-1.mp4";
import otlReel2 from "../imports/open-reel-2.mp4";
import otl01 from "../imports/open-01.jpg";
import otl02 from "../imports/open-02.jpg";
import otl03 from "../imports/open-03.jpg";
import otl04 from "../imports/open-04.jpg";
import otl05 from "../imports/open-05.jpg";
import otl06 from "../imports/open-06.jpg";
import otl08 from "../imports/open-08.jpg";
import mosIntro from "../imports/memory-of-stone-intro.jpg";
import mosReel1 from "../imports/mos-reel-1.mp4";
import mosReel2 from "../imports/mos-reel-2.mp4";
import mosLast from "../imports/memory-of-stone-last.jpg";
import egemenCover from "../imports/egemen-magazine-cover.png";
import egemenVideo from "../imports/egemen-magazine-video.mp4";
import heroImg from "../imports/1.jpeg";
import logoFilmFest from "../imports/image-1.png";
import logoMemoryOfStone from "../imports/image-2.png";
import logoOpenTillLate from "../imports/open-till-late-logo.png";
import posterDesigns from "../imports/posterfolio.png";
import mosPosters2 from "../imports/Posters_on_Fence_Mockup_1-2.jpg";
import mosPost from "../imports/post.png";
import mosBillboardMockup from "../imports/Billboard_Mockup_1.png";
import socialPosts from "../imports/social-media-posts-new.png";
import kitap from "../imports/kitap.png";

const NAV_CATEGORIES = [
  {
    id: "film",
    label: "1- VISUAL IDENTITY DESIGN",
    bg: "#5A48F5",
    text: "#F0EDFF",
    activeBg: "#4636E0",
  },
  {
    id: "poster",
    label: "2- POSTER DESIGN",
    bg: "#E8361C",
    text: "#FFE2C2",
    activeBg: "#CF2810",
  },
  {
    id: "magazine",
    label: "3- EDITORIAL DESIGN",
    bg: "#F58A14",
    text: "#2E1A00",
    activeBg: "#E07808",
  },
  {
    id: "social",
    label: "4- SOCIAL MEDIA DESIGN",
    bg: "#FF8CC6",
    text: "#4A0F66",
    activeBg: "#F574B5",
  },
];

const ABOUT_BLOCK = {
  id: "about",
  label: "ABOUT",
  bg: "#111111",
  text: "#ffffff",
  activeBg: "#000000",
};

// Shared content width across all tabs
const CONTENT_MAX_WIDTH = "1344px";

type FilmProject = null | "43film" | "memorystone" | "opentilllate";

function ProjectGallery({
  images,
  altPrefix,
  backdrop,
}: {
  images: string[];
  altPrefix: string;
  // Optional full-bleed background that continues the images' own backdrop
  backdrop?: string;
}) {
  const itemClass = `block h-auto w-full${backdrop ? " relative" : ""}`;
  return (
    <div className="relative flex w-full flex-col gap-0">
      {backdrop && (
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[58px] bottom-0 left-1/2 w-screen -translate-x-1/2"
          style={{ background: backdrop }}
        />
      )}
      {images.map((src, index) =>
        /\.mp4($|\?)/.test(src) ? (
          <video
            key={src}
            src={src}
            className={itemClass}
            autoPlay
            muted
            loop
            playsInline
            aria-label={`${altPrefix} — ${String(index + 1).padStart(2, "0")}`}
          />
        ) : (
          <img
            key={src}
            src={src}
            alt={`${altPrefix} — ${String(index + 1).padStart(2, "0")}`}
            className={itemClass}
          />
        ),
      )}
    </div>
  );
}

// Reels-format (9:16) videos with soft corners and shadow, on the neutral backdrop of the social mockup above
function ReelsRow({
  videos,
  altPrefix,
  backgroundColor = "#dadada",
}: {
  videos: string[];
  altPrefix: string;
  backgroundColor?: string;
}) {
  return (
    <div
      className="flex w-full items-center justify-center gap-[4%] px-[6%] py-[5%]"
      style={{ backgroundColor }}
    >
      {videos.map((src, index) => (
        <video
          key={src}
          src={src}
          className="block aspect-[9/16] w-[30%] max-w-[380px] rounded-[28px] object-cover"
          style={{ boxShadow: "0 24px 50px -12px rgba(0,0,0,0.35), 0 8px 18px -6px rgba(0,0,0,0.2)" }}
          autoPlay
          muted
          loop
          playsInline
          aria-label={`${altPrefix} — ${String(index + 1).padStart(2, "0")}`}
        />
      ))}
    </div>
  );
}

// Page title shared by every tab so its position is identical
function PageTitle({ children }: { children: string }) {
  return (
    <h1
      className="leading-none text-[#1a1a1a]"
      style={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: "clamp(30px, 3.5vw, 52px)",
        fontWeight: 400,
        letterSpacing: "0.04em",
        paddingLeft: "1.5%",
      }}
    >
      {children}
    </h1>
  );
}

// Short intro text under a page title, aligned with the artwork edges
function PageDescription({ children }: { children: string }) {
  return (
    <p
      className="mb-6 mt-4 text-base leading-relaxed text-[#3d3a35] md:text-lg"
      style={{ paddingLeft: "1.5%", paddingRight: "1.5%" }}
    >
      {children}
    </p>
  );
}

// Title + description + transparent-PNG showcase used by Poster and Social Media pages
function ShowcasePage({
  title,
  description,
  image,
  alt,
  frame,
}: {
  title: string;
  description: string;
  image: string;
  alt: string;
  // Crop of the PNG's transparent margin so artwork fills the width
  frame: { width: string; marginLeft: string; marginTop: string; marginBottom: string };
}) {
  return (
    <>
      <PageTitle>{title}</PageTitle>
      <PageDescription>{description}</PageDescription>
      <div className="overflow-hidden">
        <img src={image} alt={alt} className="block h-auto max-w-none" style={frame} />
      </div>
    </>
  );
}

type IdentityProjectCardProps = {
  logo?: string;
  logoAlt?: string;
  keepLogoColor?: boolean;
  // Text wordmark used until a logo image is available
  label?: string;
  textColor?: string;
  backgroundColor: string;
  onClick: () => void;
};

function IdentityProjectCard({
  logo,
  logoAlt,
  keepLogoColor,
  label,
  textColor = "#ffffff",
  backgroundColor,
  onClick,
}: IdentityProjectCardProps) {
  return (
    <button
      onClick={onClick}
      className="group flex h-[clamp(150px,18vh,176px)] w-full items-center justify-end pr-[6%] focus:outline-none"
      style={{ backgroundColor }}
      aria-label={`${logoAlt ?? label} case study`}
    >
      {logo ? (
        <img
          src={logo}
          alt={logoAlt}
          className="h-16 w-[min(70%,360px)] object-contain object-right transition-transform duration-300 group-hover:scale-[1.03]"
          style={keepLogoColor ? undefined : { filter: "brightness(0) invert(1)" }}
        />
      ) : (
        <span
          className="leading-none transition-transform duration-300 group-hover:scale-[1.03]"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(40px, 5vw, 72px)",
            letterSpacing: "0.04em",
            color: textColor,
          }}
        >
          {label}
        </span>
      )}
    </button>
  );
}

export default function App() {
  const [active, setActive] = useState("film");
  const [showHero, setShowHero] = useState(true);
  const [filmProject, setFilmProject] = useState<FilmProject>(null);

  function handleNavClick(id: string) {
    setActive(id);
    setShowHero(false);
    if (id === "film") setFilmProject(null);
  }

  function handleBack() {
    if (!showHero && active === "film" && filmProject !== null) {
      setFilmProject(null);
    } else if (!showHero) {
      setShowHero(true);
    }
  }

  function handleHome() {
    setShowHero(true);
    setFilmProject(null);
  }

  return (
    <div
      className="min-h-screen bg-background flex flex-col overflow-x-clip transition-colors duration-300"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* ── NAV BAR ── */}
      <nav className="w-full flex flex-nowrap overflow-x-auto gap-0 pb-[10px]" style={{ scrollbarWidth: "none" }}>

        {/* Back + Home buttons — icon only, black (About palette) */}
        <div className="flex flex-none">
          <button
            onClick={handleBack}
            className="flex items-center justify-center transition-opacity duration-200 focus:outline-none hover:opacity-75"
            style={{ backgroundColor: "#111111", minHeight: "60px", width: "54px", borderRight: "1px solid rgba(255,255,255,0.08)" }}
            aria-label="Back"
          >
            <ChevronLeft size={22} color="#ffffff" />
          </button>
          <button
            onClick={handleHome}
            className="flex items-center justify-center transition-opacity duration-200 focus:outline-none hover:opacity-75"
            style={{ backgroundColor: "#111111", minHeight: "60px", width: "54px", borderRight: "2px solid rgba(255,255,255,0.12)" }}
            aria-label="Home"
          >
            <Home size={18} color="#ffffff" />
          </button>
        </div>

        {NAV_CATEGORIES.map((cat) => {
          const isActive = active === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => handleNavClick(cat.id)}
              className="relative flex-1 min-w-[120px] flex items-center justify-center transition-all duration-200 focus:outline-none group"
              style={{
                backgroundColor: isActive ? cat.activeBg : cat.bg,
                paddingTop: "18px",
                paddingRight: "16px",
                paddingBottom: "18px",
                paddingLeft: "16px",
                borderRadius: "0",
                minHeight: isActive ? "72px" : "60px",
              }}
              aria-current={isActive ? "page" : undefined}
            >
              <span
                className="text-center leading-none tracking-wide"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "24px",
                  color: cat.text,
                  letterSpacing: "0.04em",
                }}
              >
                {cat.label.replace(/^\d+-\s*/, "")}
              </span>
              {isActive && !showHero && (
                <span
                  className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0"
                  style={{
                    borderLeft: "10px solid transparent",
                    borderRight: "10px solid transparent",
                    borderTop: `10px solid ${cat.activeBg}`,
                    zIndex: 10,
                  }}
                />
              )}
            </button>
          );
        })}

        {/* ABOUT block */}
        <button
          onClick={() => handleNavClick(ABOUT_BLOCK.id)}
          className="relative flex-none flex items-center justify-center px-8 transition-all duration-200 focus:outline-none"
          style={{
            backgroundColor: active === ABOUT_BLOCK.id ? ABOUT_BLOCK.activeBg : ABOUT_BLOCK.bg,
            paddingTop: active === ABOUT_BLOCK.id ? "22px" : "16px",
            paddingBottom: active === ABOUT_BLOCK.id ? "22px" : "16px",
            borderRadius: "0",
            minHeight: active === ABOUT_BLOCK.id ? "72px" : "60px",
          }}
        >
          <span
            className="text-center leading-none"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "26px",
              color: ABOUT_BLOCK.text,
              letterSpacing: "0.08em",
            }}
          >
            {ABOUT_BLOCK.label}
          </span>
          {active === ABOUT_BLOCK.id && !showHero && (
            <span
              className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0"
              style={{
                borderLeft: "10px solid transparent",
                borderRight: "10px solid transparent",
                borderTop: `10px solid ${ABOUT_BLOCK.activeBg}`,
                zIndex: 10,
              }}
            />
          )}
        </button>
      </nav>

      {/* ── HERO ── */}
      {showHero && (
        <section className="w-full max-w-[1440px] mx-auto px-6 md:px-16 flex items-center justify-between gap-12 py-16 md:py-24">
          <div className="flex-1 min-w-0">
            <h1
              className="leading-none mb-6"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(80px, 14vw, 180px)",
                color: "#5B4FE8",
                letterSpacing: "0.02em",
                lineHeight: 0.9,
              }}
            >
              PORT<br />FOLIO
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-gray-600 max-w-lg mb-10">
              I'm Özlem Şeker, a Visual Communication Design student in my fourth year at TOBB ETÜ in Ankara/Turkey. I work across visual identity, poster design, magazine layout, and social media. Many of my projects start with a concept, like a fictional film festival or an exhibition, and grow into a full system of posters, signage, tickets, and more.
            </p>
            <button
              onClick={() => { setShowHero(false); setActive("film"); }}
              className="inline-flex items-center gap-2 px-8 py-4 text-white transition-opacity hover:opacity-80 focus:outline-none"
              style={{ backgroundColor: "#5B4FE8", fontFamily: "'Bebas Neue', sans-serif", fontSize: "20px", letterSpacing: "0.1em" }}
            >
              VIEW WORK <ArrowUpRight size={20} />
            </button>
          </div>
          <div className="flex-none w-[340px] md:w-[420px] lg:w-[480px] hidden md:block">
            <div className="overflow-hidden" style={{ borderRadius: "4px", backgroundColor: "#d0cfc8" }}>
              <img src={heroImg} alt="Özlem Şeker" className="w-full object-cover object-top" style={{ maxHeight: "600px" }} />
            </div>
          </div>
        </section>
      )}

      {/* ── MAIN CONTENT ── */}
      <main className="flex-1 w-full mx-auto py-12 max-w-[1440px] px-6 md:px-12">
        {!showHero && (active !== "about" ? (
          <div className="mx-auto w-full" style={{ maxWidth: CONTENT_MAX_WIDTH }}>
            {active === "film" ? (
              filmProject === null ? (
                /* ── Project selector ── */
                <>
                <PageTitle>PROJECTS</PageTitle>
                <div className="mt-6 flex flex-col gap-3" style={{ paddingLeft: "1.5%", paddingRight: "1.5%" }}>
                  <IdentityProjectCard
                    logo={logoFilmFest}
                    logoAlt="4:3 Experimental Film Festival"
                    backgroundColor="#FF002E"
                    onClick={() => setFilmProject("43film")}
                  />
                  <IdentityProjectCard
                    logo={logoMemoryOfStone}
                    logoAlt="Memory of Stone"
                    backgroundColor="#1B2FA3"
                    onClick={() => setFilmProject("memorystone")}
                  />
                  <IdentityProjectCard
                    logo={logoOpenTillLate}
                    logoAlt="Open Till Late"
                    keepLogoColor
                    backgroundColor="#B2FF08"
                    onClick={() => setFilmProject("opentilllate")}
                  />
                </div>
                </>
              ) : (
                /* ── Case study images ── */
                filmProject === "43film" ? (
                  <ProjectGallery
                    images={[ff01, ff02, ff03, ff04, ff05, ff09, ff06, ff07, ff08]}
                    altPrefix="4:3 Film Festival"
                  />
                ) : filmProject === "memorystone" ? (
                  <div className="flex w-full flex-col">
                    <ProjectGallery images={[mosPosters2, mosIntro, mosPost]} altPrefix="Memory of Stone" />
                    <ReelsRow videos={[mosReel1, mosReel2]} altPrefix="Memory of Stone reel" backgroundColor="transparent" />
                    <ProjectGallery images={[mosBillboardMockup, mosVideo, mosLast]} altPrefix="Memory of Stone" />
                  </div>
                ) : (
                  <div className="flex w-full flex-col">
                    <ProjectGallery images={[otl01, otlIntro, otl02, otl03, otl04]} altPrefix="Open Till Late" />
                    <ReelsRow videos={[otlReel1, otlReel2]} altPrefix="Open Till Late reel" />
                    <ProjectGallery images={[otl05, otl06, otl08]} altPrefix="Open Till Late" />
                  </div>
                )
              )
            ) : active === "magazine" ? (
              <>
                <PageTitle>EGEMEN MAGAZINE</PageTitle>
                <PageDescription>
                  Egemen Dergi is a magazine I co-founded with friends. I designed the logo and the complete editorial layout for all three issues, focusing on typography, composition, and visual hierarchy, using Adobe InDesign, Illustrator, and Photoshop.
                </PageDescription>
                <div style={{ paddingLeft: "1.5%", paddingRight: "1.5%" }}>
                  {/* Crop the PNG's transparent margin so spacing matches the other tabs */}
                  <div className="overflow-hidden">
                    <img
                      src={egemenCover}
                      alt="Egemen Magazine — cover"
                      className="block h-auto max-w-none"
                      style={{ width: "114.4%", marginLeft: "-7.4%", marginTop: "-15%", marginBottom: "-12%" }}
                    />
                  </div>
                  <ProjectGallery images={[egemenVideo]} altPrefix="Egemen Magazine" />
                </div>
                <div className="mt-16">
                  <PageTitle>HİTABEVİ PUBLICATIONS</PageTitle>
                </div>
                <PageDescription>
                  Some of the book covers I've worked on for Hitabevi Publications.
                </PageDescription>
                <div style={{ paddingLeft: "1.5%", paddingRight: "1.5%" }}>
                  <ProjectGallery images={[kitap]} altPrefix="Hitabevi Publications" />
                </div>
              </>
            ) : active === "poster" ? (
              <ShowcasePage
                title="POSTERFOLIO"
                description="A collection of poster designs exploring typography, composition, and visual communication. Each poster measures 70 × 100 cm and was designed using Adobe Illustrator and Photoshop."
                image={posterDesigns}
                alt="Poster designs"
                frame={{ width: "113.6%", marginLeft: "-6.8%", marginTop: "-5%", marginBottom: "-5%" }}
              />
            ) : active === "social" ? (
              <ShowcasePage
                title="SOCIAL MEDIA POSTS"
                description={'"Ottoman Rug" is a student project that blends product and culture using AI-generated visuals. The other posts are social media designs and product photo manipulations made for brands at an advertising agency.'}
                image={socialPosts}
                alt="Social media posts"
                frame={{ width: "109.3%", marginLeft: "-4.9%", marginTop: "-3%", marginBottom: "-2.5%" }}
              />
            ) : (
              <div className="flex flex-col" style={{ gap: 0 }} />
            )}
          </div>
        ) : (
          <AboutSection />
        ))}
      </main>

      {/* ── FOOTER ── */}
      <footer className="bg-[#1a1a1a] text-white mt-16">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <h3
                className="mb-3 text-white"
                style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "28px", letterSpacing: "0.06em" }}
              >
                ÖZLEM ŞEKER
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
                Graphic designer specializing in visual identity, editorial and magazine layout, poster design, social media campaigns, and book design. Based in Ankara.
              </p>
            </div>
            <div>
              <h4
                className="mb-4 text-gray-400"
                style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "18px", letterSpacing: "0.1em" }}
              >
                CONTACT
              </h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>
                  <a href="mailto:ozlemsekerr01@gmail.com" className="hover:text-white transition-colors flex items-center gap-2">
                    <Mail size={14} />
                    ozlemsekerr01@gmail.com
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/sugart.design?igsh=MTdyZDJ2MWhkejNkaw%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-2 text-gray-300">
                    <Instagram size={14} />
                    sugart
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4
                className="mb-4 text-gray-400"
                style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "18px", letterSpacing: "0.1em" }}
              >
                FOLLOW
              </h4>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/sugart.design?igsh=MTdyZDJ2MWhkejNkaw%3D%3D&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition-colors duration-200"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="https://www.behance.net/zlemeker"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Behance"
                  className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition-colors duration-200"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029H23.726zm-7.726-3h3.543c-.073-1.073-.648-1.743-1.769-1.743-1.23 0-1.77.896-1.774 1.743zM8 11.859h2.436c.799 0 1.364-.43 1.364-1.273 0-.938-.565-1.37-1.364-1.37H8v2.643zm3.5 4.226c0-1.083-.671-1.591-1.672-1.591H8v3.182h1.828C11.279 17.676 11.5 17.008 11.5 16.085zM0 5v14h7.262c2.455 0 4.588-1.346 4.588-3.967 0-1.769-.781-2.726-2.138-3.262 1.007-.608 1.638-1.597 1.638-2.953C11.35 6.354 9.464 5 7.087 5H0z"/>
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/özlemşeker/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition-colors duration-200"
                >
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-500">
            <span>© 2026 Özlem Şeker. All rights reserved.</span>
            <span
              style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.1em", fontSize: "14px" }}
              className="text-gray-600"
            >
              DESIGN · PRINT · FILM · SOCIAL
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function AboutSection() {
  return (
    <div className="w-full">
      <div>
        <h1
          className="leading-none mb-2"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(36px, 4vw, 56px)",
            color: "#111111",
            letterSpacing: "0.02em",
          }}
        >
          ÖZLEM ŞEKER
        </h1>
        <p className="mb-6 text-sm tracking-wide text-gray-500">Ankara / Turkiye</p>
        <p className="text-base leading-relaxed text-gray-600 mb-8 w-full">
          Visual Communication Design student at TOBB ETÜ, graduating in 2027, with experience in brand identity, editorial design, and social media gained through agency and tech internships and my own magazine, Egemen Dergi. I enjoy turning a concept into a complete visual system, from logo and print to digital. I'm looking for a design team where I can contribute and keep learning.
        </p>

        {/* Education */}
        <div className="mb-7">
          <h3 className="mb-3 tracking-widest text-xs text-gray-800 uppercase" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "22px", letterSpacing: "0.12em" }}>
            Education
          </h3>
          <div className="space-y-4">
            {[
              { period: "September 2023 – August 2027 (expected)", role: "BA, Visual Communication Design — TOBB Economics and Technology University, Çankaya, Ankara", note: "GPA 3.56 / 4.00 · 100% Scholarship" },
              { period: "2018 – 2023", role: "Trabzon Social Sciences High School" },
            ].map(({ period, role, note }) => (
              <div key={role} className="flex flex-col gap-0.5 border-l-2 border-gray-200 pl-4">
                <span className="text-xs text-gray-400 tracking-wide">{period}</span>
                <span className="text-sm font-medium text-gray-800">{role}</span>
                {note && <span className="text-sm text-gray-600">{note}</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div className="mb-7">
          <h3 className="mb-3 tracking-widest text-xs text-gray-800 uppercase" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "22px", letterSpacing: "0.12em" }}>
            Experience
          </h3>
          <div className="space-y-4">
            {[
              { period: "January 2026 – April 2026", role: "Intern — Xtinge Teknoloji", note: "Worked on web design projects with a focus on UI/UX." },
              { period: "May 2025 – August 2025", role: "Intern — Dantatsu Creative Agency", note: "Helped develop brand identity guidelines and created social media content for clients." },
              { period: "April 2024 – Present", role: "Freelance Designer" },
              { period: "April 2023 – Present", role: "Co-founder and Designer — Egemen Dergi", note: "Co-founded the magazine and design all of its issues." },
            ].map(({ period, role, note }) => (
              <div key={role} className="flex flex-col gap-0.5 border-l-2 border-gray-200 pl-4">
                <span className="text-xs text-gray-400 tracking-wide">{period}</span>
                <span className="text-sm font-medium text-gray-800">{role}</span>
                {note && <span className="text-sm text-gray-600">{note}</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="mb-7">
          <h3 className="mb-3 tracking-widest text-xs text-gray-800 uppercase" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "22px", letterSpacing: "0.12em" }}>
            Skills
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            <span className="text-gray-400">Design:</span> Creative Thinking &nbsp;·&nbsp; Typography &nbsp;·&nbsp; Brand Identity &nbsp;·&nbsp; UI/UX Design
          </p>
          <p className="mt-1 text-sm text-gray-700 leading-relaxed">
            <span className="text-gray-400">Software:</span> Illustrator &nbsp;·&nbsp; Photoshop &nbsp;·&nbsp; Figma &nbsp;·&nbsp; Premiere Pro &nbsp;·&nbsp; InDesign
          </p>
        </div>

        {/* Languages */}
        <div>
          <h3 className="mb-3 tracking-widest text-xs text-gray-800 uppercase" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "22px", letterSpacing: "0.12em" }}>
            Languages
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            English (B1) &nbsp;·&nbsp; Romeika (B2) &nbsp;·&nbsp; Italian (A1)
          </p>
        </div>
      </div>
    </div>
  );
}
