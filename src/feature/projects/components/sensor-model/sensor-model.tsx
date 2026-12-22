import { CSSProperties, ReactNode } from "react";

/** A rounded rectangle seen from above, measured from the back corner of the case. */
interface Shape {
  x: number;
  y: number;
  width: number;
  height: number;
  rx: number;
}

const inset = ({ x, y, width, height, rx }: Shape, by: number): Shape => ({
  x: x + by,
  y: y + by,
  width: width - by * 2,
  height: height - by * 2,
  rx: Math.max(1, rx - by),
});

const outline: Shape = { x: 0, y: 0, width: 112, height: 188, rx: 10 };
const powerBank: Shape = { x: 11, y: 11, width: 90, height: 166, rx: 6 };
const display: Shape = { x: 37, y: 21, width: 38, height: 22, rx: 4 };
const button: Shape = { x: 18, y: 84, width: 19, height: 19, rx: 3 };
const oxocard: Shape = { x: 51, y: 68, width: 43, height: 64, rx: 6 };

/** The openings in the lid, slightly larger than the parts that show through them. */
const openings = [display, button, oxocard].map((part) => inset(part, -2));

/** Lid: where it sits, how tall its walls are, and how thick its top is. */
const LID = { z: 16, height: 26, plate: 4 };

/** Lays flat artwork onto the horizontal plane at height `z`. */
const onPlane = (z: number) => `matrix(1 0.5 -1 0.5 0 ${-z})`;

interface SlabProps {
  shape: Shape;
  /** Height of the underside. */
  z: number;
  height: number;
  side: string;
  top: string;
  edge: string;
  /** Painted onto the top. */
  children?: ReactNode;
}

/** A flat box with rounded corners: its underside, the walls, and its top. */
function Slab({ shape, z, height, side, top, edge, children }: SlabProps) {
  // The outermost points of the two rounded corners that face sideways.
  const cut = shape.rx * (1 - Math.SQRT1_2);
  const [leftX, leftY] = [shape.x + cut, shape.y + shape.height - cut];
  const [rightX, rightY] = [shape.x + shape.width - cut, shape.y + cut];
  const left = { x: leftX - leftY, y: (leftX + leftY) / 2 };
  const right = { x: rightX - rightY, y: (rightX + rightY) / 2 };
  const high = z + height;

  return (
    <>
      <rect {...shape} transform={onPlane(z)} fill={side} />
      <polygon
        points={`${left.x},${left.y - high} ${right.x},${right.y - high} ${right.x},${right.y - z} ${left.x},${left.y - z}`}
        fill={side}
      />
      <g transform={onPlane(high)}>
        <rect {...shape} fill={top} />
        <rect {...inset(shape, 0.6)} fill="none" stroke={edge} strokeWidth="1.2" />
        {children}
      </g>
    </>
  );
}

function Part({ open = 0, children }: { open?: number; children: ReactNode }) {
  return (
    <g className="sensor-part" style={{ "--open": `${-open}px` } as CSSProperties}>
      {children}
    </g>
  );
}

function BackCover() {
  const floor = inset(outline, 7);

  return (
    <Slab
      shape={outline}
      z={0}
      height={16}
      side="url(#sensor-wall)"
      top="url(#sensor-case)"
      edge="rgb(255 255 255 / 0.16)"
    >
      <rect {...floor} fill="#060708" />
      {/* The floor lies lower than the rim, so its two far walls stay visible. */}
      <rect
        {...floor}
        x={floor.x + 6}
        y={floor.y + 6}
        width={floor.width - 6}
        height={floor.height - 6}
        fill="#17191c"
      />
    </Slab>
  );
}

