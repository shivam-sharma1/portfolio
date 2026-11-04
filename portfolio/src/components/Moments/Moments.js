import React, { useCallback, useEffect, useRef, useState } from "react";
import { Container } from "react-bootstrap";
import Reveal from "../fx/Reveal";
import meImg from "../../Assets/myImg.jpeg";
import deskImg from "../../Assets/about.png";
import { photoCaptions } from "../../data/photoCaptions";

const FALLBACK_PHOTOS = [
  { src: meImg, captions: ["That's me, mid-thought 😎", "Pretending to look busy"] },
  { src: deskImg, captions: ["My natural habitat 💻"] },
];

const TICKER = [
  "debugging life 🐛",
  "chasing good coffee ☕",
  "collecting small wins 🏆",
  "shipping & sightseeing 🌍",
];

const CARDS = [
  { variant: "flip", tilt: "-3deg", color: "var(--yellow)" },
  { variant: "slide", tilt: "2deg", color: "var(--pink)" },
  { variant: "zoom", tilt: "-2deg", color: "var(--blue)" },
];

const ADVANCE_EVERY = 1900;

// A descriptive file name like "hiking-in-himachal.jpg" is its own caption; camera names are not.
const nameCaption = (name) =>
  name && !/^(img|dsc|pxl|photo|image|screenshot)?\s*\d+/i.test(name) ? name : null;

// Drop images or GIFs into src/Assets/Gallery; captions for them live in data/photoCaptions.js.
const loadGallery = () => {
  try {
    const ctx = require.context("../../Assets/Gallery", false, /\.(png|jpe?g|webp|gif|avif)$/i);
    return ctx
      .keys()
      .sort()
      .map((key) => {
        const file = key.replace(/^\.\//, "").replace(/\.[^.]+$/, "");
        const named = nameCaption(file.replace(/[-_]+/g, " ").trim());
        return { src: ctx(key), captions: photoCaptions[file] || (named ? [named] : []) };
      });
  } catch {
    // require.context is webpack-only; Jest has no equivalent
    return [];
  }
};

const GALLERY = loadGallery();
const USING_PLACEHOLDERS = GALLERY.length === 0;
const PHOTOS = USING_PLACEHOLDERS ? FALLBACK_PHOTOS : GALLERY;
const CARD_COUNT = Math.min(CARDS.length, PHOTOS.length);

const initialState = () => ({
  slots: Array.from({ length: CARD_COUNT }, (_, i) => i),
  prev: Array(CARD_COUNT).fill(null),
  steps: Array(CARD_COUNT).fill(0),
  shows: PHOTOS.map(() => 0),
});

function PhotoCard({ card, photoIndex, prevIndex, step, shows, onAdvance, onSettled }) {
  const { variant, tilt, color } = CARDS[card];
  const photo = PHOTOS[photoIndex];
  const caption = photo.captions.length ? photo.captions[shows % photo.captions.length] : "";

  return (
    <Reveal variant="pop" delay={card * 120} className="pc-wrap">
      <button
        type="button"
        className={`pc pc-${variant}`}
        style={{ "--rot": tilt, "--c": color }}
        onClick={() => onAdvance(card)}
        aria-label={`Photo card ${card + 1}. Tap to change the photo.`}
      >
        <span className="tape tape-center" />
        <span className="pc-frame">
          {prevIndex !== null && (
            <img
              key={`out-${step}`}
              className="pc-img is-out"
              src={PHOTOS[prevIndex].src}
              alt=""
              draggable={false}
              onAnimationEnd={() => onSettled(card)}
            />
          )}
          <img
            key={`in-${step}`}
            className="pc-img is-in"
            src={photo.src}
            alt=""
            draggable={false}
          />
        </span>
        <span className="pc-caption" key={`${step}-${caption}`}>
          {caption}
        </span>
      </button>
    </Reveal>
  );
}

function Moments() {
  const [state, setState] = useState(initialState);
  const [tickerIndex, setTickerIndex] = useState(0);
  const turn = useRef(0);

  // Photos only ever move to a free photo, or swap between two cards, so no photo shows twice.
  const advance = useCallback((card) => {
    setState((s) => {
      const slots = [...s.slots];
      const prev = [...s.prev];
      const steps = [...s.steps];
      const shows = [...s.shows];
      const current = slots[card];

      let free = null;
      for (let k = 1; k < PHOTOS.length; k += 1) {
        const candidate = (current + k) % PHOTOS.length;
        if (!slots.includes(candidate)) {
          free = candidate;
          break;
        }
      }

      if (free !== null) {
        slots[card] = free;
        prev[card] = current;
        steps[card] += 1;
        shows[free] += 1;
      } else if (CARD_COUNT > 1) {
        const other = (card + 1) % CARD_COUNT;
        const a = slots[card];
        const b = slots[other];
        slots[card] = b;
        slots[other] = a;
        prev[card] = a;
        prev[other] = b;
        steps[card] += 1;
        steps[other] += 1;
        shows[a] += 1;
        shows[b] += 1;
      } else {
        steps[card] += 1;
        shows[current] += 1;
      }
      return { slots, prev, steps, shows };
    });
  }, []);

  const settle = useCallback((card) => {
    setState((s) => ({ ...s, prev: s.prev.map((value, i) => (i === card ? null : value)) }));
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      advance(turn.current % CARD_COUNT);
      turn.current += 1;
    }, ADVANCE_EVERY);
    return () => window.clearInterval(timer);
  }, [advance]);

  useEffect(() => {
    const timer = window.setInterval(() => setTickerIndex((i) => (i + 1) % TICKER.length), 2600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <Container fluid className="moments-section">
      <Container>
        <Reveal>
          <h2 className="project-heading">
            Life outside the <strong className="purple">IDE</strong>
          </h2>
        </Reveal>
        <Reveal delay={80} className="moments-ticker">
          <span className="handwritten">currently:</span>
          <span className="moments-ticker-text" key={tickerIndex}>
            {TICKER[tickerIndex]}
          </span>
        </Reveal>

        <div className="pc-grid">
          {state.slots.map((photoIndex, card) => (
            <PhotoCard
              key={CARDS[card].variant}
              card={card}
              photoIndex={photoIndex}
              prevIndex={state.prev[card]}
              step={state.steps[card]}
              shows={state.shows[photoIndex]}
              onAdvance={advance}
              onSettled={settle}
            />
          ))}
        </div>

        <p className="handwritten moments-hint">tap a card to change its photo ↑</p>
        {process.env.NODE_ENV !== "production" && USING_PLACEHOLDERS && (
          <p className="collage-dev-hint">
            Dev hint: drop photos or GIFs into src/Assets/Gallery and add their captions in
            src/data/photoCaptions.js, keyed by file name without the extension.
          </p>
        )}
      </Container>
    </Container>
  );
}

export default Moments;
