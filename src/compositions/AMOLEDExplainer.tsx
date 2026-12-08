
import { Sequence, Audio, staticFile } from "remotion";

import { Scene01Hook } from "../scenes/Scene01Hook";
import { Scene02MacroDive } from "../scenes/Scene02MacroDive";
import { Scene03RGBSubpixels } from "../scenes/Scene03RGBSubpixels";
import { Scene04OrganicLayer } from "../scenes/Scene04OrganicLayer";
import { Scene05TFTMatrix } from "../scenes/Scene05TFTMatrix";
import { Scene06ColorMixing } from "../scenes/Scene06ColorMixing";
import { Scene07MagicOfBlack } from "../scenes/Scene07MagicOfBlack";
import { Scene08PerfectBlack } from "../scenes/Scene08PerfectBlack";
import { Scene09LCDComparison } from "../scenes/Scene09LCDComparison";
import { Scene10Closing } from "../scenes/Scene10Closing";

export const AMOLEDExplainer: React.FC = () => {
  return (
    <>
      {/* Voice Over - MF-P001 */}
      <Sequence from={10}>
  <Audio src={staticFile("audio/vo-mf001.mp3")} />
</Sequence>

      {/* Scene 01 - Hook */}
      <Sequence from={0} durationInFrames={150}>
        <Scene01Hook />
      </Sequence>

      {/* Scene 02 - Macro Dive */}
      <Sequence from={150} durationInFrames={120}>
        <Scene02MacroDive />
      </Sequence>

      {/* Scene 03 - RGB Subpixels */}
      <Sequence from={270} durationInFrames={180}>
        <Scene03RGBSubpixels />
      </Sequence>

      {/* Scene 04 - Organic Layer */}
      <Sequence from={450} durationInFrames={240}>
        <Scene04OrganicLayer />
      </Sequence>

      {/* Scene 05 - TFT Matrix */}
      <Sequence from={690} durationInFrames={210}>
        <Scene05TFTMatrix />
      </Sequence>

      {/* Scene 06 - Color Mixing */}
      <Sequence from={900} durationInFrames={180}>
        <Scene06ColorMixing />
      </Sequence>

      {/* Scene 07 - Magic of Black */}
      <Sequence from={1080} durationInFrames={120}>
        <Scene07MagicOfBlack />
      </Sequence>

      {/* Scene 08 - Perfect Black */}
      <Sequence from={1200} durationInFrames={180}>
        <Scene08PerfectBlack />
      </Sequence>

      {/* Scene 09 - LCD Comparison */}
      <Sequence from={1380} durationInFrames={150}>
        <Scene09LCDComparison />
      </Sequence>

      {/* Scene 10 - Closing */}
      <Sequence from={1530} durationInFrames={120}>
        <Scene10Closing />
      </Sequence>
    </>
  );
};
