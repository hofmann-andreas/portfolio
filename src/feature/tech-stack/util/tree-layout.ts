import { technologies, Technology } from "../data/tech-stack-data";

export interface Point {
  x: number;
  y: number;
  z: number;
}

export interface TreeNode extends Technology {
  /** Steps above the roots. */
  level: number;
  /** Direction around the trunk in radians, 0 facing the viewer. */
  angle: number;
  position: Point;
}

export interface TreeEdge {
  id: string;
  to: string;
  /** Null for the roots, which grow out of the trunk's base. */
  from: string | null;
}

/** Distance from the trunk and height per level. The widest level has radius 1, the tree height 1. */
const RADIUS = [0.56, 0.8, 1];
const HEIGHT = [0.2, 0.56, 0.9];

const byLabel = new Map(technologies.map((technology) => [technology.label, technology]));
const childrenOf = (label: string) => technologies.filter(({ buildsOn }) => buildsOn[0] === label);

function build(): TreeNode[] {
  const nodes: TreeNode[] = [];
  const isLeaf = ({ label }: Technology) => childrenOf(label).length === 0;
  const step = (2 * Math.PI) / technologies.filter(isLeaf).length;
  let leaves = 0;

  // Every leaf gets an equal slice of the circle; a parent sits in the middle of its children.
  const place = (technology: Technology, level: number): number => {
    const children = childrenOf(technology.label).map((child) => place(child, level + 1));
    // Neighbouring leaves alternate in height, so their labels don't collide.
    const stagger = children.length === 0 ? (leaves % 2 ? 0.055 : -0.055) : 0;
    const angle = children.length
      ? (children[0] + children[children.length - 1]) / 2
      : leaves++ * step;

    nodes.push({
      ...technology,
      level,
      angle,
      position: {
        x: RADIUS[level] * Math.sin(angle),
        y: HEIGHT[level] + stagger,
        z: RADIUS[level] * Math.cos(angle),
      },
    });
    return angle;
  };

  technologies
    .filter(({ buildsOn }) => buildsOn.length === 0)
    .forEach((technology) => place(technology, 0));
  return nodes;
}

export const treeNodes = build();

export const treeEdges: TreeEdge[] = treeNodes.flatMap(({ label, buildsOn }) =>
  (buildsOn.length ? buildsOn : [null]).map((from) => ({ id: `${from}-${label}`, from, to: label }))
);

/** Everything a technology stands on, down to the roots, closest first. */
export function foundationsOf(label: string): string[] {
  const direct = byLabel.get(label)?.buildsOn ?? [];
  return [...new Set([...direct, ...direct.flatMap(foundationsOf)])];
}

/** What builds directly on a technology. */
export function carriedBy(label: string): string[] {
  return technologies.filter(({ buildsOn }) => buildsOn.includes(label)).map((t) => t.label);
}
