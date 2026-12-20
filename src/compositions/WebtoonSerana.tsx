import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ChibiBubble, FilmGrainOverlay } from "../shared/ChibiSchool2D";
import { AOERVERSEMinimalLockup } from "../shared/Surreal2D";
import { BgCoffeeShopRain, WebtoonNaraCasual, WebtoonRakaCasual } from "../shared/WebtoonAboutYouPack";
import { seranaDialogue } from "../shared/webtoonSeranaDialogue";

const MUSIC_START = 42 * 30;
const INTRO_END = 140;
const KEY_INSERT = 1085;
const KEY_DROPS = 1200;
const LEAVE = 1320;
const OUTRO = 1530;
export const WEBTOON_SERANA_FRAMES = 1620;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const fade = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], clamp);

const Key: React.FC = () => (
  <g stroke="#E7BB70" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <circle cx={-26} cy={0} r={15} />
    <path d="M-11 0H43V12M28 0V9" />
  </g>
);

const Porch: React.FC<{ frame: number; hasKey: boolean; showRaka: boolean; mouth: number }> = ({ frame, hasKey, showRaka, mouth }) => (
  <svg viewBox="0 0 1080 1920" width="1080" height="1920">
    <defs>
      <linearGradient id="serana-wall" x2="0" y2="1">
        <stop stopColor="#101722" />
        <stop offset="1" stopColor="#303642" />
      </linearGradient>
      <radialGradient id="serana-lamp">
        <stop stopColor="#EBB879" stopOpacity=".40" />
        <stop offset="1" stopColor="#EBB879" stopOpacity="0" />
      </radialGradient>
    </defs>
    <path d="M0 0H1080V1920H0Z" fill="#10151f" />
    <path d="M90 422H986V1520H90Z" fill="url(#serana-wall)" />
    <path d="M45 407H1035L1000 448H79Z" fill="#1D222D" />
    <path d="M312 557H728V1512H312Z" fill="#10151F" />
    <path d="M332 575H708V1492H332Z" fill="#393137" />
    <path d="M359 604H680V1463H359Z M359 884H680M359 1164H680" fill="none" stroke="#53474B" strokeWidth={5} />
    <path d="M708 575V1492" stroke="#AC885D" strokeOpacity=".42" strokeWidth={4} />
    <circle cx={666} cy={1054} r={11} fill="#C5A379" />
    <path d="M0 1520H1080V1920H0Z" fill="#252A36" />
    <path d="M255 1502H765L820 1570H200Z" fill="#4A4650" />
    <path d="M200 1570H820V1590H200Z" fill="#171B24" />
    <path d="M0 1680H1080M0 1850H1080M360 1590L284 1920M735 1590L813 1920" stroke="#373D48" strokeWidth={3} />
    <ellipse cx={840} cy={795} rx={316} ry={480} fill="url(#serana-lamp)" />
    <rect x={824} y={675} width={32} height={38} rx={7} fill="#F6D098" />
    <path d="M815 681L825 660H855L865 681Z" fill="#29252D" />
    <path d="M838 1423Q798 1343 774 1320M838 1410Q839 1327 872 1296M838 1394Q865 1353 907 1353" fill="none" stroke="#738778" strokeWidth={8} />
    <path d="M772 1322Q750 1307 745 1276Q785 1285 788 1335M870 1298Q867 1265 901 1248Q902 1284 870 1308M891 1357Q905 1329 935 1339Q922 1364 891 1357" fill="#566E62" />
    <path d="M775 1417H905L889 1519Q840 1538 791 1519Z" fill="#83554B" />
    <ellipse cx={840} cy={1418} rx={65} ry={14} fill="#3A2B2B" />
    {hasKey && <g transform="translate(860 1415) rotate(-10) scale(.45)"><Key /></g>}
    {showRaka && <WebtoonRakaCasual frame={frame} x={255} y={1250} scale={1.42} lookX={9} holdingPhone mood="sad" mouthOpen={mouth} />}
  </svg>
);

const Text: React.FC<{ children: React.ReactNode; opacity?: number; bottom?: number }> = ({ children, opacity = 1, bottom = 290 }) => (
  <div style={{
    position: "absolute", left: 110, right: 110, bottom, opacity, textAlign: "center",
    color: "#F5EFE4", font: "600 50px/1.2 Georgia, serif", textShadow: "0 4px 14px #090D16",
  }}>{children}</div>
);

const soundCues = [
  { frame: 8, duration: 76, file: "unseen-love-extended/sfx/sfx-footsteps-soft.wav", volume: 0.57 },
  { frame: 116, duration: 22, file: "unseen-love-extended/sfx/sfx-notif-pop.wav", volume: 0.51 },
  { frame: KEY_DROPS, duration: 24, file: "webtoon-serana/audio/key-tap.wav", volume: 0.72 },
  { frame: LEAVE - 2, duration: 90, file: "unseen-love-extended/sfx/sfx-footsteps-soft.wav", volume: 0.55 },
];

