// Drawn placeholders, used until a real photo path is provided
const TONES = [['#8E9B86', '#E6E0D4'], ['#B9A58C', '#DED8CC'], ['#7F8C92', '#E9E4DB'], ['#A88B72', '#E4DDD0'], ['#2F4A3E', '#D9D2C4'], ['#C2AA8A', '#EAE5DA']];
const BRASS = '#B48A4E';
const INK = '#3A342F';

const R = ({ x, y, w, h, f, r = 0 }) => <rect x={x} y={y} width={w} height={h} rx={r} fill={f} />;

const SCENES = {
  kitchen: (a) => (
    <>
      {[40, 122, 204, 286].map((x) => <R key={x} x={x} y={90} w={76} h={110} f={a} r={3} />)}
      <R x={30} y={286} w={340} h={14} f={INK} />
      {[43, 123, 203, 283].map((x) => <g key={x}><R x={x} y={300} w={74} h={110} f={a} /><R x={x + 25} y={318} w={24} h={3} f={BRASS} /></g>)}
      <R x={70} y={250} w={26} h={36} f={BRASS} r={8} />
      <circle cx="300" cy="268" r="18" fill="#8A9A7E" />
    </>
  ),
  living: (a) => (
    <>
      <R x={62} y={80} w={130} h={170} f="#EFE9DF" r={65} />
      <R x={230} y={130} w={110} h={140} f={a} r={4} />
      <circle cx="285" cy="185" r="28" fill={BRASS} />
      <R x={55} y={285} w={250} h={80} f={a} r={20} />
      <R x={40} y={330} w={280} h={70} f={a} r={14} />
      <R x={70} y={310} w={80} h={50} f="#EFE9DF" r={10} />
    </>
  ),
  bedroom: (a) => (
    <>
      <R x={150} y={70} w={100} h={75} f={a} r={4} />
      <R x={70} y={190} w={260} h={150} f={a} r={60} />
      <R x={50} y={320} w={300} h={70} f="#EFE9DF" r={10} />
      <R x={85} y={292} w={100} h={42} f="#FFFDF9" r={14} />
      <R x={215} y={292} w={100} h={42} f="#FFFDF9" r={14} />
      <R x={50} y={365} w={300} h={45} f={BRASS} r={8} />
    </>
  ),
  full: (a) => (
    <>
      <R x={45} y={100} w={150} h={310} f={a} r={75} />
      <R x={60} y={118} w={120} h={292} f="#EFE9DF" r={60} />
      <R x={235} y={180} w={130} h={230} f={a} r={4} />
      {[220, 270, 320].map((y) => <R key={y} x={245} y={y} w={110} h={4} f="#EFE9DF" />)}
      <R x={119} y={100} w={2} h={115} f={INK} />
      <circle cx="120" cy="235" r="24" fill={BRASS} />
      <R x={85} y={340} w={70} h={8} f={INK} />
      <R x={95} y={348} w={4} h={62} f={INK} />
      <R x={141} y={348} w={4} h={62} f={INK} />
    </>
  ),
};

export default function Media({ src, category = 'full', index = 0, label }) {
  const zoom = 'h-full w-full transition duration-700 group-hover:scale-105';
  if (src) return <img src={src} alt={label} loading="lazy" className={`${zoom} object-cover`} />;
  const [accent, wall] = TONES[index % TONES.length];
  return (
    <svg className={zoom} viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <R x={0} y={0} w={400} h={500} f={wall} />
      {(SCENES[category] ?? SCENES.full)(accent)}
      <R x={0} y={410} w={400} h={90} f="#C9B99F" />
    </svg>
  );
}
