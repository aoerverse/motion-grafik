import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { WebtoonAboutYou } from "./WebtoonAboutYou";

export const AboutYouRenderDemo = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 18, 150, 177], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <WebtoonAboutYou />
      <div
        style={{
          position: "absolute",
          top: 130,
          left: 72,
          right: 72,
          color: "#F5EFE4",
          fontFamily: "Georgia, serif",
          fontSize: 76,
          textAlign: "center",
          textShadow: "0 4px 24px #181C24",
          opacity,
        }}
      >
        Masih Tentang Kamu
      </div>
    </AbsoluteFill>
  );
};
