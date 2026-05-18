const iconStyles = {
  beach: { bg: '#FFF2D7', stroke: '#EE9D4D' },
  river: { bg: '#EAF7FF', stroke: '#66A6CF' },
  hotel: { bg: '#FFF0F6', stroke: '#F978A8' },
  field: { bg: '#F0FAEA', stroke: '#79A96E' },
  mountain: { bg: '#F4ECFF', stroke: '#9F82C5' },
  map: { bg: '#FFF3F8', stroke: '#F978A8' },
  home: { bg: '#FFF3F8', stroke: '#DB6D9A' },
  plaza: { bg: '#F7EEFF', stroke: '#A584B3' },
  zone: { bg: '#EAF7FF', stroke: '#66A6CF' },
  academic: { bg: '#F4ECFF', stroke: '#8F78AA' },
  work: { bg: '#EEF3FF', stroke: '#6E8ED6' },
  spark: { bg: '#FFF6DF', stroke: '#F0A94F' },
  heart: { bg: '#FFF0F6', stroke: '#F978A8' },
  food: { bg: '#FFF2D7', stroke: '#EE9D4D' },
  dessert: { bg: '#FFF0F6', stroke: '#F978A8' },
  series: { bg: '#EFEAFB', stroke: '#8F78AA' },
  movie: { bg: '#EFEAFB', stroke: '#8F78AA' },
};

export default function SubcategoryIcon({ type }) {
  const style = iconStyles[type] || iconStyles.spark;

  return (
    <svg width="92" height="92" viewBox="0 0 92 92" fill="none" aria-hidden="true">
      <circle cx="46" cy="46" r="38" fill={style.bg} />
      <IconPath type={type} color={style.stroke} />
    </svg>
  );
}

function IconPath({ type, color }) {
  const common = {
    stroke: color,
    strokeWidth: 4,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  const icons = {
    beach: (
      <>
        <path d="M25 55c10-6 24-6 42 0" {...common} />
        <path d="M31 43c9-18 29-18 38 0M50 43v24" {...common} />
        <path d="M35 74h30" {...common} />
      </>
    ),
    river: (
      <>
        <path d="M27 26c9 7 22 7 31 0M30 43c11 8 24 8 35 0M25 61c13 9 29 9 42 0" {...common} />
      </>
    ),
    hotel: (
      <>
        <path d="M29 68V29h34v39M23 68h46" {...common} />
        <path d="M38 40h4M50 40h4M38 53h4M50 53h4" {...common} />
      </>
    ),
    field: (
      <>
        <path d="M23 66c14-17 32-17 46 0" {...common} />
        <path d="M31 58c8-9 22-9 30 0M46 30v24M35 37c5 2 8 5 11 11M57 37c-5 2-8 5-11 11" {...common} />
      </>
    ),
    mountain: (
      <>
        <path d="M20 66 39 34l13 20 8-12 14 24H20Z" {...common} />
        <path d="m39 34 4 13 9 7" {...common} />
      </>
    ),
    map: (
      <>
        <path d="m25 32 14-6 14 6 14-6v34l-14 6-14-6-14 6V32Z" {...common} />
        <path d="M39 26v34M53 32v34" {...common} />
      </>
    ),
    home: (
      <>
        <path d="M24 45 46 27l22 18M31 43v25h30V43" {...common} />
        <path d="M41 68V54h10v14" {...common} />
      </>
    ),
    plaza: (
      <>
        <path d="M24 66h44M30 58h32M34 58V38M46 58V38M58 58V38M30 38h32l-16-12-16 12Z" {...common} />
      </>
    ),
    zone: (
      <>
        <path d="M46 70s18-17 18-31a18 18 0 1 0-36 0c0 14 18 31 18 31Z" {...common} />
        <circle cx="46" cy="39" r="6" stroke={color} strokeWidth="4" />
      </>
    ),
    academic: (
      <>
        <path d="m23 39 23-12 23 12-23 12-23-12Z" {...common} />
        <path d="M33 46v12c8 7 18 7 26 0V46" {...common} />
      </>
    ),
    work: (
      <>
        <rect x="27" y="34" width="38" height="30" rx="5" {...common} />
        <path d="M38 34v-6h16v6M27 47h38" {...common} />
      </>
    ),
    spark: (
      <>
        <path d="M46 23 51 41l18 5-18 5-5 18-5-18-18-5 18-5 5-18Z" {...common} />
      </>
    ),
    heart: (
      <>
        <path d="M46 68S25 56 25 39c0-9 11-14 18-7l3 3 3-3c7-7 18-2 18 7 0 17-21 29-21 29Z" {...common} />
      </>
    ),
    food: (
      <>
        <path d="M31 26v40M25 26v17c0 8 12 8 12 0V26M59 27c-9 8-10 21-6 31h7v8" {...common} />
      </>
    ),
    dessert: (
      <>
        <path d="M29 55h34v12H29zM34 42h24a8 8 0 0 1 8 8v5H26v-5a8 8 0 0 1 8-8Z" {...common} />
        <path d="M46 28c5-7 14-2 11 6-2 6-11 5-11-6Z" {...common} />
      </>
    ),
    series: (
      <>
        <rect x="27" y="32" width="38" height="30" rx="5" {...common} />
        <path d="m38 26 8 6 8-6M39 48h14M34 70h24" {...common} />
      </>
    ),
    movie: (
      <>
        <rect x="27" y="37" width="38" height="27" rx="4" {...common} />
        <path d="m36 30 6 7M50 30l6 7M42 50h14" {...common} />
      </>
    ),
  };

  return icons[type] || icons.spark;
}
