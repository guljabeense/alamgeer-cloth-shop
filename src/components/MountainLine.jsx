// A Karakoram-style ridge line, a nod to the mountains around Gilgit.
export default function MountainLine({ className = '' }) {
  return (
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path
        d="M0 120 L0 92 L90 70 L160 84 L250 38 L300 58 L360 22 L420 60 L480 46 L560 80 L640 30 L700 52 L760 8 L830 56 L900 40 L980 74 L1060 44 L1130 66 L1200 54 L1200 120 Z"
        fill="currentColor"
      />
      <path
        d="M250 38 L268 52 L285 47 M360 22 L380 40 L398 34 M760 8 L782 30 L800 24 M640 30 L660 44"
        fill="none"
        stroke="var(--color-gold)"
        strokeWidth="1.5"
        opacity="0.7"
      />
    </svg>
  )
}
