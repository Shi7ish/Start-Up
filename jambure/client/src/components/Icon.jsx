const paths = {
  tooth: 'M7 3C4.5 3 3 5 3 8c0 2.5 1.3 4 2 6 .6 2 .8 7 2.6 7 2 0 1.6-6 4.4-6s2.4 6 4.4 6c1.8 0 2-5 2.6-7 .7-2 2-3.5 2-6 0-3-1.5-5-4-5-2 0-3 1-5 1S9 3 7 3Z',
  implant: 'M7 9C5 7 5 3 8 3c2 0 2 1 4 1s2-1 4-1c3 0 3 4 1 6ZM9 12h6M10 15h4M10 18h4M12 9v13',
  root: 'M7 3C4 3 3 6 4 10c1 3 2 11 4 11s1-7 4-7 2 7 4 7 3-8 4-11c1-4 0-7-3-7-2 0-3 1-5 1S9 3 7 3ZM12 7v4M10 9h4',
  sparkle: 'm10 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2ZM19 15v6M16 18h6',
  braces: 'M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 12h18M7 10v4M12 10v4M17 10v4',
  crown: 'm3 7 4 4 5-7 5 7 4-4-2 12H5Z',
  child: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM8 14c2 3 6 3 8 0M9 9h.01M15 9h.01',
  menu: 'M4 7h16M4 12h16M4 17h16',
};

export default function Icon({ name, className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name] ?? paths.tooth} />
    </svg>
  );
}
