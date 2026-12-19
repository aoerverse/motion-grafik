import {
  AbsoluteFill,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { AVBedroomNight } from "../shared/AOEREnvironments2D";

const duration = 240;

export const HalLRenderDemo = () => {
  const frame = useCurrentFrame();
  const titleOpacity = interpolate(frame, [10, 40, 206, 239], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#181C24", overflow: "hidden" }}>
      <AbsoluteFill
        style={{ transform: `scale(${interpolate(frame, [0, duration], [1, 1.1])})` }}
      >
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <AVBedroomNight floorY={1420} />
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(transparent 55%, #181C24 100%)" }} />
      <div
        style={{
          position: "absolute",
          left: 88,
          right: 88,
          bottom: 178,
          color: "#F5EFE4",
          fontFamily: "Georgia, serif",
          fontSize: 88,
          lineHeight: 1.08,
          opacity: titleOpacity,
        }}
      >
        Yang Masih Tinggal
      </div>
      <Audio
        src={staticFile("assets/webtoon-hal-l/hal-l.mp3")}
        volume={(audioFrame) =>
          interpolate(audioFrame, [0, 12, 210, duration - 1], [0, 0.8, 0.8, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
      />
    </AbsoluteFill>
  );
};
