export function HeroArt() {
  return (
    <div className="hero-art" aria-label="Study, health and growth illustration">
      <svg viewBox="0 0 260 190" role="img">
        <circle cx="130" cy="93" r="83" fill="#ffffff" opacity=".12" />
        <rect x="28" y="111" width="204" height="12" rx="6" fill="#172b62" opacity=".5" />
        <rect x="48" y="65" width="75" height="48" rx="7" fill="#fff" />
        <rect x="55" y="72" width="61" height="34" rx="3" fill="#dce5ff" />
        <path
          d="M64 96l13-12 10 8 12-13 10 11"
          fill="none"
          stroke="#6175dc"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <rect x="142" y="79" width="54" height="34" rx="5" fill="#f7c56b" />
        <path
          d="M151 88h36M151 96h27M151 104h19"
          stroke="#9a6426"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="167" cy="49" r="17" fill="#ffc99c" />
        <path
          d="M151 46q4-22 25-11l7 13-8-4-5-8q-7 11-19 10"
          fill="#26324f"
        />
        <path d="M148 69q19-13 38 1l9 35h-57z" fill="#75d4b0" />
        <path
          d="M157 106l-5 25M181 106l8 25"
          stroke="#ffc99c"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M43 48l7-12 7 12M209 50l7-12 7 12"
          stroke="#ffd37c"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function CategoryArt({ id }) {
  switch (id) {
    case 'study':
      return (
        <svg viewBox="0 0 80 80">
          <rect x="13" y="15" width="54" height="49" rx="7" fill="#6478e8" />
          <rect x="20" y="22" width="40" height="35" rx="3" fill="#fff" />
          <path
            d="M27 32h26M27 40h21M27 48h15"
            stroke="#8c9af0"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M12 65h56" stroke="#3d50b5" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'placement':
      return (
        <svg viewBox="0 0 80 80">
          <rect x="12" y="18" width="56" height="38" rx="5" fill="#27a982" />
          <rect x="17" y="23" width="46" height="27" rx="2" fill="#eafff7" />
          <path
            d="M27 34l7 6-7 6M39 46h13"
            stroke="#168665"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M7 62h66" stroke="#168665" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'health':
      return (
        <svg viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="27" fill="#f4a65d" />
          <path
            d="M40 23v34M23 40h34"
            stroke="#fff"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M20 17l7 7M60 17l-7 7M20 63l7-7M60 63l-7-7"
            stroke="#d77b32"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'communication':
      return (
        <svg viewBox="0 0 80 80">
          <path
            d="M13 19q0-6 7-6h40q7 0 7 7v25q0 7-7 7H39L24 65v-13h-4q-7 0-7-7z"
            fill="#dc6b9b"
          />
          <path
            d="M25 28h30M25 37h23"
            stroke="#fff"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="57" cy="58" r="10" fill="#f5b4cf" />
          <path
            d="M53 58l3 3 6-7"
            fill="none"
            stroke="#a43c6b"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'personal':
      return (
        <svg viewBox="0 0 80 80">
          <rect x="13" y="22" width="54" height="36" rx="7" fill="#8a69d8" />
          <path
            d="M24 22v-7h32v7"
            fill="none"
            stroke="#6c4ab9"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path d="M33 32l17 8-17 8z" fill="#fff" />
          <circle cx="63" cy="18" r="7" fill="#f4bd61" />
        </svg>
      );
    default:
      return null;
  }
}
