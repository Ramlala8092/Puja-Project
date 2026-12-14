
import { useEffect, useState } from "react";

const festivals = [
  {
    id: 1,
    state: "Bihar",
    title: { hi: "दुर्गा पूजा", en: "Durga Puja" },
    subtitle: {
      hi: "माँ दुर्गा की उपासना, सुख और समृद्धि की कामना।",
      en: "Celebrate Maa Durga and pray for peace and prosperity.",
    },
    image: "/Image/durga-puja.jpg",
    emoji: "🙏",
  },
  {
    id: 2,
    state: "Bihar",
    title: { hi: "छठ पूजा", en: "Chhath Puja" },
    subtitle: {
      hi: "सूर्य देव और छठी मैया की आराधना।",
      en: "Worship of the Sun God and Chhathi Maiya.",
    },
    image: "/Image/chhath-puja.jpg",
    emoji: "🌅",
  },
  {
    id: 3,
    state: "Bihar",
    title: { hi: "लक्ष्मी पूजा", en: "Lakshmi Puja" },
    subtitle: {
      hi: "माता लक्ष्मी से सुख, शांति और समृद्धि की प्रार्थना।",
      en: "Pray to Goddess Lakshmi for peace and prosperity.",
    },
    image: "/Image/lakshmi-puja.jpg",
    emoji: "🪷",
  },
  {
    id: 4,
    state: "West Bengal",
    title: { hi: "दुर्गा पूजा", en: "Durga Puja" },
    subtitle: {
      hi: "भव्य पंडालों में माँ दुर्गा का उत्सव।",
      en: "Experience the grand celebration of Durga Puja.",
    },
    image: "/Image/durga-bengal.jpg",
    emoji: "🙏",
  },
  {
    id: 5,
    state: "Uttar Pradesh",
    title: { hi: "दीपावली", en: "Diwali" },
    subtitle: {
      hi: "दीपों और खुशियों का पावन त्योहार।",
      en: "The festival of lights, joy and new beginnings.",
    },
    image: "/Image/diwali.jpg",
    emoji: "🪔",
  },
  {
    id: 6,
    state: "Maharashtra",
    title: { hi: "गणेश चतुर्थी", en: "Ganesh Chaturthi" },
    subtitle: {
      hi: "गणपति बप्पा मोरया!",
      en: "Celebrate the arrival of Lord Ganesha.",
    },
    image: "/Image/ganesh-puja.jpg",
    emoji: "🐘",
  },
];

export default function FestivalSlider({
  language = "hi",
  selectedState = "Bihar",
  onSelectFestival,
}) {
  const [active, setActive] = useState(0);

  const stateFestivals = festivals.filter(
    (festival) => festival.state === selectedState
  );

  // If no festivals match, show all festivals.
  const slides = stateFestivals.length
    ? stateFestivals
    : festivals;

  useEffect(() => {
    setActive(0);
  }, [selectedState]);

  useEffect(() => {
    if (active >= slides.length) {
      setActive(0);
    }
  }, [active, slides.length]);

  useEffect(() => {
    if (slides.length < 2) return;

    const timer = setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[active] || slides[0];

  if (!current) return null;

  const previous = () => {
    setActive((i) => (i - 1 + slides.length) % slides.length);
  };

  const next = () => {
    setActive((i) => (i + 1) % slides.length);
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[2rem] bg-slate-950 shadow-2xl shadow-orange-200/50">

        {/* Main hero slide */}
        <div className="relative min-h-[440px] sm:min-h-[500px]">
          <img
            key={current.id}
            src={current.image}
            alt={current.title[language]}
            className="absolute inset-0 h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.style.opacity = "0";
            }}
          />

          {/* Dark overlay for readable text */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/10" />

          <div className="relative z-10 flex min-h-[440px] flex-col justify-center px-7 py-12 sm:min-h-[500px] sm:px-12 lg:px-16">

            <span className="mb-6 w-fit rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-bold text-white backdrop-blur-md">
              📍 {current.state}
            </span>

            <div
              key={`${current.id}-text`}
              className="max-w-2xl animate-[fadeIn_500ms_ease-out]"
            >
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-amber-300">
                {language === "en"
                  ? "Festival Special"
                  : "विशेष पूजा उत्सव"}
              </p>

              <h2 className="text-4xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
                {current.title[language]}
              </h2>

              <p className="mt-5 max-w-lg text-base leading-8 text-white/90 sm:text-lg">
                {current.subtitle[language]}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => onSelectFestival?.(current)}
                  className="rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3.5 font-bold text-white shadow-lg transition hover:scale-105 hover:shadow-orange-500/30"
                >
                  {language === "en"
                    ? "Explore Puja →"
                    : "पूजा देखें →"}
                </button>

                <span className="flex items-center rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur">
                  {current.emoji}{" "}
                  {language === "en"
                    ? "Step-by-step guide"
                    : "चरण-दर-चरण विधि"}
                </span>
              </div>
            </div>

            {/* Navigation arrows */}
            {slides.length > 1 && (
              <>
                <button
                  onClick={previous}
                  aria-label="Previous festival"
                  className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-2xl text-white backdrop-blur transition hover:bg-orange-600 sm:left-5"
                >
                  ‹
                </button>

                <button
                  onClick={next}
                  aria-label="Next festival"
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-2xl text-white backdrop-blur transition hover:bg-orange-600 sm:right-5"
                >
                  ›
                </button>
              </>
            )}

            {/* Slide indicators */}
            <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-2">
              {slides.map((festival, index) => (
                <button
                  key={festival.id}
                  onClick={() => setActive(index)}
                  aria-label={`Show ${festival.title.en}`}
                  className={`h-2.5 rounded-full transition-all ${
                    active === index
                      ? "w-9 bg-amber-400"
                      : "w-2.5 bg-white/60 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Festival thumbnail strip */}
        <div className="flex gap-3 overflow-x-auto bg-gradient-to-r from-orange-950 to-slate-950 p-4 sm:p-5">
          {slides.map((festival, index) => (
            <button
              key={festival.id}
              onClick={() => setActive(index)}
              className={`group relative min-w-[145px] flex-1 overflow-hidden rounded-2xl border-2 text-left transition sm:min-w-[170px] ${
                active === index
                  ? "border-amber-400"
                  : "border-white/10 hover:border-orange-300"
              }`}
            >
              <img
                src={festival.image}
                alt=""
                className="h-24 w-full object-cover transition duration-300 group-hover:scale-105 sm:h-28"
                onError={(e) => {
                  e.currentTarget.style.opacity = "0";
                }}
              />

              <div className="bg-white/5 p-3">
                <p className="text-sm font-bold text-white">
                  {festival.title[language]}
                </p>
                <p className="mt-1 text-xs text-orange-200">
                  {festival.state}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
