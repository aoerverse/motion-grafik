import React from "react";
import { AbsoluteFill, Composition, Sequence } from "remotion";

import { AMOLEDExplainer } from "./compositions/AMOLEDExplainer";
import { AOERVERSE004 } from "./compositions/AOERVERSE004";
import { AOERVERSE005 } from "./compositions/AOERVERSE005";
import { AOERVERSE006 } from "./compositions/AOERVERSE006";
import { AOERVERSE007 } from "./compositions/AOERVERSE007";
import { AOERVERSE008 } from "./compositions/AOERVERSE008";
import { AOERVERSE009 } from "./compositions/AOERVERSE009";
import { AOERVERSE010 } from "./compositions/AOERVERSE010";
import { AOERVERSE011 } from "./compositions/AOERVERSE011";
import { AOERVERSE012 } from "./compositions/AOERVERSE012";
import { AOERVERSE013 } from "./compositions/AOERVERSE013";
import { AOERVERSE014 } from "./compositions/AOERVERSE014";
import { AOERVERSE015 } from "./compositions/AOERVERSE015";
import { AOERVERSE016 } from "./compositions/AOERVERSE016";
import { AOERVERSE017 } from "./compositions/AOERVERSE017";
import { AOERVERSE018 } from "./compositions/AOERVERSE018";
import { AOERVERSE019 } from "./compositions/AOERVERSE019";
import { AOERVERSE020 } from "./compositions/AOERVERSE020";
import { AOERVERSE021 } from "./compositions/AOERVERSE021";
import { AOERVERSE022 } from "./compositions/AOERVERSE022";
import { AOERVERSE023 } from "./compositions/AOERVERSE023";
import { AOERVERSE024 } from "./compositions/AOERVERSE024";
import { AOERVERSE025 } from "./compositions/AOERVERSE025";
import { AOERVERSE026 } from "./compositions/AOERVERSE026";
import { AOERVERSE027 } from "./compositions/AOERVERSE027";
import { AOERVERSE028 } from "./compositions/AOERVERSE028";
import { AOERVERSE029 } from "./compositions/AOERVERSE029";
import { AOERVERSE030 } from "./compositions/AOERVERSE030";
import { AOERVERSE031 } from "./compositions/AOERVERSE031";
import { AOERVERSE032 } from "./compositions/AOERVERSE032";
import { AOERVERSE033 } from "./compositions/AOERVERSE033";
import { AOERVERSE034 } from "./compositions/AOERVERSE034";
import { AOERVERSE035 } from "./compositions/AOERVERSE035";
import { AOERVERSE036 } from "./compositions/AOERVERSE036";
import { AOERVERSE037 } from "./compositions/AOERVERSE037";
import { AOERVERSE038 } from "./compositions/AOERVERSE038";
import { AOERVERSE039 } from "./compositions/AOERVERSE039";
import { AOERVERSE040 } from "./compositions/AOERVERSE040";
import { AOERVERSE041 } from "./compositions/AOERVERSE041";
import { AOERVERSE042 } from "./compositions/AOERVERSE042";
import { AOERVERSE043 } from "./compositions/AOERVERSE043";
import { AOERVERSE044 } from "./compositions/AOERVERSE044";
import { AOERVERSE045 } from "./compositions/AOERVERSE045";
import { AOERVERSE046 } from "./compositions/AOERVERSE046";
import { AOERVERSE047 } from "./compositions/AOERVERSE047";
import { AOERVERSE048 } from "./compositions/AOERVERSE048";
import { AOERVERSEV3Showcase } from "./compositions/AOERVERSEV3Showcase";
import { AOERTECH001 } from "./compositions/AOERTECH001";
import { AOERTECH002 } from "./compositions/AOERTECH002";
import { AOERTECH003 } from "./compositions/AOERTECH003";
import { AOERTECHProfilePicture } from "./shared/TechBlueprint";
import { CalmExplainer01 } from "./compositions/CalmExplainer01";

// MF-P002 — HOW THE INTERNET WORKS
import { Scene01Hook as Scene01EP001 } from "./scenes/mf002/Scene01Hook";
import { Scene02Signal } from "./scenes/mf002/Scene02Signal";
import { Scene03DNS } from "./scenes/mf002/Scene03DNS";
import { Scene04Packets } from "./scenes/mf002/Scene04Packets";
import { Scene05Routing } from "./scenes/mf002/Scene05Routing";
import { Scene06Fiber } from "./scenes/mf002/Scene06Fiber";
import { Scene07Server } from "./scenes/mf002/Scene07Server";
import { Scene08Response } from "./scenes/mf002/Scene08Response";
import { Scene09Browser } from "./scenes/mf002/Scene09Browser";
import { Scene10Closing as Scene10ClosingEP001 } from "./scenes/mf002/Scene10Closing";

