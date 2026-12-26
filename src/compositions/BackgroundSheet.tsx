import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { WebtoonBackground, WEBTOON_BACKGROUNDS } from "../shared/WebtoonBackgrounds2D";
import { WebtoonRaka } from "../shared/WebtoonSchool2D";

const CELL_W = 450;
const CELL_H = 800;
const GAP = 24;
const TOP = 92;

export const BackgroundSheet: React.FC = () => {
  const frame = useCurrentFrame();
  const width = GAP + 4 * (CELL_W + GAP);
  return (
    <AbsoluteFill style={{ backgroundColor: "#2E3440", fontFamily: "sans-serif" }}>
      <div
        style={{
          position: "absolute",
          top: 18,
          left: 0,
          width: "100%",
          textAlign: "center",
          fontSize: 44,
          fontWeight: 900,
          color: "#FFFFFF",
        }}
      >
        BACKGROUND ASSETS - 8 SCENE
      </div>
      <svg width={width} height={TOP + 2 * (CELL_H + GAP)} viewBox={`0 0 ${width} ${TOP + 2 * (CELL_H + GAP)}`}>
        <defs>
          <clipPath id="bgCellClip">
            <rect x={0} y={0} width={CELL_W} height={CELL_H} rx={18} />
          </clipPath>
        </defs>
        {WEBTOON_BACKGROUNDS.map((bg, i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const x = GAP + col * (CELL_W + GAP);
          const y = TOP + row * (CELL_H + GAP);
          return (
            <g key={bg.kind} transform={`translate(${x}, ${y})`}>
              <g clipPath="url(#bgCellClip)">
                <g transform={`scale(${CELL_W / 1080})`}>
                  <WebtoonBackground kind={bg.kind} frame={frame} />
                  <WebtoonRaka
                    x={540}
                    y={1280}
                    scale={2.1}
                    hair="wine"
                    outfit="wineHoodie"
                    expression="warm"
                    frame={40}
                    pose="idle"
                    mood="warm"
                    hoodieColor="#3565C7"
                    hoodieDark="#274E9B"
                    turtleneckColor="#F3E9D2"
                  />
                </g>
              </g>
              <rect x={0} y={0} width={CELL_W} height={CELL_H} rx={18} fill="none" stroke="#FFFFFF" strokeWidth={4} />
              <rect x={14} y={14} width={bg.label.length * 17 + 36} height={46} rx={23} fill="rgba(20,22,30,0.78)" />
              <text x={32} y={46} fontFamily="sans-serif" fontSize={27} fontWeight={800} fill="#FFFFFF">
                {bg.label}
              </text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
