import { motion } from 'framer-motion';

/* ── Wave Section Divider ── */
export function WaveDivider({
  fill = '#FAFAF6',
  flip = false,
  className = '',
}: {
  fill?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`absolute left-0 right-0 overflow-hidden pointer-events-none ${className}`}
      style={{
        [flip ? 'top' : 'bottom']: 0,
        transform: flip ? 'rotate(180deg)' : undefined,
        lineHeight: 0,
      }}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        style={{ width: '100%', height: 'clamp(60px, 8vw, 120px)', display: 'block' }}
      >
        <path
          d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

/* ── Organic Blob behind images ── */
export function BlobShape({
  color = '#E3EAD8',
  size = 500,
  variant = 1,
  className = '',
  style = {},
}: {
  color?: string;
  size?: number;
  variant?: 1 | 2 | 3;
  className?: string;
  style?: React.CSSProperties;
}) {
  const paths: Record<number, string> = {
    1: 'M44.5,-76.3C57.3,-68.9,67.2,-56.2,74.7,-42.3C82.2,-28.4,87.3,-13.2,86.6,1.6C85.8,16.4,79.2,30.7,70.1,43.1C61,55.5,49.4,65.9,36.1,72.7C22.8,79.5,7.8,82.7,-6.9,81.1C-21.6,79.6,-36,73.3,-48.5,64.5C-61,55.7,-71.6,44.4,-77.8,31C-84,17.5,-85.8,1.8,-83.5,-13.1C-81.2,-28,-74.8,-42.1,-64.5,-52.1C-54.2,-62.1,-40,-68,-26.1,-74.7C-12.2,-81.3,1.4,-88.8,15.7,-88.3C30,-87.8,31.7,-83.7,44.5,-76.3Z',
    2: 'M39.5,-67.3C50.9,-60.1,59.8,-48.5,66.7,-35.7C73.6,-22.9,78.5,-8.8,78.2,5.5C77.9,19.8,72.4,34.3,63.5,46.2C54.6,58.1,42.3,67.4,28.6,73.3C14.9,79.2,-0.2,81.7,-14.9,78.9C-29.6,76.1,-43.9,68,-55.1,57C-66.3,46,-74.4,32.1,-78.6,16.8C-82.8,1.5,-83.1,-15.2,-77.3,-29.2C-71.5,-43.2,-59.6,-54.5,-46.1,-61C-32.6,-67.5,-17.5,-69.2,-1.3,-67C14.9,-64.8,28.1,-74.5,39.5,-67.3Z',
    3: 'M42.8,-73.5C55.3,-66.5,65.2,-54.2,72.3,-40.5C79.4,-26.8,83.7,-11.7,82.9,3.1C82.1,17.9,76.2,32.5,67.1,44.8C58,57.1,45.7,67.1,32,73.5C18.3,79.9,3.2,82.7,-11.4,80.5C-26,78.3,-40.1,71.1,-51.8,61C-63.5,50.9,-72.8,37.9,-78,23.2C-83.2,8.5,-84.3,-7.9,-79.8,-22.6C-75.3,-37.3,-65.2,-50.3,-52.3,-57.1C-39.4,-63.9,-23.8,-64.5,-8.7,-64.5C6.4,-64.5,30.3,-80.5,42.8,-73.5Z',
  };

  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      style={{ width: size, height: size, ...style }}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: 'easeOut' }}
    >
      <svg viewBox="-100 -100 200 200" style={{ width: '100%', height: '100%' }}>
        <path d={paths[variant]} fill={color} transform="scale(1.1)" />
      </svg>
    </motion.div>
  );
}

/* ── Dot Pattern ── */
export function DotPattern({
  color = '#D4DCC8',
  rows = 6,
  cols = 6,
  gap = 18,
  dotSize = 3,
  className = '',
  style = {},
}: {
  color?: string;
  rows?: number;
  cols?: number;
  gap?: number;
  dotSize?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const width = cols * gap;
  const height = rows * gap;
  return (
    <motion.svg
      className={`absolute pointer-events-none ${className}`}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={style}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => (
          <circle
            key={`${r}-${c}`}
            cx={c * gap + gap / 2}
            cy={r * gap + gap / 2}
            r={dotSize}
            fill={color}
            opacity={0.5}
          />
        )),
      )}
    </motion.svg>
  );
}

