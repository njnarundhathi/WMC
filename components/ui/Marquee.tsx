export default function Marquee({
  words,
  bg = 'bg-brown-DEFAULT',
  textColor = 'text-cream',
  separator = '✦',
  speed = 'animate-marquee',
}: {
  words: string[]
  bg?: string
  textColor?: string
  separator?: string
  speed?: string
}) {
  const repeated = [...words, ...words, ...words, ...words]
  return (
    <div className={`w-full overflow-hidden py-4 ${bg}`}>
      <div className={`flex gap-0 whitespace-nowrap ${speed}`}>
        {repeated.map((w, i) => (
          <span key={i} className={`inline-flex items-center gap-5 px-5 font-sans font-bold text-sm tracking-widest uppercase ${textColor}`}>
            <span>{w}</span>
            <span className="opacity-40 text-xs">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
