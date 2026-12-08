import React from "react";
import { AbsoluteFill } from "remotion";

export type SocialPlatform = "tiktok" | "reels" | "shorts" | "universal";

export interface SafeZoneSpec {
  name: string;
  topInset: number;      // Header / search / audio ticker
  bottomInset: number;   // Caption, profile username, audio button
  leftInset: number;     // Left border margin
  rightInset: number;    // Right side interaction rail (like, comment, share, bookmark)
  description: string;
}

/**
 * Standard Platform Safe Zone Specifications for 1080 x 1920 (Vertical 9:16)
 */
export const SAFE_ZONES: Record<SocialPlatform, SafeZoneSpec> = {
  tiktok: {
    name: "TikTok 9:16",
    topInset: 180,
    bottomInset: 420,
    leftInset: 80,
    rightInset: 160,
    description: "Leaves room for top search/tabs, right action stack (140px), and bottom username/caption area (420px).",
  },
  reels: {
    name: "Instagram Reels 9:16",
    topInset: 160,
    bottomInset: 360,
    leftInset: 70,
    rightInset: 140,
    description: "Leaves room for top reel indicator, right interaction buttons, and bottom account title.",
  },
  shorts: {
    name: "YouTube Shorts 9:16",
    topInset: 150,
    bottomInset: 340,
    leftInset: 70,
    rightInset: 140,
    description: "Leaves room for top header buttons, right action rail, and bottom subscribe/title bar.",
  },
  universal: {
    name: "AOERVERSE Universal Safe Zone",
    topInset: 200,
    bottomInset: 420,
    leftInset: 90,
    rightInset: 160,
    description: "Strictest platform-agnostic boundary. Content placed here is 100% visible across TikTok, Reels, and Shorts.",
  },
};

/**
 * Visual Safe Zone Guide Overlay for editing, previewing, and quality-control checks.
 * Renders platform UI boundary markers, interaction rail danger zones, and the clean content rectangle.
 */
export const SafeZoneGuide: React.FC<{
  platform?: SocialPlatform;
  enabled?: boolean;
  opacity?: number;
}> = React.memo(({
  platform = "universal",
  enabled = true,
  opacity = 0.85,
}) => {
  if (!enabled) return null;

  const spec = SAFE_ZONES[platform];
  const safeWidth = 1080 - spec.leftInset - spec.rightInset;
  const safeHeight = 1920 - spec.topInset - spec.bottomInset;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 9999,
        opacity,
      }}
    >
      {/* 1. Top Danger Zone (Header / Search / Audio indicator) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: spec.topInset,
          background: "rgba(239, 68, 68, 0.18)",
          borderBottom: "2px dashed rgba(239, 68, 68, 0.8)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontFamily: "monospace",
            fontSize: 14,
            fontWeight: 700,
            color: "#FCA5A5",
            letterSpacing: 2,
            background: "rgba(0,0,0,0.6)",
            padding: "4px 12px",
            borderRadius: 4,
          }}
        >
          TOP UI DANGER ZONE (0 - {spec.topInset}px)
        </span>
      </div>

      {/* 2. Right Danger Zone (Action buttons: Like, Comment, Bookmark, Share) */}
      <div
        style={{
          position: "absolute",
          top: spec.topInset,
          right: 0,
          width: spec.rightInset,
          bottom: spec.bottomInset,
          background: "rgba(245, 158, 11, 0.18)",
          borderLeft: "2px dashed rgba(245, 158, 11, 0.8)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          writingMode: "vertical-rl",
        }}
      >
        <span
          style={{
            fontFamily: "monospace",
            fontSize: 13,
            fontWeight: 700,
            color: "#FCD34D",
            letterSpacing: 2,
            background: "rgba(0,0,0,0.6)",
            padding: "8px 4px",
            borderRadius: 4,
          }}
        >
          RIGHT ACTION RAIL (WIDTH: {spec.rightInset}px)
        </span>
      </div>

      {/* 3. Bottom Danger Zone (Username, Caption, Hashtags, Audio Ticker) */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: spec.bottomInset,
          background: "rgba(239, 68, 68, 0.22)",
          borderTop: "2px dashed rgba(239, 68, 68, 0.8)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontFamily: "monospace",
            fontSize: 14,
            fontWeight: 700,
            color: "#FCA5A5",
            letterSpacing: 2,
            background: "rgba(0,0,0,0.6)",
            padding: "4px 12px",
            borderRadius: 4,
          }}
        >
          BOTTOM CAPTION & USERNAME DANGER ZONE ({1920 - spec.bottomInset} - 1920px)
        </span>
      </div>

      {/* 4. Active Safe Bounding Box (Green Dashed Boundary) */}
      <div
        style={{
          position: "absolute",
          top: spec.topInset,
          left: spec.leftInset,
          width: safeWidth,
          height: safeHeight,
          border: "2px dashed rgba(34, 197, 94, 0.85)",
          boxShadow: "inset 0 0 20px rgba(34, 197, 94, 0.15)",
          pointerEvents: "none",
        }}
      >
        {/* Guide Badge */}
        <div
          style={{
            position: "absolute",
            top: 12,
            left: 12,
            background: "rgba(34, 197, 94, 0.9)",
            color: "#052E16",
            fontFamily: "monospace",
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: 1,
            padding: "3px 8px",
            borderRadius: 3,
            textTransform: "uppercase",
          }}
        >
          SAFE ZONE: {spec.name} ({safeWidth}x{safeHeight}px)
        </div>

        {/* Center Crosshair Marker */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: 24,
            height: 24,
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 11,
              left: 0,
              right: 0,
              height: 2,
              background: "rgba(34, 197, 94, 0.6)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 11,
              top: 0,
              bottom: 0,
              width: 2,
              background: "rgba(34, 197, 94, 0.6)",
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
});

SafeZoneGuide.displayName = "SafeZoneGuide";

/**
 * SafeContainer: Automatically wraps child elements within the platform-aware safe zone.
 */
export const SafeContainer: React.FC<{
  children: React.ReactNode;
  platform?: SocialPlatform;
  verticalAlign?: "top" | "center" | "bottom" | "editorial-subtitle";
  style?: React.CSSProperties;
}> = React.memo(({
  children,
  platform = "universal",
  verticalAlign = "center",
  style,
}) => {
  const spec = SAFE_ZONES[platform];
  const safeWidth = 1080 - spec.leftInset - spec.rightInset;

  let justify = "center";
  if (verticalAlign === "top") justify = "flex-start";
  if (verticalAlign === "bottom" || verticalAlign === "editorial-subtitle") justify = "flex-end";

  // Editorial subtitle sits directly above the bottom caption zone
  const customBottom = verticalAlign === "editorial-subtitle" ? spec.bottomInset + 30 : spec.bottomInset;

  return (
    <div
      style={{
        position: "absolute",
        top: spec.topInset,
        bottom: customBottom,
        left: spec.leftInset,
        width: safeWidth,
        display: "flex",
        flexDirection: "column",
        justifyContent: justify,
        alignItems: "center",
        pointerEvents: "none",
        willChange: "transform",
        ...style,
      }}
    >
      {children}
    </div>
  );
});

SafeContainer.displayName = "SafeContainer";
