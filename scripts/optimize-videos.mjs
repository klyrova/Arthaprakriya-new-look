import { spawnSync } from "node:child_process";
import ffmpegPath from "ffmpeg-static";
import fs from "node:fs";

const videos = [
  ["src/assets/question-8061019.mp4", "src/assets/question-8061019-720.mp4"],
  ["src/assets/question-13003287.mp4", "src/assets/question-13003287-720.mp4"],
  ["src/assets/question-13978244.mp4", "src/assets/question-13978244-720.mp4"],
];

for (const [input, output] of videos) {
  if (!fs.existsSync(input)) continue;
  fs.rmSync(output, { force: true });
  const result = spawnSync(ffmpegPath, [
    "-i", input,
    "-an",
    "-vf", "scale='min(1280,iw)':-2",
    "-c:v", "libx264",
    "-preset", "medium",
    "-crf", "25",
    "-b:v", "1500k",
    "-maxrate", "1500k",
    "-bufsize", "3000k",
    "-movflags", "+faststart",
    "-y", output,
  ], { stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
