import React, { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "../fx/Reveal";
import meImg from "../../Assets/myImg.jpeg";
import { photoCaptions } from "../../data/photoCaptions";
import { advanceSlots, initialSlots } from "../../utils/slots";

const FALLBACK_PHOTOS = [{ src: meImg, captions: ["At work"] }];
const MAX_CARDS = 3;
const ADVANCE_EVERY = 3200;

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
const PHOTOS = GALLERY.length ? GALLERY : FALLBACK_PHOTOS;
const CARD_COUNT = Math.min(MAX_CARDS, PHOTOS.length);
const pad = (n) => String(n).padStart(2, "0");

function PhotoCard({ card, photoIndex, prevIndex, step, shows, onAdvance, onSettled }) {
  const photo = PHOTOS[photoIndex];
  const caption = photo.captions.length ? photo.captions[shows % photo.captions.length] : "";

  return (
    <Reveal as="figure" className="photo" delay={card * 100}>
      <button
        type="button"
        className="photo-frame"
        onClick={() => onAdvance(card)}
        aria-label={`Photo ${card + 1}. Show another photo.`}
      >
        {prevIndex !== null && (
          <img
            key={`out-${step}`}
            className="photo-img is-out"
            src={PHOTOS[prevIndex].src}
            alt=""
            draggable={false}
            onAnimationEnd={() => onSettled(card)}
          />
        )}
        <img
          key={`in-${step}`}
          className="photo-img is-in"
          src={photo.src}
          alt=""
          draggable={false}
        />
      </button>
      <figcaption>
        <span className="photo-caption" key={`${step}-${caption}`}>
          {caption}
        </span>
        <span className="photo-count">
          {pad(photoIndex + 1)} / {pad(PHOTOS.length)}
        </span>
      </figcaption>
    </Reveal>
  );
}

function Moments() {
  const [state, setState] = useState(() => initialSlots(PHOTOS.length, CARD_COUNT));
  const paused = useRef(false);
  const turn = useRef(0);

  const advance = useCallback((card) => {
    setState((s) => advanceSlots(s, card, PHOTOS.length));
  }, []);

  const settle = useCallback((card) => {
    setState((s) => ({ ...s, prev: s.prev.map((value, i) => (i === card ? null : value)) }));
  }, []);

  useEffect(() => {
    const reduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || PHOTOS.length < 2) return undefined;

    const timer = window.setInterval(() => {
      if (paused.current) return;
      advance(turn.current % CARD_COUNT);
      turn.current += 1;
    }, ADVANCE_EVERY);
    return () => window.clearInterval(timer);
  }, [advance]);

  const pause = (value) => () => {
    paused.current = value;
  };

  return (
    <div
      className="photos"
      onPointerEnter={pause(true)}
      onPointerLeave={pause(false)}
      onFocus={pause(true)}
      onBlur={pause(false)}
    >
      {state.slots.map((photoIndex, card) => (
        <PhotoCard
          key={card}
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
  );
}

export default Moments;
