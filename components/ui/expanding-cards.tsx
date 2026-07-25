"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface CardItem {
  id: string | number;
  title: string;
  description: string;
  /** Omit for worlds without real photography yet — renders a branded
   * placeholder (noise + primary + serif initial) instead of a fake photo. */
  imgSrc?: string;
  icon: React.ReactNode;
  linkHref: string;
}

interface ExpandingCardsProps extends React.HTMLAttributes<HTMLUListElement> {
  items: CardItem[];
  defaultActiveIndex?: number;
  /** When provided, clicking a card's "Dive deeper" link calls this instead
   * of navigating (used to intercept locked destinations in place). */
  onItemLinkClick?: (item: CardItem, event: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const ExpandingCards = React.forwardRef<HTMLUListElement, ExpandingCardsProps>(
  ({ className, items, defaultActiveIndex = 0, onItemLinkClick, ...props }, ref) => {
    const [activeIndex, setActiveIndex] = React.useState<number | null>(defaultActiveIndex);

    const [isDesktop, setIsDesktop] = React.useState(false);

    React.useEffect(() => {
      const handleResize = () => {
        setIsDesktop(window.innerWidth >= 768);
      };
      handleResize();
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, []);

    const gridStyle = React.useMemo(() => {
      if (activeIndex === null) return {};

      if (isDesktop) {
        const columns = items.map((_, index) => (index === activeIndex ? "5fr" : "1fr")).join(" ");
        return { gridTemplateColumns: columns };
      } else {
        const rows = items.map((_, index) => (index === activeIndex ? "5fr" : "1fr")).join(" ");
        return { gridTemplateRows: rows };
      }
    }, [activeIndex, items, isDesktop]);

    const handleInteraction = (index: number) => {
      setActiveIndex(index);
    };

    return (
      <ul
        className={cn(
          "w-full max-w-6xl gap-2",
          "grid",
          "h-[600px] md:h-[500px]",
          "transition-[grid-template-columns,grid-template-rows] duration-500 ease-out",
          className
        )}
        style={{
          ...gridStyle,
          ...(isDesktop ? { gridTemplateRows: "1fr" } : { gridTemplateColumns: "1fr" }),
        }}
        ref={ref}
        {...props}
      >
        {items.map((item, index) => (
          <li
            key={item.id}
            className={cn(
              "group relative cursor-pointer overflow-hidden rounded-lg border border-border-subtle bg-surface text-foreground shadow-sm",
              "md:min-w-[80px]",
              "min-h-0 min-w-0"
            )}
            onMouseEnter={() => handleInteraction(index)}
            onFocus={() => handleInteraction(index)}
            onClick={() => handleInteraction(index)}
            tabIndex={0}
            data-active={activeIndex === index}
          >
            {item.imgSrc ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element -- external photo URL */}
                <img
                  src={item.imgSrc}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full scale-110 object-cover grayscale transition-all duration-300 ease-out group-data-[active=true]:scale-100 group-data-[active=true]:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              </>
            ) : (
              <div className="absolute inset-0">
                <div className="noise relative h-full w-full bg-primary">
                  <span className="absolute inset-3 border border-primary-foreground/25" aria-hidden />
                  <span className="font-serif absolute -top-3 left-4 text-[5rem] leading-none text-primary-foreground/90 italic sm:text-[6rem]">
                    {item.title.charAt(0)}
                  </span>
                </div>
              </div>
            )}

            <article className="absolute inset-0 flex flex-col justify-end gap-2 p-4">
              <h3 className="hidden origin-left rotate-90 text-sm font-light tracking-wider text-white/80 uppercase opacity-100 transition-all duration-300 ease-out group-data-[active=true]:opacity-0 md:block">
                {item.title}
              </h3>

              <div className="text-white/90 opacity-0 transition-all duration-300 ease-out delay-75 group-data-[active=true]:opacity-100">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-white opacity-0 transition-all duration-300 ease-out delay-150 group-data-[active=true]:opacity-100">
                {item.title}
              </h3>

              <p className="w-full max-w-xs text-sm text-white/80 opacity-0 transition-all duration-300 ease-out delay-225 group-data-[active=true]:opacity-100">
                {item.description}
              </p>

              <Link
                href={item.linkHref}
                onClick={(e) => {
                  e.stopPropagation();
                  if (onItemLinkClick) {
                    e.preventDefault();
                    onItemLinkClick(item, e);
                  }
                }}
                tabIndex={activeIndex === index ? 0 : -1}
                className="group/dive inline-flex w-fit items-center gap-1.5 text-sm font-medium text-white opacity-0 transition-all duration-300 ease-out delay-300 group-data-[active=true]:opacity-100"
              >
                <span className="relative">
                  Dive deeper
                  <span
                    aria-hidden
                    className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover/dive:scale-x-100 motion-reduce:transition-none"
                  />
                </span>
                <svg
                  aria-hidden
                  viewBox="0 0 16 16"
                  className="h-4 w-4 overflow-visible opacity-50 transition-opacity duration-300 ease-out group-hover/dive:opacity-100 motion-reduce:transition-none"
                >
                  <path
                    d="M4 12 L12 4 M6 4 H12 V10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength={1}
                    strokeDasharray={1}
                    className="[stroke-dashoffset:1] transition-[stroke-dashoffset] duration-300 ease-out group-hover/dive:[stroke-dashoffset:0] motion-reduce:transition-none"
                  />
                </svg>
              </Link>
            </article>
          </li>
        ))}
      </ul>
    );
  }
);
ExpandingCards.displayName = "ExpandingCards";
