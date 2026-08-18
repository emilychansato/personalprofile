"use client";

import { useEffect, useRef, useState } from "react";
import {
  Map as MapLibreMap,
  Marker,
  Popup,
  NavigationControl,
  AttributionControl,
  type LngLatLike,
  type MapMouseEvent,
} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Reveal } from "@/public/animations/Reveal";
import { useToast } from "@/components/ui/Toast";
import { buildMapStyle } from "@/lib/mapStyle";
import { LIMITS } from "@/lib/moderation";
import type { VisitorPin } from "@/types";

type PendingPin = { lat: number; lng: number };

// Which pins this browser created, so it can offer a delete option only on
// those -- server-side, ownership is proven by the edit_token (see the
// POST/DELETE routes), this is just where the client keeps its copy of
// that token between visits.
const TOKENS_KEY = "visitor-pin-tokens";

function getStoredTokens(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(TOKENS_KEY) ?? "{}");
  } catch {
    return {};
  }
}

function storeToken(pinId: string, editToken: string) {
  const tokens = getStoredTokens();
  tokens[pinId] = editToken;
  localStorage.setItem(TOKENS_KEY, JSON.stringify(tokens));
}

function removeStoredToken(pinId: string) {
  const tokens = getStoredTokens();
  delete tokens[pinId];
  localStorage.setItem(TOKENS_KEY, JSON.stringify(tokens));
}

// Structural pattern borrowed from a visitor-analytics choropleth card
// Emily shared for reference (an internal dashboard's stat-card-over-map
// layout): a title + running total pinned in a gradient-faded header over
// the top of the map, so the count reads as one glanceable stat rather
// than something you have to count pins to find. That reference used real
// GeoJSON country data and a managed charts library neither of which apply
// here (this is click-to-pin, not a traffic heatmap) -- only the layout
// idea carries over, everything else (MapLibre, the pin form, the style)
// is built fresh for this site.
function MapStatHeader({ count }: { count: number }) {
  // An empty "0 pins" is the first thing a new visitor would see -- reads
  // as "nobody's ever been here," which undersells the site. The label
  // just invites the first pin instead of counting down from zero, and
  // only shows a real number once there's one worth showing.
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-background-alt from-45% to-transparent px-5 pt-5 pb-10 sm:px-7 sm:pt-6">
      <span className="font-caption text-[10px] tracking-widest text-primary uppercase">Visitors</span>
      <div className="font-serif mt-1 text-3xl text-foreground italic sm:text-4xl">
        {count === 0 ? "Be the first" : `${count} ${count === 1 ? "pin" : "pins"}`}
      </div>
    </div>
  );
}

