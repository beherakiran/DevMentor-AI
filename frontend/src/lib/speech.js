const MIN_SECONDS = 0.5;
const MIN_VOLUME = 0.01;

export async function hasSound(recording) {
  if (recording.size === 0) return false;

  const context = new AudioContext();
  try {
    const audio = await context.decodeAudioData(await recording.arrayBuffer());
    if (audio.duration < MIN_SECONDS) return false;
    return audio
      .getChannelData(0)
      .some((sample) => Math.abs(sample) > MIN_VOLUME);
  } catch {
    return true;
  } finally {
    context.close();
  }
}

export function toSentences(markdown) {
  return markdown
    .replace(/```[\s\S]*?(```|$)/g, "\nThe code is shown on the screen.\n")
    .replace(/\s*\[Source \d+\]/g, "")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s*(#{1,6}|[-*+]|>)\s+/gm, "")
    .replace(/\*\*|`/g, "")
    .split(/\n+|(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}
