const colors = ["bone", "dusk", "kecak", "mango"] as const;

/** Folders take turns with the four colors, so a new photo needs no color of its own. */
export const folderColor = (index: number) => `var(--color-${colors[index % colors.length]})`;