/** The power bank with its battery display, and the parts mounted on it. */
function Electronics() {
  const top = 26;

  return (
    <>
      <g className="sensor-cable" transform="translate(0 44)">
        <path
          d="M60 -42 C98 -62 146 -58 140 -30 C135 -7 102 0 84 -11"
          stroke="#a7adb6"
          strokeWidth="6"
        />
        <path
          d="M60 -43 C98 -63 146 -59 140 -31 C135 -8 102 -1 84 -12"
          stroke="#eef0f3"
          strokeWidth="4"
        />
        <path
          d="M60 -44 C98 -64 146 -60 140 -32 C135 -9 102 -2 84 -13"
          stroke="#ffffff"
          strokeWidth="1.4"
        />
      </g>
      <Slab
        shape={powerBank}
        z={6}
        height={top - 6}
        side="url(#sensor-bank-wall)"
        top="url(#sensor-bank)"
        edge="rgb(255 255 255 / 0.75)"
      >
        {/* Contact shadows of the parts mounted on top. */}
        {[display, button, oxocard].map((part) => (
          <rect key={part.x} {...inset(part, -2.5)} fill="#000000" opacity="0.22" />
        ))}
      </Slab>
      <Slab
        shape={display}
        z={top}
        height={15}
        side="#0a0b0c"
        top="url(#sensor-black)"
        edge="rgb(255 255 255 / 0.22)"
      >
        {[46, 58].map((x) => (
          <g key={x}>
            <rect x={x} y="25.5" width="8" height="13" rx="2.5" className="sensor-glow" />
            <rect x={x} y="25.5" width="8" height="13" rx="2.5" className="sensor-digit" />
          </g>
        ))}
      </Slab>
      <Slab
        shape={button}
        z={top}
        height={15}
        side="url(#sensor-bank-wall)"
        top="#ffffff"
        edge="#cfd5dc"
      >
        <circle cx={button.x + 9.5} cy={button.y + 9.5} r="6" fill="url(#sensor-bank)" />
      </Slab>
      <Slab
        shape={oxocard}
        z={top}
        height={15}
        side="#0a0b0c"
        top="url(#sensor-black)"
        edge="rgb(255 255 255 / 0.22)"
      >
        <rect
          x={oxocard.x + 5}
          y={oxocard.y + 6}
          width="33"
          height="31"
          rx="2"
          fill="url(#sensor-glass)"
        />
        <circle
          cx={oxocard.x + 21.5}
          cy={oxocard.y + 50}
          r="8.5"
          fill="#24272b"
          stroke="#565b63"
          strokeWidth="0.8"
        />
        <circle
          cx={oxocard.x + 21.5}
          cy={oxocard.y + 50}
          r="3.6"
          fill="#0c0d0f"
          stroke="#3a3e45"
          strokeWidth="0.6"
        />
      </Slab>
    </>
  );
}

/** The walls inside the lid. Drawn before the electronics, which stand in front of them. */
function LidInside() {
  return (
    <>
      <mask
        id="sensor-inside"
        maskUnits="userSpaceOnUse"
        x="-204"
        y="-160"
        width="350"
        height="330"
      >
        <rect x="-204" y="-160" width="350" height="330" fill="#ffffff" />
        <rect {...inset(outline, 5)} transform={onPlane(LID.z)} fill="#000000" />
      </mask>
      <g mask="url(#sensor-inside)">
        {openings.map((opening) => (
          <rect
            key={opening.x}
            {...opening}
            transform={onPlane(LID.z + LID.height - LID.plate)}
            fill="#08090a"
          />
        ))}
      </g>
    </>
  );
}

