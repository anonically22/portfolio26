/**
 * Simple conditional classname concatenator.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