function PinForm({
  pending,
  onCancel,
  onSubmitted,
}: {
  pending: PendingPin;
  onCancel: () => void;
  onSubmitted: (pin: VisitorPin) => void;
}) {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !location.trim() || submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/visitor-pins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          location: location.trim(),
          message: message.trim() || undefined,
          lat: pending.lat,
          lng: pending.lng,
          website: "",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to save pin.");
      storeToken(data.pin.id, data.editToken);
      onSubmitted(data.pin);
      showToast("Pinned! Thanks for stopping by.");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="absolute inset-x-4 bottom-4 z-20 border border-border-strong bg-background-alt p-5 shadow-premium-lg sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-80"
    >
      <div className="flex items-center justify-between">
        <span className="font-caption text-[10px] tracking-widest text-primary uppercase">New pin</span>
        <button
          type="button"
          onClick={onCancel}
          className="font-caption text-[10px] text-foreground-subtle uppercase hover:text-foreground"
        >
          Cancel
        </button>
      </div>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={LIMITS.name}
        placeholder="Your name"
        required
        className="mt-4 w-full border border-border-subtle bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
      />
      <input
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        maxLength={LIMITS.location}
        placeholder="Where you're joining from"
        required
        className="mt-2 w-full border border-border-subtle bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
      />
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        maxLength={LIMITS.message}
        placeholder="A short note (optional)"
        rows={2}
        className="mt-2 w-full resize-none border border-border-subtle bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
      />
      {/* Honeypot -- hidden from real visitors via CSS, a bot filling every
          field it can find will fill this too, which the API rejects on. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="absolute h-0 w-0 opacity-0"
        aria-hidden
      />

      <button
        type="submit"
        disabled={submitting}
        className="font-caption mt-3 w-full bg-primary px-4 py-2.5 text-[11px] font-bold tracking-widest text-primary-foreground uppercase disabled:opacity-60"
      >
        {submitting ? "Saving…" : "Drop pin"}
      </button>
    </form>
  );
}

export function VisitorMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef<Map<string, Marker>>(new Map());
  const [pins, setPins] = useState<VisitorPin[]>([]);
  const [pending, setPending] = useState<PendingPin | null>(null);
  const pendingMarkerRef = useRef<Marker | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/visitor-pins")
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setPins(data.pins ?? []);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new MapLibreMap({
      container: containerRef.current,
      style: buildMapStyle(),
      center: [10, 25] as LngLatLike,
      zoom: 1.3,
      attributionControl: false,
    });
    map.addControl(new NavigationControl({ showCompass: false }), "top-right");
    map.addControl(new AttributionControl({ compact: true }));

    map.on("click", (e: MapMouseEvent) => {
      setPending({ lat: e.lngLat.lat, lng: e.lngLat.lng });
    });

    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Existing pins as burgundy dot markers with a hover popup. Built as a
  // real DOM node (setDOMContent) rather than a raw HTML string, so an
  // owned pin's popup can include a working Delete button with an actual
  // click handler -- a plain .setHTML() string has nowhere to attach one.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    for (const pin of pins) {
      if (markersRef.current.has(pin.id)) continue;
      const el = document.createElement("img");
      el.src = "/homepage/pin-pushpin.png";
      el.alt = "";
      el.className = "visitor-pin-icon";
      // The pin's metal tip sits slightly right-of-center-bottom in the
      // source photo (it's photographed at an angle, not straight-on), so
      // anchor: "bottom" plus a small offset lines the tip up with the
      // actual lng/lat point instead of the image's bounding-box corner.
      el.style.cssText = "width:28px;height:28px;object-fit:contain;cursor:pointer;filter:drop-shadow(0 2px 3px rgba(0,0,0,0.25));";

      const content = document.createElement("div");
      content.style.cssText = "font-family: Georgia, serif; font-size: 13px; max-width: 180px;";
      content.innerHTML = `
        <strong>${escapeHtml(pin.name)}</strong>
        <div style="font-family: ui-monospace, monospace; font-size: 9px; letter-spacing: 0.05em; text-transform: uppercase; opacity: 0.65; margin-top: 2px;">${escapeHtml(pin.location)}</div>
        ${pin.message ? `<div style="margin-top: 4px; font-style: italic;">&ldquo;${escapeHtml(pin.message)}&rdquo;</div>` : ""}
      `;

      const editToken = getStoredTokens()[pin.id];
      if (editToken) {
        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "Delete this pin";
        deleteBtn.style.cssText =
          "font-family: ui-monospace, monospace; font-size: 9px; letter-spacing: 0.05em; text-transform: uppercase; color: #6f0f28; margin-top: 8px; padding-top: 6px; border-top: 1px solid #e5e2e1; display: block; cursor: pointer; background: none; border-left: none; border-right: none; border-bottom: none;";
        deleteBtn.addEventListener("click", async () => {
          deleteBtn.textContent = "Deleting…";
          deleteBtn.disabled = true;
          try {
            const res = await fetch(`/api/visitor-pins/${pin.id}`, {
              method: "DELETE",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ editToken }),
            });
            if (!res.ok) throw new Error();
            removeStoredToken(pin.id);
            markersRef.current.get(pin.id)?.remove();
            markersRef.current.delete(pin.id);
            setPins((prev) => prev.filter((p) => p.id !== pin.id));
          } catch {
            deleteBtn.textContent = "Couldn't delete, try again";
            deleteBtn.disabled = false;
          }
        });
        content.appendChild(deleteBtn);
      }

      const popup = new Popup({ offset: 20, closeButton: false }).setDOMContent(content);

      const marker = new Marker({ element: el, anchor: "bottom", offset: [3, -3] })
        .setLngLat([pin.lng, pin.lat])
        .setPopup(popup)
        .addTo(map);
      markersRef.current.set(pin.id, marker);
    }
  }, [pins]);

  // The in-progress pin the visitor just clicked, before they've submitted
  // the form -- a hollow ring so it's visually distinct from confirmed pins.
  useEffect(() => {
    const map = mapRef.current;
    pendingMarkerRef.current?.remove();
    pendingMarkerRef.current = null;
    if (!pending || !map) return;

    const el = document.createElement("img");
    el.src = "/homepage/pin-pushpin.png";
    el.alt = "";
    el.style.cssText = "width:28px;height:28px;object-fit:contain;opacity:0.55;filter:grayscale(0.4) drop-shadow(0 2px 3px rgba(0,0,0,0.2));";
    pendingMarkerRef.current = new Marker({ element: el, anchor: "bottom", offset: [3, -3] })
      .setLngLat([pending.lng, pending.lat])
      .addTo(map);
  }, [pending]);

  return (
    <section className="relative border-t border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border-strong pb-4">
            <span className="font-caption text-[11px] text-primary">Where Are You Joining Me From?</span>
            <span className="font-caption text-[10px] text-foreground-subtle">Click the map to leave a pin</span>
          </div>
        </Reveal>

        <div className="visitor-map-box relative mt-8 h-[520px] w-full overflow-hidden border border-border-strong sm:h-[600px]">
          {/* MapLibre's own zoom control renders in this same top-right
              corner as MapStatHeader's gradient -- without pushing it down
              below the header's fade zone, the header's z-10 painted over
              it, leaving only a sliver of the control peeking out. */}
          <style>{`
            .visitor-map-box .maplibregl-ctrl-top-right {
              top: 88px;
            }
          `}</style>
          <div ref={containerRef} className="h-full w-full" />
          <MapStatHeader count={pins.length} />
          {pending && (
            <PinForm
              pending={pending}
              onCancel={() => setPending(null)}
              onSubmitted={(pin) => {
                setPins((prev) => [pin, ...prev]);
                setPending(null);
              }}
            />
          )}
        </div>
      </div>
    </section>
  );
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export default VisitorMap;
