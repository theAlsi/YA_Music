export const normalizedTitleTrack = (title: string) =>
  title
    .trim()
    .replace(/\s+/g, '_')
    .replace(/[\/:*?"<>|]/g, '') + '.m4a';
