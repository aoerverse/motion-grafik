const { writeFile } = require("node:fs/promises");

async function main() {
  const [command, voiceId, outputPath, dialogue] = process.argv.slice(2);
  if (command !== "check" && !(command === "speak" && voiceId && outputPath && dialogue?.trim())) {
    throw new Error('Usage: node --env-file-if-exists=.env scripts/elevenlabs-vo.js check | speak <voiceId> <output.mp3> "<dialogue>"');
  }

  const apiKey = process.env.ELEVENLABS_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("Set ELEVENLABS_API_KEY in your environment or local .env file.");
  }

  const headers = { "xi-api-key": apiKey };
  const options = { headers, signal: AbortSignal.timeout(60000) };
  let endpoint = "/v1/models";
  if (command === "speak") {
    endpoint = `/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`;
    headers["Content-Type"] = "application/json";
    options.method = "POST";
    options.body = JSON.stringify({
      text: dialogue,
      model_id: "eleven_multilingual_v2",
    });
  }

  const response = await fetch(`https://api.elevenlabs.io${endpoint}`, options);
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const status = body?.detail?.status;
    const code = typeof status === "string" && /^[a-z_]{1,80}$/.test(status) ? ` (${status})` : "";
    throw new Error(`ElevenLabs returned HTTP ${response.status} for ${command}${code}.`);
  }

  if (command === "check") {
    await response.json();
    console.log("ElevenLabs connection verified.");
    return;
  }

  const audio = Buffer.from(await response.arrayBuffer());
  await writeFile(outputPath, audio, { flag: "wx" });
  console.log(`Saved ${outputPath}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
