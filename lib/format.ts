// "Ada Lovelace" becomes "AL"
export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// The same name always gets the same avatar colour
const AVATAR_COLOURS = ["#0B5224", "#55834C", "#C98F14", "#2F6B3A", "#7A8F3B", "#1E3D27"];
export function avatarColour(name: string): string {
  const sum = [...name].reduce((total, letter) => total + letter.charCodeAt(0), 0);
  return AVATAR_COLOURS[sum % AVATAR_COLOURS.length];
}
