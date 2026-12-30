"use client";

import { WidgetCard } from "@/components/mockups/widget-card";
import { easeOutQuart } from "@/lib/animation";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";
import * as m from "framer-motion/m";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";

const VIEWBOX_SIZE = 100;
const MIN_BRUSH_WIDTH = 1;
const MAX_BRUSH_WIDTH = 24;
const DEFAULT_BRUSH_WIDTH = 6;
const ERASER_COLOR = "#ffffff";
/** how long the pen rests before the drawing "lands" on the preview widget */
const LANDING_DELAY_MS = 900;

const COARSE_QUERY = "(pointer: coarse)";
function subscribeCoarse(onChange: () => void) {
  const query = window.matchMedia(COARSE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const INKS = [
  { name: "Black", value: "#1c1c1f" },
  { name: "Red", value: "#e63836" },
  { name: "Orange", value: "#f2851a" },
  { name: "Green", value: "#2e943d" },
  { name: "Blue", value: "#2663eb" },
  { name: "Purple", value: "#7d3bed" },
  { name: "Brown", value: "#5a3825" },
  { name: "Tan", value: "#e5bc93" },
] as const;

interface Point {
  x: number;
  y: number;
}

interface Stroke {
  id: number;
  color: string;
  width: number;
  points: Point[];
}

const TOOL_BUTTON_CLASS =
  "inline-flex h-11 items-center rounded-full px-3.5 text-sm font-semibold transition-[color,background-color,opacity,scale] duration-[160ms] ease-out-quart active:scale-95 motion-reduce:active:scale-100 disabled:pointer-events-none disabled:opacity-35";

function pointFromPointer(
  clientX: number,
  clientY: number,
  element: SVGSVGElement
): Point {
  const bounds = element.getBoundingClientRect();
  const x = ((clientX - bounds.left) / bounds.width) * VIEWBOX_SIZE;
  const y = ((clientY - bounds.top) / bounds.height) * VIEWBOX_SIZE;

  return {
    x: Math.max(0, Math.min(VIEWBOX_SIZE, x)),
    y: Math.max(0, Math.min(VIEWBOX_SIZE, y)),
  };
}

function strokePath(points: Point[]) {
  if (points.length === 0) return "";
  if (points.length === 1) {
    const point = points[0];
    return `M ${point.x} ${point.y} L ${point.x + 0.001} ${point.y + 0.001}`;
  }
  if (points.length === 2) {
    return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y}`;
  }

  let path = `M ${points[0].x} ${points[0].y}`;
  for (let index = 1; index < points.length - 1; index += 1) {
    const point = points[index];
    const next = points[index + 1];
    const midpointX = (point.x + next.x) / 2;
    const midpointY = (point.y + next.y) / 2;
    path += ` Q ${point.x} ${point.y} ${midpointX} ${midpointY}`;
  }
  const last = points[points.length - 1];
  return `${path} L ${last.x} ${last.y}`;
}

function DrawingStrokes({ strokes }: { strokes: Stroke[] }) {
  return strokes.map((stroke) => (
    <path
      key={stroke.id}
      d={strokePath(stroke.points)}
      fill="none"
      stroke={stroke.color}
      strokeWidth={stroke.width}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ));
}

/**
 * A canvas to draw on and a widget the drawing lands on. The heading and the
 * download button are passed in so they can sit beside the canvas on a wide
 * screen, and above and below it on a phone.
 */
export function DrawingPlayground({
  heading,
  download,
}: {
  heading: ReactNode;
  download: ReactNode;
}) {
  const {
    canvasPlaceholder,
    canvasTouchPlaceholder,
    localDisclosure,
    waitingCaption,
    landingCaption,
    inkLabel,
    brushLabel,
    eraserLabel,
    undoLabel,
    clearLabel,
  } = siteConfig.finalCta;
  const reduceMotion = useHydratedReducedMotion();
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [ink, setInk] = useState<string>(INKS[0].value);
  const [brushWidth, setBrushWidth] = useState(DEFAULT_BRUSH_WIDTH);
  const [tool, setTool] = useState<"pen" | "eraser">("pen");
  const activeStrokeId = useRef<number | null>(null);
  const nextStrokeId = useRef(0);
  const canvasRef = useRef<SVGSVGElement>(null);
  const landingTimer = useRef<number | null>(null);
  // the drawing "lands" on a preview widget once the pen rests
  const [landedAt, setLandedAt] = useState<string | null>(null);
  // touch screens: the canvas lets a thumb flick scroll until it's tapped
  const [touchArmed, setTouchArmed] = useState(false);
  const coarsePointer = useSyncExternalStore(
    subscribeCoarse,
    () => window.matchMedia(COARSE_QUERY).matches,
    () => false
  );
  const showLanding = landedAt !== null && strokes.length > 0;

  const cancelLanding = () => {
    if (landingTimer.current !== null) {
      window.clearTimeout(landingTimer.current);
      landingTimer.current = null;
    }
  };

  useEffect(() => cancelLanding, []);

  // scroll the canvas out of view and it lets go again
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !touchArmed) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setTouchArmed(false);
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [touchArmed]);

  const undo = () => {
    setStrokes((current) => current.slice(0, -1));
  };

  const clear = () => {
    activeStrokeId.current = null;
    cancelLanding();
    setLandedAt(null);
    setStrokes([]);
  };

  const startStroke = (event: PointerEvent<SVGSVGElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    // until a tap arms the canvas, a touch here may be the start of a scroll
    if (event.pointerType !== "mouse" && !touchArmed) return;
    if (tool === "eraser" && strokes.length === 0) return;
    cancelLanding();

    const point = pointFromPointer(
      event.clientX,
      event.clientY,
      event.currentTarget
    );
    const bounds = event.currentTarget.getBoundingClientRect();
    const id = nextStrokeId.current;
    nextStrokeId.current += 1;
    activeStrokeId.current = id;
    event.currentTarget.setPointerCapture(event.pointerId);

    setStrokes((current) => [
      ...current,
      {
        id,
        color: tool === "eraser" ? ERASER_COLOR : ink,
        width: (brushWidth / bounds.width) * VIEWBOX_SIZE,
        points: [point],
      },
    ]);
  };

  const continueStroke = (event: PointerEvent<SVGSVGElement>) => {
    const id = activeStrokeId.current;
    if (id === null) return;
    const point = pointFromPointer(
      event.clientX,
      event.clientY,
      event.currentTarget
    );

    setStrokes((current) =>
      current.map((stroke) => {
        if (stroke.id !== id) return stroke;
        const previous = stroke.points[stroke.points.length - 1];
        if (Math.hypot(point.x - previous.x, point.y - previous.y) < 0.12) {
          return stroke;
        }
        return { ...stroke, points: [...stroke.points, point] };
      })
    );
  };

  const finishStroke = (event: PointerEvent<SVGSVGElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (activeStrokeId.current !== null) {
      cancelLanding();
      landingTimer.current = window.setTimeout(() => {
        setLandedAt(
          new Date().toLocaleTimeString([], {
            hour: "numeric",
            minute: "2-digit",
          })
        );
      }, LANDING_DELAY_MS);
    }
    activeStrokeId.current = null;
  };

  const handleCanvasKeyDown = (event: KeyboardEvent<SVGSVGElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "z") {
      event.preventDefault();
      undo();
    }
  };

  const selectInk = (color: string) => {
    setInk(color);
    setTool("pen");
  };

  const previewDotSize = Math.max(6, Math.min(30, brushWidth * 1.15));
  const customInkSelected =
    tool === "pen" &&
    !INKS.some((preset) => preset.value.toLowerCase() === ink.toLowerCase());

  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
      <div className="lg:self-end">{heading}</div>

      <div className="mx-auto flex w-full max-w-[500px] min-w-0 flex-col gap-3 lg:row-span-2 lg:mr-0">
        <div
          className={cn(
            "relative aspect-square overflow-hidden rounded-note border border-rose-hairline bg-canvas-white shadow-[var(--paper-shadow)] transition-[border-color] duration-[160ms] focus-within:border-primary",
            touchArmed && "border-primary"
          )}
        >
          <svg
            ref={canvasRef}
            role="img"
            aria-label="Interactive drawing canvas"
            aria-describedby="drawing-canvas-help"
            tabIndex={0}
            viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
            // a click only follows a real tap, never a scroll that began here
            onClick={() => {
              if (coarsePointer) setTouchArmed(true);
            }}
            onPointerDown={startStroke}
            onPointerMove={continueStroke}
            onPointerUp={finishStroke}
            onPointerCancel={finishStroke}
            onKeyDown={handleCanvasKeyDown}
            className={cn(
              "absolute inset-0 z-10 h-full w-full select-none outline-none [-webkit-touch-callout:none]",
              touchArmed ? "touch-none" : "touch-pan-y",
              tool === "eraser" ? "cursor-cell" : "cursor-crosshair"
            )}
          >
            <DrawingStrokes strokes={strokes} />
          </svg>

          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 flex items-center justify-center px-8 text-center font-display text-xl font-semibold text-[#737373] transition-opacity duration-200",
              strokes.length > 0 ? "opacity-0" : "opacity-100"
            )}
          >
            {coarsePointer && !touchArmed
              ? canvasTouchPlaceholder
              : canvasPlaceholder}
          </span>
          <span id="drawing-canvas-help" className="sr-only">
            Draw with a mouse, finger, or stylus. On a touch screen, tap once to
            start drawing. Press Command Z or Control Z to undo the last
            stroke.
          </span>
        </div>

        <div
          role="group"
          aria-label={inkLabel}
          className={cn(
            "grid grid-cols-9 transition-opacity duration-[160ms]",
            tool === "eraser" && "opacity-45"
          )}
        >
          {INKS.map((preset) => {
            const selected =
              tool === "pen" &&
              preset.value.toLowerCase() === ink.toLowerCase();
            return (
              <button
                key={preset.value}
                type="button"
                aria-pressed={selected}
                aria-label={preset.name}
                onClick={() => selectInk(preset.value)}
                className="group inline-flex min-h-11 items-center justify-center rounded-full"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-6 rounded-full border border-foreground/15 transition-[scale] duration-[160ms] ease-out-quart group-active:scale-90 motion-reduce:transition-none dark:border-foreground/40",
                    selected &&
                      "ring-2 ring-ring ring-offset-2 ring-offset-background"
                  )}
                  style={{ backgroundColor: preset.value }}
                />
              </button>
            );
          })}

          <label className="relative inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full">
            <span
              aria-hidden="true"
              className={cn(
                "flex size-6 items-center justify-center rounded-full bg-[conic-gradient(#e63836,#f6c344,#2e943d,#25a9d9,#2663eb,#7d3bed,#e63836)]",
                customInkSelected &&
                  "ring-2 ring-ring ring-offset-2 ring-offset-background"
              )}
            >
              <span
                className="size-3 rounded-full border border-white/50"
                style={{ backgroundColor: ink }}
              />
            </span>
            <input
              type="color"
              value={ink}
              onChange={(event) => selectInk(event.target.value)}
              aria-label="Color wheel. Pick any color"
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <div className="flex min-w-[190px] flex-1 items-center gap-3">
            <span
              aria-hidden="true"
              className="flex size-8 shrink-0 items-center justify-center"
            >
              <span
                className={cn(
                  "rounded-full",
                  tool === "pen"
                    ? "ring-1 ring-foreground/15 dark:ring-foreground/40"
                    : "border-2 border-foreground"
                )}
                style={{
                  width: previewDotSize,
                  height: previewDotSize,
                  backgroundColor: tool === "pen" ? ink : undefined,
                }}
              />
            </span>
            <input
              type="range"
              min={MIN_BRUSH_WIDTH}
              max={MAX_BRUSH_WIDTH}
              step={1}
              value={brushWidth}
              onChange={(event) => setBrushWidth(Number(event.target.value))}
              aria-label={
                tool === "eraser" ? `${eraserLabel} size` : brushLabel
              }
              aria-valuetext={`${brushWidth} points`}
              className="h-11 w-full min-w-0 cursor-pointer accent-primary"
            />
          </div>

          <div className="-mx-2 flex items-center">
            <button
              type="button"
              aria-pressed={tool === "eraser"}
              onClick={() =>
                setTool((current) => (current === "eraser" ? "pen" : "eraser"))
              }
              className={cn(
                TOOL_BUTTON_CLASS,
                tool === "eraser"
                  ? "bg-rose-wash text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {eraserLabel}
            </button>
            <button
              type="button"
              onClick={undo}
              disabled={strokes.length === 0}
              className={cn(
                TOOL_BUTTON_CLASS,
                "text-muted-foreground hover:text-foreground"
              )}
            >
              {undoLabel}
            </button>
            <button
              type="button"
              onClick={clear}
              disabled={strokes.length === 0}
              className={cn(
                TOOL_BUTTON_CLASS,
                "text-muted-foreground hover:text-destructive"
              )}
            >
              {clearLabel}
            </button>
          </div>
        </div>

        <p className="type-caption text-muted-foreground">{localDisclosure}</p>
      </div>

      <div className="flex flex-col gap-10">
        {/* Always in place, so nothing on the page moves when a drawing lands. */}
        <div className="flex items-center gap-5">
          <WidgetCard
            timestamp={showLanding ? landedAt : null}
            sender="you"
            size="small"
            art={
              showLanding ? (
                <m.svg
                  aria-hidden="true"
                  viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
                  className="h-full w-full"
                  initial={reduceMotion ? false : { opacity: 0, transform: "scale(0.94)" }}
                  animate={{ opacity: 1, transform: "scale(1)" }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.4,
                    ease: easeOutQuart,
                  }}
                >
                  <DrawingStrokes strokes={strokes} />
                </m.svg>
              ) : (
                <span className="h-full w-full" />
              )
            }
            className="w-40 shrink-0 text-left sm:w-44"
          />
          <p
            aria-live="polite"
            className="max-w-[18ch] type-subhead text-foreground"
          >
            {showLanding ? landingCaption : waitingCaption}
          </p>
        </div>
        {download}
      </div>
    </div>
  );
}
