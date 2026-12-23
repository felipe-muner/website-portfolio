import { Fragment, type CSSProperties } from "react";

/** Allows CSS custom properties in `style`. */
export type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** Words that can move one by one. Each word sits in a clip box and knows its place as --i. */
export function Split({ children }: { children: string }) {
  return children.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="w"><span style={{ "--i": i } as Vars}>{word}</span></span>
    </Fragment>
  ));
}