/* ── Botanical Leaf Line Art ── */
export function LeafDecoration({
  color = '#C8D6B8',
  size = 200,
  variant = 1,
  className = '',
  style = {},
}: {
  color?: string;
  size?: number;
  variant?: 1 | 2 | 3;
  className?: string;
  style?: React.CSSProperties;
}) {
  const leaves: Record<number, JSX.Element> = {
    1: (
      <g fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round">
        <path d="M50,180 Q50,100 80,50 Q95,25 100,10" />
        <path d="M50,180 Q55,140 70,110" />
        <path d="M70,110 Q50,105 30,115" />
        <path d="M70,110 Q85,100 95,85" />
        <path d="M65,130 Q45,128 25,138" />
        <path d="M65,130 Q80,122 90,108" />
        <path d="M58,150 Q40,150 22,160" />
        <path d="M58,150 Q75,145 85,132" />
        <path d="M80,80 Q60,80 42,92" />
        <path d="M80,80 Q95,72 105,55" />
        <path d="M88,60 Q70,62 55,72" />
        <path d="M88,60 Q100,50 108,35" />
      </g>
    ),
    2: (
      <g fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round">
        <path d="M100,190 Q100,120 90,60 Q85,30 95,5" />
        <path d="M90,60 Q60,55 35,70" />
        <path d="M90,60 Q115,50 140,60" />
        <path d="M95,90 Q65,85 40,100" />
        <path d="M95,90 Q120,82 145,90" />
        <path d="M97,120 Q70,118 45,130" />
        <path d="M97,120 Q125,115 148,125" />
        <path d="M99,150 Q75,148 55,158" />
        <path d="M99,150 Q122,146 140,155" />
      </g>
    ),
    3: (
      <g fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round">
        <path d="M30,180 C40,140 70,100 110,80 C130,70 150,65 170,30" />
        <path d="M80,120 Q60,110 40,115" />
        <path d="M80,120 Q95,108 110,100" />
        <path d="M110,100 Q95,95 80,98" />
        <path d="M110,100 Q125,90 138,78" />
        <path d="M55,145 Q38,140 22,148" />
        <path d="M55,145 Q68,135 80,128" />
        <path d="M135,75 Q120,72 108,78" />
        <path d="M135,75 Q148,62 155,48" />
      </g>
    ),
  };

  return (
    <motion.svg
      className={`absolute pointer-events-none ${className}`}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      style={style}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 0.6, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay: 0.4 }}
    >
      {leaves[variant]}
    </motion.svg>
  );
}

/* ── Floating Background Blob ── */
export function FloatingBlob({
  color = 'rgba(94,122,60,0.06)',
  size = 400,
  className = '',
  style = {},
}: {
  color?: string;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: '40% 60% 55% 45% / 50% 40% 60% 50%',
        background: color,
        filter: 'blur(40px)',
        ...style,
      }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2 }}
    />
  );
}

/* ── Circular Image Frame (like Tera products) ── */
export function CircleFrame({
  children,
  bgColor = '#E3EAD8',
  dotColor = '#D4DCC8',
  size = 320,
  showDots = true,
  className = '',
}: {
  children: React.ReactNode;
  bgColor?: string;
  dotColor?: string;
  size?: number;
  showDots?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      {/* Dot ring */}
      {showDots && (
        <svg
          className="absolute inset-0 pointer-events-none"
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
        >
          {Array.from({ length: 36 }).map((_, i) => {
            const angle = (i * 10 * Math.PI) / 180;
            const r = size / 2 - 8;
            const cx = size / 2 + r * Math.cos(angle);
            const cy = size / 2 + r * Math.sin(angle);
            return <circle key={i} cx={cx} cy={cy} r={2} fill={dotColor} opacity={0.4} />;
          })}
        </svg>
      )}
      {/* Background circle */}
      <div
        className="absolute rounded-full"
        style={{
          width: size * 0.88,
          height: size * 0.88,
          background: bgColor,
        }}
      />
      {/* Content */}
      <div
        className="relative rounded-full overflow-hidden"
        style={{
          width: size * 0.78,
          height: size * 0.78,
        }}
      >
        {children}
      </div>
    </div>
  );
}
