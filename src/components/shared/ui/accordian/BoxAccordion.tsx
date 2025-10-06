"use client";
import { useState, useRef } from "react";

export interface AccordionItem {
  title: string;
  description: string;
}

export interface BoxAccordionProps {
  items: AccordionItem[];
}

export default function BoxAccordion({ items }: BoxAccordionProps) {
  const [isOpen, setIsOpen] = useState<number | null>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  const toggle = (idx: number) => {
    setIsOpen((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="mx-auto w-full my-4 flex flex-wrap">
      {items.map((item, idx) => {
        const isActive = isOpen === idx;
        const contentId = `accordion-content-${idx}`;

        return (
          <div key={idx} className="w-full md:w-1/2 px-2 mb-4">
            <div className="rounded-lg  px-6 bg-inputFill transition">
              {/* Header */}
              <button
                onClick={() => toggle(idx)}
                aria-expanded={isActive}
                aria-controls={contentId}
                className="flex w-full items-center justify-between text-left font-medium text-gray-500  focus:outline-none lg:h-[72px] h-[48px] text-base"
              >
                <span>{item.title}</span>
                <svg
                  className={`ml-4 w-4 h-4 shrink-0 stroke-primary stroke-2 transition-transform duration-200 ${
                    isActive ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </button>

              {/* Content */}
              <div
                ref={(el) => {
                  contentRefs.current[idx] = el || null;
                }}
                id={contentId}
                className="overflow-hidden transition-all duration-300 ease-in-out"
                style={{
                  maxHeight: isActive
                    ? `${contentRefs.current[idx]?.scrollHeight}px`
                    : "0px",
                  opacity: isActive ? 1 : 0,
                  marginTop: isActive ? "0.5rem" : "0",
                }}
              >
                <p className="text-sm text-gray-600 leading-relaxed pr-2">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
