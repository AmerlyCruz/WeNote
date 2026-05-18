const sharedProps = {
  width: 142,
  height: 124,
  viewBox: '0 0 142 124',
  fill: 'none',
  'aria-hidden': 'true',
};

export default function CategoryIllustration({ type }) {
  const illustrations = {
    plane: <Plane />,
    restaurant: <Restaurant />,
    cake: <Cake />,
    wishlist: <Wishlist />,
    movie: <Movie />,
    recipe: <Recipe />,
    trophy: <Trophy />,
    couple: <Couple />,
  };

  return illustrations[type] || illustrations.plane;
}

function Backdrop({ tone = '#F4ECFF' }) {
  return (
    <>
      <circle cx="71" cy="62" r="51" fill={tone} opacity="0.72" />
      <path d="M26 80c9.5 11.3 26.5 18.7 45.8 18.7 20.9 0 38.9-8.8 47.4-21.4" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity="0.62" />
    </>
  );
}

function Sparkles() {
  return (
    <g fill="#FF9BC2" opacity="0.72">
      <path d="M110 31h5v5h-5z" transform="rotate(45 112.5 33.5)" />
      <path d="M98 20h4v4h-4z" transform="rotate(45 100 22)" />
      <path d="M118 53h4v4h-4z" transform="rotate(45 120 55)" />
    </g>
  );
}

function Plane() {
  return (
    <svg {...sharedProps}>
      <Backdrop tone="#EEEAFD" />
      <path d="M19 76c26-7 53-17 91-38 5-2.7 10.6 1.6 8.1 6.9-11.8 25.6-31.5 38.9-55.2 45.8-6.3 1.8-13.1.6-18.4-3.2L19 76Z" fill="#F978A8" />
      <path d="m55 62-19-22 13-3 28 15-22 10Z" fill="#FFB6D6" />
      <path d="m70 81-9 27 13-3 17-29-21 5Z" fill="#EF6F9F" />
      <path d="M46 73h42" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.72" />
      <path d="M55 78h7M68 75h6M81 70h7" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M31 45c6 0 6-7 12-7s6 7 12 7" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.82" />
      <Sparkles />
    </svg>
  );
}

function Restaurant() {
  return (
    <svg {...sharedProps}>
      <Backdrop tone="#FFF0F6" />
      <circle cx="72" cy="65" r="28" fill="#FF9BC2" />
      <circle cx="72" cy="65" r="18" fill="#F978A8" />
      <path d="M72 76s-13-7.6-13-17.1c0-4.8 5.7-7.5 9.4-4.4L72 57.6l3.6-3.1c3.7-3.1 9.4-.4 9.4 4.4C85 68.4 72 76 72 76Z" fill="#fff" opacity="0.92" />
      <path d="M29 31v62M23 31v25c0 7 12 7 12 0V31M43 31v25c0 7-14 7-14 0" stroke="#B798BE" strokeWidth="5" strokeLinecap="round" />
      <path d="M113 32c-10 8-12 26-8 38h8v24" stroke="#B798BE" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <Sparkles />
    </svg>
  );
}

function Cake() {
  return (
    <svg {...sharedProps}>
      <Backdrop tone="#FFF3F2" />
      <path d="M37 78h73v14H37z" fill="#F978A8" />
      <path d="M42 55h64a9 9 0 0 1 9 9v14H33V64a9 9 0 0 1 9-9Z" fill="#FFD8E8" />
      <path d="M38 69h74" stroke="#F978A8" strokeWidth="7" />
      <path d="M48 53c3-18 17-27 39-23 16 3 25 15 25 25" fill="#FFEAF3" />
      <path d="M63 31c7-13 25-7 22 7-2 11-20 9-22-7Z" fill="#EF5D91" />
      <path d="M81 25c4-8 12-7 15 1" stroke="#7E9F84" strokeWidth="4" strokeLinecap="round" />
      <path d="M34 92h82" stroke="#DB6D9A" strokeWidth="4" strokeLinecap="round" />
      <Sparkles />
    </svg>
  );
}