/** Hollow, with real openings: whatever lies underneath shows through them. */
function Lid() {
  const high = LID.z + LID.height;

  return (
    <>
      <clipPath id="sensor-under-plate">
        {openings.map((opening) => (
          <rect key={opening.x} {...opening} transform={onPlane(high - LID.plate)} />
        ))}
      </clipPath>
      <mask
        id="sensor-openings"
        maskUnits="userSpaceOnUse"
        x="-204"
        y="-160"
        width="350"
        height="330"
      >
        <rect x="-204" y="-160" width="350" height="330" fill="#ffffff" />
        <g clipPath="url(#sensor-under-plate)">
          {openings.map((opening) => (
            <rect key={opening.x} {...opening} transform={onPlane(high)} fill="#000000" />
          ))}
        </g>
      </mask>
      <g mask="url(#sensor-openings)">
        <Slab
          shape={outline}
          z={LID.z}
          height={LID.height}
          side="url(#sensor-wall)"
          top="url(#sensor-case)"
          edge="rgb(255 255 255 / 0.2)"
        >
          {/* The cut edges, seen where the opening does not go straight through. */}
          {openings.map((opening) => (
            <rect
              key={opening.x}
              {...opening}
              fill="#050506"
              stroke="rgb(255 255 255 / 0.2)"
              strokeWidth="1"
            />
          ))}
        </Slab>
      </g>
    </>
  );
}

/** Every gradient of the drawing. Walls are lit from the left, tops from the back. */
function Materials() {
  return (
    <defs>
      <linearGradient
        id="sensor-wall"
        gradientUnits="userSpaceOnUse"
        x1="-188"
        x2="112"
        y1="0"
        y2="0"
      >
        <stop offset="0" stopColor="#15171a" />
        <stop offset="0.3" stopColor="#2a2d32" />
        <stop offset="0.365" stopColor="#545960" />
        <stop offset="0.42" stopColor="#191b1e" />
        <stop offset="1" stopColor="#0a0b0c" />
      </linearGradient>
      <linearGradient id="sensor-case" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#50555c" />
        <stop offset="0.4" stopColor="#303338" />
        <stop offset="1" stopColor="#1d1f22" />
      </linearGradient>
      <linearGradient
        id="sensor-bank-wall"
        gradientUnits="userSpaceOnUse"
        x1="-168"
        x2="92"
        y1="0"
        y2="0"
      >
        <stop offset="0" stopColor="#9ea5af" />
        <stop offset="0.32" stopColor="#c6cbd2" />
        <stop offset="0.375" stopColor="#eceef1" />
        <stop offset="0.43" stopColor="#8b929c" />
        <stop offset="1" stopColor="#626973" />
      </linearGradient>
      <linearGradient id="sensor-bank" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#f6f7f9" />
        <stop offset="1" stopColor="#bcc2ca" />
      </linearGradient>
      <linearGradient id="sensor-black" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#0b0c0e" />
        <stop offset="1" stopColor="#1d1f23" />
      </linearGradient>
      <linearGradient id="sensor-glass" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#59616c" />
        <stop offset="0.48" stopColor="#23272d" />
        <stop offset="0.5" stopColor="#121417" />
        <stop offset="1" stopColor="#1a1d21" />
      </linearGradient>
      <radialGradient id="sensor-shadow">
        <stop offset="0" stopColor="#000000" stopOpacity="0.5" />
        <stop offset="0.6" stopColor="#000000" stopOpacity="0.22" />
        <stop offset="1" stopColor="#000000" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/** The sensor, put together from its back cover, the power bank with electronics, and the lid. */
export function SensorModel({ background }: { background: string }) {
  return (
    <div className="screen-stage relative aspect-16/9" style={{ background }}>
      <svg
        role="img"
        aria-label="The air quality sensor: a black case with openings for the battery display, a white button and the Oxocard Connect, and a white USB cable"
        viewBox="-204 -88 350 250"
        className="absolute inset-[4%] h-[92%] w-[92%] overflow-visible"
      >
        <Materials />
        <ellipse cx="-34" cy="88" rx="168" ry="78" fill="url(#sensor-shadow)" />
        <Part>
          <BackCover />
        </Part>
        <Part open={54}>
          <LidInside />
        </Part>
        <Part open={22}>
          <Electronics />
        </Part>
        <Part open={54}>
          <Lid />
        </Part>
      </svg>
    </div>
  );
}
