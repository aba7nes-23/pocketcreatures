/**
 * Semantic design tokens for the mobile app.
 *
 * These tokens mirror the naming conventions used in web artifacts (index.css)
 * so that multi-artifact projects share a cohesive visual identity.
 *
 * Replace the placeholder values below with values that match the project's
 * brand. If a sibling web artifact exists, read its index.css and convert the
 * HSL values to hex so both artifacts use the same palette.
 *
 * To add dark mode, add a `dark` key with the same token names.
 * The useColors() hook will automatically pick it up.
 */

const colors = {
  light: {
    // Legacy aliases (kept for backward compatibility)
    text: '#f3f6f7',
    tint: '#8de5bd',

    // Core surfaces
    background: '#07111b',
    foreground: '#f3f6f7',

    // Cards / elevated surfaces
    card: '#111f2d',
    cardForeground: '#f3f6f7',

    // Primary action color (buttons, links, active states)
    primary: '#8de5bd',
    primaryForeground: '#07111b',

    // Secondary / less-emphasis interactive surfaces
    secondary: '#1a2a38',
    secondaryForeground: '#e9eff2',

    // Muted / subdued elements (dividers, timestamps, placeholders)
    muted: '#152432',
    mutedForeground: '#9aabba',

    // Accent highlights (badges, selected items, focus rings)
    accent: '#ff9f72',
    accentForeground: '#07111b',

    // Destructive actions (delete, error states)
    destructive: '#f17b78',
    destructiveForeground: '#07111b',

    // Borders and input outlines
    border: '#293c4b',
    input: '#293c4b',

    // Game-specific accents
    success: '#8de5bd',
    warning: '#f6c86b',
    glow: '#70d9d4',
    creatureBody: '#b7f0d5',
    creatureInk: '#173b43',
    creatureAccent: '#ff9f72',
    creatureAlt: '#a9a2ff',
    surfaceRaised: '#1a2c3b',
  },

  // Border radius (in px). Sync from the sibling web artifact's --radius
  // CSS variable. This value applies to cards, buttons, inputs, and modals.
  radius: 18,
};

export default colors;
