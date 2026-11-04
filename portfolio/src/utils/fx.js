export const fireConfetti = (count = 60) => {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("fx-confetti", { detail: { count } }));
};