// MF-P003 — HOW QR CODES STORE INFORMATION
import { Scene01Hook } from "./scenes/mf003/Scene01Hook";
import Scene02Origin from "./scenes/mf003/Scene02Origin";
import Scene03Structure from "./scenes/mf003/Scene03Structure";
import Scene04FinderPatterns from "./scenes/mf003/Scene04FinderPatterns";
import Scene05DataEncoding from "./scenes/mf003/Scene05DataEncoding";
import Scene06BuildingCode from "./scenes/mf003/Scene06BuildingCode";
import Scene07Scanning from "./scenes/mf003/Scene07Scanning";
import Scene08Decoding from "./scenes/mf003/Scene08Decoding";
import Scene09ErrorCorrection from "./scenes/mf003/Scene09ErrorCorrection";
import Scene10Finale from "./scenes/mf003/Scene10Finale";

const MF002 = () => (
  <AbsoluteFill style={{ backgroundColor: "#050A13" }}>
    <Sequence durationInFrames={210}>
      <Scene01EP001 />
    </Sequence>

    <Sequence from={210} durationInFrames={270}>
      <Scene02Signal />
    </Sequence>

    <Sequence from={480} durationInFrames={360}>
      <Scene03DNS />
    </Sequence>

    <Sequence from={840} durationInFrames={300}>
      <Scene04Packets />
    </Sequence>

    <Sequence from={1140} durationInFrames={330}>
      <Scene05Routing />
    </Sequence>

    <Sequence from={1470} durationInFrames={330}>
      <Scene06Fiber />
    </Sequence>

    <Sequence from={1800} durationInFrames={300}>
      <Scene07Server />
    </Sequence>

    <Sequence from={2100} durationInFrames={240}>
      <Scene08Response />
    </Sequence>

    <Sequence from={2340} durationInFrames={210}>
      <Scene09Browser />
    </Sequence>

    <Sequence from={2550} durationInFrames={150}>
      <Scene10ClosingEP001 />
    </Sequence>
  </AbsoluteFill>
);

const MF003 = () => (
  <AbsoluteFill style={{ backgroundColor: "#101114" }}>
    <Sequence durationInFrames={450}>
      <Scene01Hook />
    </Sequence>

    <Sequence from={450} durationInFrames={450}>
      <Scene02Origin />
    </Sequence>

    <Sequence from={900} durationInFrames={450}>
      <Scene03Structure />
    </Sequence>

    <Sequence from={1350} durationInFrames={450}>
      <Scene04FinderPatterns />
    </Sequence>

    <Sequence from={1800} durationInFrames={450}>
      <Scene05DataEncoding />
    </Sequence>

    <Sequence from={2250} durationInFrames={450}>
      <Scene06BuildingCode />
    </Sequence>

    <Sequence from={2700} durationInFrames={450}>
      <Scene07Scanning />
    </Sequence>

    <Sequence from={3150} durationInFrames={450}>
      <Scene08Decoding />
    </Sequence>

    <Sequence from={3600} durationInFrames={450}>
      <Scene09ErrorCorrection />
    </Sequence>

    <Sequence from={4050} durationInFrames={450}>
      <Scene10Finale />
    </Sequence>
  </AbsoluteFill>
);