function Wishlist() {
  return (
    <svg {...sharedProps}>
      <Backdrop tone="#F5EAFE" />
      <rect x="45" y="22" width="55" height="71" rx="4" fill="#FFB6D6" />
      <rect x="52" y="30" width="41" height="54" rx="3" fill="#FFF5FA" />
      <path d="M69 25a7 7 0 1 1 14 0" stroke="#A584B3" strokeWidth="5" strokeLinecap="round" />
      <rect x="61" y="19" width="30" height="15" rx="4" fill="#A584B3" />
      <path d="m58 48 5 5 9-11M58 64l5 5 9-11M58 80l5 5 9-11" stroke="#F978A8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M78 49h23M78 65h17M78 81h24" stroke="#F3A7C4" strokeWidth="3" strokeLinecap="round" />
      <rect x="22" y="72" width="29" height="25" rx="3" fill="#CFA5E6" />
      <rect x="101" y="72" width="29" height="25" rx="3" fill="#F978A8" />
      <path d="M20 72h33M99 72h33M36 66v31M116 66v31" stroke="#B789CF" strokeWidth="4" strokeLinecap="round" />
      <path d="M36 66c-13-17-27 1 0 6 27-5 13-23 0-6ZM116 66c-13-17-27 1 0 6 27-5 13-23 0-6Z" fill="#E3BFF0" />
    </svg>
  );
}

function Movie() {
  return (
    <svg {...sharedProps}>
      <Backdrop tone="#EFEAFB" />
      <rect x="31" y="52" width="77" height="43" rx="5" fill="#8F78AA" />
      <path d="M33 48 101 30l6 19-68 18-6-19Z" fill="#A58ABC" />
      <path d="m43 45 12 10M62 40l12 10M82 34l12 10" stroke="#fff" strokeWidth="5" />
      <path d="M56 76h34" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <path d="m80 66 12 10-12 10V66Z" fill="#fff" />
      <path d="M109 77c8-11 21 1 11 11l-11 10-11-10c-10-10 3-22 11-11Z" fill="#FF7EAF" />
      <Sparkles />
    </svg>
  );
}

function Recipe() {
  return (
    <svg {...sharedProps}>
      <Backdrop tone="#FFF0F7" />
      <rect x="38" y="58" width="68" height="39" rx="11" fill="#F978A8" />
      <path d="M43 62h58" stroke="#FFD8EB" strokeWidth="7" strokeLinecap="round" />
      <path d="M72 85s-13-7.2-13-16c0-4.5 5.5-7 9-4.1l4 3.3 4-3.3c3.5-2.9 9-.4 9 4.1 0 8.8-13 16-13 16Z" fill="#fff" opacity="0.92" />
      <path d="M83 53c7-17 19-24 23-20 4 4-4 17-21 25" fill="#A084AD" />
      <path d="M34 52c0-8 8-8 11-4 5-12 22-6 19 6" stroke="#FF9BC2" strokeWidth="7" strokeLinecap="round" />
      <Sparkles />
    </svg>
  );
}

function Trophy() {
  return (
    <svg {...sharedProps}>
      <Backdrop tone="#FFF6DF" />
      <path d="M51 31h42v24c0 17-10 29-21 29S51 72 51 55V31Z" fill="#FFC45F" />
      <path d="M51 39H33c0 22 10 33 26 33M93 39h18c0 22-10 33-26 33" stroke="#F0A94F" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M72 45l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1 5-10Z" fill="#fff" opacity="0.9" />
      <path d="M72 84v16M54 101h36M47 109h50" stroke="#F0A94F" strokeWidth="7" strokeLinecap="round" />
      <Sparkles />
    </svg>
  );
}

function Couple() {
  return (
    <svg {...sharedProps}>
      <Backdrop tone="#FFF0F5" />
      <path d="M39 99c3-20 14-31 29-31s26 11 29 31H39Z" fill="#9DB4E8" />
      <path d="M76 99c3-18 14-30 28-30s24 12 27 30H76Z" fill="#F3A7C4" />
      <circle cx="63" cy="52" r="19" fill="#FFD4C9" />
      <circle cx="102" cy="54" r="19" fill="#FFD4C9" />
      <path d="M47 54c-5-24 17-33 33-20 3 9-4 20-18 21-6 0-10 1-15-1Z" fill="#4D4652" />
      <path d="M103 34c22 5 24 30 18 48-13 1-25-8-29-21-2-9 0-21 11-27Z" fill="#4D4652" />
      <path d="M66 63c5 5 13 5 18 0M99 64c5 5 12 5 17 0" stroke="#B9687E" strokeWidth="3" strokeLinecap="round" />
      <path d="M80 27c7-10 23 1 13 12L80 51 67 39c-10-11 6-22 13-12Z" fill="#FF7EAF" />
    </svg>
  );
}