export const WebtoonSerana: React.FC = () => {
  const frame = useCurrentFrame();
  const isInsert = frame >= KEY_INSERT && frame < LEAVE;
  const line = seranaDialogue.find((cue) => frame >= cue.start && frame < cue.start + cue.mouth.length);
  const mouth = line ? line.mouth[frame - line.start] : 0;
  const naraWindow = seranaDialogue.find((cue) => cue.speaker === "Nara" &&
    frame >= cue.start - 10 && frame < cue.start + cue.mouth.length + 9);
  const naraOpacity = naraWindow
    ? fade(frame, naraWindow.start - 10, naraWindow.start) *
      (1 - fade(frame, naraWindow.start + naraWindow.mouth.length, naraWindow.start + naraWindow.mouth.length + 9))
    : 0;
  const reveal = fade(frame, KEY_DROPS - 65, KEY_DROPS);
  const camera = interpolate(frame, [0, LEAVE, OUTRO], [1.02, 1.075, 1], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "#10151f", overflow: "hidden" }}>
      <Audio src={staticFile("assets/webtoon-serana/serana.mp3")} trimBefore={MUSIC_START}
        volume={(f) => {
          const duck = Math.max(...seranaDialogue.map((cue) =>
            fade(f, cue.start - 11, cue.start) * (1 - fade(f, cue.start + cue.mouth.length, cue.start + cue.mouth.length + 18))));
          const music = interpolate(f, [0, 22, LEAVE, LEAVE + 30], [0, 0.49, 0.49, 0.72], clamp);
          return music * (1 - 0.78 * duck) * (1 - fade(f, OUTRO + 12, WEBTOON_SERANA_FRAMES - 3));
        }} />
      {seranaDialogue.map((cue) => (
        <Sequence key={cue.file} from={cue.start} durationInFrames={cue.mouth.length}>
          <Audio src={staticFile(`assets/webtoon-serana/audio/${cue.file}`)} volume={0.94} />
        </Sequence>
      ))}
      {soundCues.map((cue) => (
        <Sequence key={cue.frame} from={cue.frame} durationInFrames={cue.duration}>
          <Audio src={staticFile(`assets/${cue.file}`)} volume={cue.volume} />
        </Sequence>
      ))}
      {frame < OUTRO && (
        <>
          <AbsoluteFill style={{ transform: `scale(${camera})`, opacity: 1 - fade(frame, OUTRO - 20, OUTRO) }}>
            <Porch frame={frame} hasKey={frame >= KEY_DROPS} showRaka={frame < LEAVE}
              mouth={line?.speaker === "Raka" && !line.thought ? mouth : 0} />
          </AbsoluteFill>
          {naraOpacity > 0 && (
            <AbsoluteFill style={{ opacity: naraOpacity, backgroundColor: "#101825", transform: `scale(${camera})` }}>
              <BgCoffeeShopRain frame={frame} />
              <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
                <WebtoonNaraCasual frame={frame} x={575} y={1275} scale={1.65} lookX={-6} mood="neutral" mouthOpen={mouth} />
              </svg>
            </AbsoluteFill>
          )}
          {frame < INTRO_END && (
            <Text bottom={1360} opacity={fade(frame, 5, 24) * (1 - fade(frame, 114, INTRO_END))}>Gue masih simpan<br />kunci rumah lo.</Text>
          )}
          {isInsert && (
            <AbsoluteFill style={{ background: "radial-gradient(ellipse at 62% 43%, #563B37, #141823 72%)" }}>
              <svg viewBox="0 0 1080 1920" width="1080" height="1920">
                <ellipse cx={557} cy={1150} rx={338} ry={58} fill="#181922" />
                <path d="M285 810H835L770 1085Q560 1160 350 1085Z" fill="#986457" />
                <path d="M310 865L365 1069Q455 1102 546 1108" fill="none" stroke="#B57B6C" strokeWidth={8} />
                <ellipse cx={560} cy={811} rx={275} ry={58} fill="#BC867A" />
                <ellipse cx={560} cy={816} rx={245} ry={40} fill="#49362F" />
                <path d="M697 811Q668 624 763 531M696 751Q755 681 832 681" fill="none" stroke="#718977" strokeWidth={15} />
                <path d="M748 549Q724 515 786 466Q806 519 748 549M807 683Q838 638 895 661Q864 706 807 683" fill="#607D69" />
                <g transform={`translate(${460 + 90 * reveal}, ${560 + 248 * reveal}) rotate(${-29 + 43 * reveal}) scale(1.9)`}><Key /></g>
                <path d="M0 582L315 527Q359 500 399 518L461 539Q481 552 462 571L408 578Q391 618 341 625L0 740Z"
                  fill="#C6967F" opacity={1 - fade(frame, KEY_DROPS - 38, KEY_DROPS + 8)}
                  transform={`translate(${-175 * reveal}, ${-50 * reveal})`} />
              </svg>
            </AbsoluteFill>
          )}
          {line && (
            <ChibiBubble text={line.text} x={line.speaker === "Raka" ? 409 : 607} y={560}
              thought={line.thought} tailDir={line.speaker === "Raka" ? "left" : "center"} opacity={
                fade(frame, line.start, line.start + 5) *
                (1 - fade(frame, line.start + line.mouth.length - 6, line.start + line.mouth.length))
              } />
          )}
          {frame >= LEAVE && <Text bottom={340} opacity={fade(frame, LEAVE + 22, LEAVE + 55) * (1 - fade(frame, OUTRO - 28, OUTRO))}>Malam itu, gue pulang.<br />Ke rumah gue sendiri.</Text>}
          <FilmGrainOverlay frame={frame} />
        </>
      )}
      {frame >= OUTRO && (
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #C7D3DF, #E1E7ED 55%, #F2ECE2)" }}>
          <AOERVERSEMinimalLockup opacity={1} progress={fade(frame, OUTRO, OUTRO + 48)} frame={frame - OUTRO} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