export const MyComposition = () => (
  <>
    <Composition
      id="MF-P001"
      component={AMOLEDExplainer}
      durationInFrames={1650}
      fps={30}
      width={1080}
      height={1920}
    />

    <Composition
      id="MF-P002"
      component={MF002}
      durationInFrames={2700}
      fps={30}
      width={1080}
      height={1920}
    />

    <Composition
      id="MF-P003"
      component={MF003}
      durationInFrames={4500}
      fps={30}
      width={1080}
      height={1920}
    />

    <Composition
      id="AOERVERSE-004"
      component={AOERVERSE004}
      durationInFrames={3470}
      fps={30}
      width={1080}
      height={1920}
    />

    <Composition
      id="AOERVERSE-005"
      component={AOERVERSE005}
      durationInFrames={3750}
      fps={30}
      width={1080}
      height={1920}
    />

    <Composition
      id="AOERVERSE-006"
      component={AOERVERSE006}
      durationInFrames={3830}
      fps={30}
      width={1080}
      height={1920}
    />

    <Composition
      id="AOERVERSE-007"
      component={AOERVERSE007}
      durationInFrames={4540}
      fps={30}
      width={1080}
      height={1920}
    />

    <Composition
      id="AOERVERSE-008"
      component={AOERVERSE008}
      durationInFrames={3420}
      fps={30}
      width={1080}
      height={1920}
    />

    <Composition
      id="AOERVERSE-009"
      component={AOERVERSE009}
      durationInFrames={3560}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    <Composition
      id="AOERVERSE-010"
      component={AOERVERSE010}
      durationInFrames={3280}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    <Composition
      id="AOERVERSE-011"
      component={AOERVERSE011}
      durationInFrames={3390}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    <Composition
      id="AOERVERSE-012"
      component={AOERVERSE012}
      durationInFrames={3110}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    <Composition
      id="AOERVERSE-013"
      component={AOERVERSE013}
      durationInFrames={3130}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    <Composition
      id="AOERVERSE-014"
      component={AOERVERSE014}
      durationInFrames={3080}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    <Composition
      id="AOERVERSE-015"
      component={AOERVERSE015}
      durationInFrames={3290}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    <Composition
      id="AOERVERSE-016"
      component={AOERVERSE016}
      durationInFrames={3405}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    <Composition
      id="AOERVERSE-017"
      component={AOERVERSE017}
      durationInFrames={3455}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    <Composition
      id="CalmExplainer-01"
      component={CalmExplainer01}
      durationInFrames={2700}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    <Composition
      id="AOERVERSE-018"
      component={AOERVERSE018}
      durationInFrames={2700}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    <Composition
      id="AOERVERSE-019"
      component={AOERVERSE019}
      durationInFrames={3020}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    <Composition
      id="AOERVERSE-020"
      component={AOERVERSE020}
      durationInFrames={2960}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    <Composition
      id="AOERVERSE-021"
      component={AOERVERSE021}
      durationInFrames={3060}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    <Composition
      id="AOERVERSE-022"
      component={AOERVERSE022}
      durationInFrames={3600}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    <Composition
      id="AOERVERSE-023"
      component={AOERVERSE023}
      durationInFrames={3550}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    <Composition
      id="AOERVERSE-024"
      component={AOERVERSE024}
      durationInFrames={3600}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    {/* AOERVERSE EP025 — Bukan Sedih, Bukan Senang, Cuma Hampa */}
    <Composition
      id="AOERVERSE-025"
      component={AOERVERSE025}
      durationInFrames={3880}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    {/* AOERVERSE EP026 — Ngetik Chat Panjang, Lalu Dihapus Lagi */}
    <Composition
      id="AOERVERSE-026"
      component={AOERVERSE026}
      durationInFrames={4080}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    {/* AOERVERSE EP027 — Selalu Merasa Bersalah Kalau Lagi Istirahat */}
    <Composition
      id="AOERVERSE-027"
      component={AOERVERSE027}
      durationInFrames={4080}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    {/* AOERVERSE EP028 — Pernah Sedekat Nadi, Sekarang Cuma Saling Nonton Story */}
    <Composition
      id="AOERVERSE-028"
      component={AOERVERSE028}
      durationInFrames={4100}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    {/* AOERVERSE EP029 — Bunglon Emosional */}
    <Composition
      id="AOERVERSE-029"
      component={AOERVERSE029}
      durationInFrames={4500}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    {/* AOERVERSE EP030 — Allostatic Overload */}
    <Composition
      id="AOERVERSE-030"
      component={AOERVERSE030}
      durationInFrames={4250}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    {/* AOERVERSE EP031 — The Phantom Life */}
    <Composition
      id="AOERVERSE-031"
      component={AOERVERSE031}
      durationInFrames={4420}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    {/* AOERVERSE EP032 — Alexithymia */}
    <Composition
      id="AOERVERSE-032"
      component={AOERVERSE032}
      durationInFrames={4050}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    {/* AOERVERSE EP033 — Anhedonia */}
    <Composition
      id="AOERVERSE-033"
      component={AOERVERSE033}
      durationInFrames={4650}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    {/* AOERVERSE EP034 — Susah Memaafkan Diri Sendiri (Shame Loop / Rainy Night Dark-Stage) */}
    <Composition
      id="AOERVERSE-034"
      component={AOERVERSE034}
      durationInFrames={2910}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    {/* AOERVERSE EP035 — Kenapa Satu Kritik Kecil Bisa Menghapus Seratus Pujian? (Editorial Paper Template) */}
    <Composition
      id="AOERVERSE-035"
      component={AOERVERSE035}
      durationInFrames={3630}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    {/* AOERVERSE EP036 — Impostor Phenomenon: Cuma Hoki vs Gak Mampu */}
    <Composition
      id="AOERVERSE-036"
      component={AOERVERSE036}
      durationInFrames={2880}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    {/* AOERVERSE EP037 — Ironic Process Theory (White Bear Effect) */}
    <Composition
      id="AOERVERSE-037"
      component={AOERVERSE037}
      durationInFrames={3285}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    {/* AOERVERSE EP038 — Emotional Caretaker (The Listener's Loneliness) */}
    <Composition
      id="AOERVERSE-038"
      component={AOERVERSE038}
      durationInFrames={3045}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    {/* AOERVERSE EP039 — The Hidden Detour (Jalan Memutar & Jurang Tersembunyi) */}
    <Composition
      id="AOERVERSE-039"
      component={AOERVERSE039}
      durationInFrames={2450}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    {/* AOERVERSE EP040 — Hindsight Nostalgia (Momen Biasa yang Ternyata Hari Terbaik) */}
    <Composition
      id="AOERVERSE-040"
      component={AOERVERSE040}
      durationInFrames={2960}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    {/* AOERVERSE EP041 — Post-Breakup Rosy Retrospection (Female VO Sulafat, Under 58s, About You Vibe) */}
    <Composition
      id="AOERVERSE-041"
      component={AOERVERSE041}
      durationInFrames={1730}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: false,
      }}
    />

    {/* AOERVERSE EP042 — Masih Hidup di Bagian Masa Lalu (2-Voice Dual Timeline, 77.00s) */}
    <Composition
      id="AOERVERSE-042"
      component={AOERVERSE042}
      durationInFrames={2310}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: false,
        showSafeZoneGuide: false,
        enableMusic: false,
      }}
    />

    {/* AOERVERSE EP043 — Yang Belum Sempat Kita Selesaikan (5 Scenes, 4-Char Cast, 113.00s) */}
    <Composition
      id="AOERVERSE-043"
      component={AOERVERSE043}
      durationInFrames={3390}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: false,
        showSafeZoneGuide: false,
        enableMusic: false,
      }}
    />

    {/* AOERVERSE EP044 — When Yah? (6 Scenes, Dual-Voice Narrator + Inner Voice, 159.50s) */}
    <Composition
      id="AOERVERSE-044"
      component={AOERVERSE044}
      durationInFrames={4785}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: false,
        showSafeZoneGuide: false,
        enableMusic: false,
      }}
    />

    {/* AOERVERSE EP045 — Merindukan Versi Diri Sendiri (6 Scenes, Dual-Voice, 164.00s) */}
    <Composition
      id="AOERVERSE-045"
      component={AOERVERSE045}
      durationInFrames={4920}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: false,
        showSafeZoneGuide: false,
        enableMusic: false,
      }}
    />

    {/* AOERVERSE EP046 — Masih Sayang, Tapi Tidak Bisa Bersama (6 Scenes, Split-Screen + Articulated Walk + Bubbles, 167.00s) */}
    <Composition
      id="AOERVERSE-046"
      component={AOERVERSE046}
      durationInFrames={5010}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: false,
        showSafeZoneGuide: false,
        enableMusic: false,
      }}
    />

    {/* AOERVERSE EP047 — Ternyata Melepaskan Tidak Sesederhana Pergi (6 Scenes + Ending Quote + Outro, 105.00s) */}
    <Composition
      id="AOERVERSE-047"
      component={AOERVERSE047}
      durationInFrames={3150}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: false,
        showSafeZoneGuide: false,
        enableMusic: false,
      }}
    />

    {/* AOERVERSE EP048 — Kenapa Jalan Pulang Selalu Terasa Lebih Cepat daripada Jalan Pergi? (Return Trip Effect, 93.00s) */}
    <Composition
      id="AOERVERSE-048"
      component={AOERVERSE048}
      durationInFrames={2790}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: false,
        showSafeZoneGuide: false,
        enableMusic: false,
      }}
    />

    {/* AOERVERSE V3 Visual System Reference Showcase (Characters, Poses, Buildings, Rooms) */}
    <Composition
      id="AOERVERSE-V3-Showcase"
      component={AOERVERSEV3Showcase}
      durationInFrames={180}
      fps={30}
      width={1080}
      height={1920}
    />

    {/* AOERTECH Brand Profile Picture (1080x1080 Square) */}
    <Composition
      id="AOERTECH-Profile"
      component={AOERTECHProfilePicture}
      durationInFrames={30}
      fps={30}
      width={1080}
      height={1080}
    />

    {/* AOERTECH EP001 — Cara Kerja PC Gaming */}
    <Composition
      id="AOERTECH-001"
      component={AOERTECH001}
      durationInFrames={3220}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    {/* AOERTECH EP002 — Kamera Depan HP vs Cermin */}
    <Composition
      id="AOERTECH-002"
      component={AOERTECH002}
      durationInFrames={3370}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />

    {/* AOERTECH EP003 — Kamera HP di Tempat Gelap */}
    <Composition
      id="AOERTECH-003"
      component={AOERTECH003}
      durationInFrames={3760}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        showSubtitles: true,
        showSafeZoneGuide: false,
        enableMusic: true,
      }}
    />
  </>
);