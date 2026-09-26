import { useRef, useState, type FocusEvent, type PointerEvent, type ReactNode } from "react";
import { stagger } from "./stagger";

type Corner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

type CardProps = {
  label: string;
  /** Where the card sits in the grid, which decides the direction it grows in. */
  corner: Corner;
  /** Position in the page's entrance animation. */
  order: number;
  details: ReactNode[];
  title?: ReactNode;
  icon?: ReactNode;
  /** Opens on hover or tap and grows to make room for its details. */
  expandable?: boolean;
};

const Card = ({ label, corner, order, details, title = label, icon, expandable = false }: CardProps) => {
  const [expanded, setExpanded] = useState(false);
  const open = !expandable || expanded;
  const pointerType = useRef("mouse");

  const handlePointer = (event: PointerEvent, entering: boolean) => {
    if (expandable && event.pointerType === "mouse") setExpanded(entering);
  };

  // A mouse opens the card on hover; touch has no hover, so a tap opens it instead.
  const handleClick = () => {
    if (expandable && pointerType.current !== "mouse") setExpanded((isExpanded) => !isExpanded);
  };

  const handleFocus = (event: FocusEvent<HTMLElement>) => {
    if (expandable && event.target.matches(":focus-visible")) setExpanded(true);
  };

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
  };

  const className = [
    "card-slot",
    `card-slot--${corner}`,
    expandable && "card-slot--expandable",
    open && "is-open",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article
      className={className}
      style={stagger(order)}
      aria-label={label}
      tabIndex={expandable ? 0 : undefined}
      onPointerDown={(event) => {
        pointerType.current = event.pointerType;
      }}
      onPointerEnter={(event) => handlePointer(event, true)}
      onPointerLeave={(event) => handlePointer(event, false)}
      onClick={handleClick}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      <div className="card">
        <div className="card__top">
          {icon}
          {!expandable && <span className="card__caption">{label}</span>}
        </div>
        {expandable && <div className="card__title">{title}</div>}
        <div className="card__details">
          {details.map((line, index) => (
            <div key={index} style={stagger(index)}>
              {line}
            </div>
          ))}
        </div>
      </div>
    </article>
  );
};

export default Card;
