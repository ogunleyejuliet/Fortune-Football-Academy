import tokensJson from "../../design-tokens/design-tokens.json";

export interface TokenLeaf<T = string | number> {
  type: string;
  value: T;
  description?: string | null;
}

export interface FontStyleValue {
  fontSize: number;
  fontFamily: string;
  fontWeight: number;
  letterSpacing: number;
  lineHeight: number;
}

export interface ShadowValue {
  shadowType: string;
  radius: number;
  color: string;
  offsetX: number;
  offsetY: number;
  spread: number;
}

/** Matches `slug` in `scripts/tokens.mjs` so CSS variable names match `styles/tokens.css`. */
export function tokenSlug(value: string): string {
  return value
    .replace(/([a-z])([A-Z0-9])/g, "$1-$2")
    .replace(/ /g, "-")
    .toLowerCase();
}

export function normalizeHex(value: string): string {
  return (value.length === 9 && value.toLowerCase().endsWith("ff")
    ? value.slice(0, 7)
    : value
  ).toUpperCase();
}

function getByPath(obj: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, part) => {
    if (acc && typeof acc === "object" && part in acc) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, obj);
}

export function resolveAliasPath(aliasValue: string): string | null {
  const match = /^\{([^{}]+)\}$/.exec(aliasValue);
  return match ? match[1] : null;
}

export function getPrimitiveFamilies() {
  const keyColors = tokensJson.primitives["key colors"] as Record<string, TokenLeaf<string>>;
  const palettes = tokensJson.primitives["color palettes"] as Record<
    string,
    Record<string, TokenLeaf<string>>
  >;

  const keyEntries = Object.entries(keyColors).map(([name, token]) => ({
    name,
    cssVar: `--key-${tokenSlug(name)}`,
    hex: normalizeHex(token.value),
    path: `primitives.key colors.${name}`,
  }));

  const paletteFamilies = Object.entries(palettes).map(([family, tones]) => ({
    family,
    tokens: Object.entries(tones).map(([tone, token]) => ({
      tone,
      cssVar: `--${tokenSlug(tone)}`,
      hex: normalizeHex(token.value),
      path: `primitives.color palettes.${family}.${tone}`,
    })),
  }));

  return { keyEntries, paletteFamilies };
}

const ROLE_USAGE: Record<string, string> = {
  primary: "Fill the main action, such as Renew membership. Use for visible focus rings.",
  "on-primary": "Set the main button label and icon.",
  "primary-container": "Highlight a selected navigation item or roster row.",
  "on-primary-container": "Label the selected item on its highlighted fill.",
  secondary: "Fill a supporting action, such as View details.",
  "on-secondary": "Set text and icons on a secondary action.",
  "secondary-container": "Group information such as training instructions.",
  "on-secondary-container": "Set the heading, message and icon inside an information panel.",
  tertiary: "Emphasise a player achievement.",
  "on-tertiary": "Label an achievement on the strong tertiary fill.",
  "tertiary-container": "Highlight a milestone in a progress summary.",
  "on-tertiary-container": "Set milestone text and icons inside the summary.",
  error: "Mark invalid fields or fill a destructive action.",
  "on-error": "Label a destructive action on the error fill.",
  "error-container": "Group validation failures or a failed payment message.",
  "on-error-container": "Describe the problem and recovery step on the error panel.",
  warning: "Draw attention to a time-sensitive issue, such as an approaching expiry.",
  "on-warning": "Label a filled warning badge.",
  "warning-container": "Show a caution panel before a consequential action.",
  "on-warning-container": "Explain the consequence inside the warning panel.",
  success: "Mark a confirmed outcome, such as a recorded payment.",
  "on-success": "Label a filled confirmation badge.",
  "success-container": "Show a confirmation panel after a successful operation.",
  "on-success-container": "Describe the confirmed result on the success panel.",
  accent: "Use for the goalkeeper colour sample in kit artwork.",
  "on-accent": "Label a solid goalkeeper colour sample.",
  "accent-container": "Frame a goalkeeper kit detail in a palette preview.",
  "on-accent-container": "Caption the goalkeeper detail on its tinted panel.",
  background: "Fill the page behind cards and content areas.",
  "on-background": "Set text and icons placed directly on the page.",
  surface: "Fill ordinary cards, input fields and table rows.",
  "on-surface": "Set primary text and icons on these surfaces.",
  "surface-variant": "Distinguish a neutral status label or supporting region.",
  "on-surface-variant": "Use for secondary text, placeholders and neutral badge labels.",
  "surface-dim": "Use the subdued surface for a low-emphasis region.",
  "surface-bright": "Use the brighter surface for a visually prominent region.",
  "surface-container-lowest": "Use the lowest layer for an inset area within a grouped panel.",
  "surface-container-low": "Group related content with minimal separation from the page.",
  "surface-container": "Use for a standard grouped area, such as a table header.",
  "surface-container-high": "Show hover on a row, card or navigation item.",
  "surface-container-highest": "Distinguish disabled controls with on-surface-variant.",
  outline: "Draw field boundaries and control outlines that users need to identify.",
  "outline-variant": "Separate rows and sections with subtle decorative lines.",
  "inverse-surface": "Fill a contrasting toast over the current page.",
  "inverse-on-surface": "Set the toast message and icon.",
  "inverse-primary": "Highlight a link or action inside the inverse surface.",
  shadow: "Base shadow colour. Keep named FFA shadow effects intact.",
  scrim: "Dim content behind a dialog or drawer.",
  "surface-tint": "Tint a raised surface when the design calls for tonal elevation.",
  "primary-fixed": "Keep the academy identity panel fill consistent across themes.",
  "primary-fixed-dim": "Darker fill for a band within the academy identity panel.",
  "on-primary-fixed": "Main title or icon on either primary fixed fill.",
  "on-primary-fixed-variant": "Supporting text or secondary icons on the primary fixed fill.",
  "secondary-fixed": "Keep the training information graphic fill consistent across themes.",
  "secondary-fixed-dim": "Darker fill for a band within the training information graphic.",
  "on-secondary-fixed": "Main title or icon on either secondary fixed fill.",
  "on-secondary-fixed-variant": "Supporting text or secondary icons on the secondary fixed fill.",
  "tertiary-fixed": "Keep the achievement graphic fill consistent across themes.",
  "tertiary-fixed-dim": "Darker fill for a band within the achievement graphic.",
  "on-tertiary-fixed": "Main title or icon on either tertiary fixed fill.",
  "on-tertiary-fixed-variant": "Supporting text or secondary icons on the tertiary fixed fill.",
};

export interface SemanticRoleRow {
  role: string;
  cssVar: string;
  lightRef: string;
  lightHex: string;
  darkRef: string;
  darkHex: string;
  usage: string;
}

export function getSemanticRoles(): SemanticRoleRow[] {
  const lightRoles = tokensJson["color roles"]["color light"] as Record<string, TokenLeaf<string>>;
  const darkRoles = tokensJson["color roles"]["color dark"] as Record<string, TokenLeaf<string>>;

  return Object.keys(lightRoles)
    .sort()
    .map((role) => {
      const lightAlias = resolveAliasPath(lightRoles[role].value) ?? "";
      const darkAlias = resolveAliasPath(darkRoles[role]?.value ?? "") ?? "";
      const lightTarget = getByPath(tokensJson, lightAlias) as TokenLeaf<string> | undefined;
      const darkTarget = getByPath(tokensJson, darkAlias) as TokenLeaf<string> | undefined;

      return {
        role,
        cssVar: `--color-${role}`,
        lightRef: lightAlias.replace("primitives.color palettes.", ""),
        lightHex: lightTarget ? normalizeHex(lightTarget.value) : "UNRESOLVED",
        darkRef: darkAlias.replace("primitives.color palettes.", ""),
        darkHex: darkTarget ? normalizeHex(darkTarget.value) : "UNRESOLVED",
        usage: ROLE_USAGE[role] ?? "Defined in design-tokens.json.",
      };
    });
}

function relativeLuminance(hex: string): number {
  const clean = hex.replace("#", "").slice(0, 6);
  const [r, g, b] = [0, 2, 4].map((i) => {
    const channel = parseInt(clean.slice(i, i + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export const APPROVED_CONTRAST_PAIRS: Array<{ bg: string; fg: string; label: string }> = [
  { bg: "primary", fg: "on-primary", label: "Primary action" },
  { bg: "primary-container", fg: "on-primary-container", label: "Selected nav / row" },
  { bg: "secondary", fg: "on-secondary", label: "Supporting action" },
  { bg: "secondary-container", fg: "on-secondary-container", label: "Information panel" },
  { bg: "tertiary", fg: "on-tertiary", label: "Achievement highlight" },
  { bg: "tertiary-container", fg: "on-tertiary-container", label: "Milestone summary" },
  { bg: "error", fg: "on-error", label: "Destructive action" },
  { bg: "error-container", fg: "on-error-container", label: "Error panel" },
  { bg: "warning", fg: "on-warning", label: "Warning badge" },
  { bg: "warning-container", fg: "on-warning-container", label: "Warning panel" },
  { bg: "success", fg: "on-success", label: "Confirmation badge" },
  { bg: "success-container", fg: "on-success-container", label: "Confirmation panel" },
  { bg: "accent", fg: "on-accent", label: "Goalkeeper sample" },
  { bg: "accent-container", fg: "on-accent-container", label: "Goalkeeper caption" },
  { bg: "background", fg: "on-background", label: "Page text on background" },
  { bg: "surface", fg: "on-surface", label: "Primary text on surface" },
  { bg: "surface", fg: "on-surface-variant", label: "Secondary text on surface" },
  { bg: "inverse-surface", fg: "inverse-on-surface", label: "Toast message" },
  { bg: "primary-fixed", fg: "on-primary-fixed", label: "Primary fixed title" },
  { bg: "secondary-fixed", fg: "on-secondary-fixed", label: "Secondary fixed title" },
  { bg: "tertiary-fixed", fg: "on-tertiary-fixed", label: "Tertiary fixed title" },
];

export interface TypographySpec {
  group: "Display" | "Heading" | "Body" | "Label" | "Caption";
  styleName: string;
  tokenPrefix: string;
  example: string;
  desktop: FontStyleValue;
  tablet: FontStyleValue;
  mobile: FontStyleValue;
}

export function getTypographySpecs(): TypographySpec[] {
  const font = tokensJson.font as Record<
    "desktop" | "tablet" | "mobile",
    Record<string, unknown>
  >;

  const entries: Array<{
    group: TypographySpec["group"];
    path: string[];
    styleName: string;
    example: string;
  }> = [
    { group: "Display", path: ["display", "lg"], styleName: "Display LG", example: "Welcome to Fortune" },
    { group: "Display", path: ["display", "md"], styleName: "Display MD", example: "₦2,450,000" },
    { group: "Display", path: ["display", "sm"], styleName: "Display SM", example: "85 active players" },
    { group: "Heading", path: ["heading", "lg"], styleName: "Heading LG", example: "Player management" },
    { group: "Heading", path: ["heading", "md"], styleName: "Heading MD", example: "Membership overview" },
    { group: "Heading", path: ["heading", "sm"], styleName: "Heading SM", example: "Recent attendance" },
    {
      group: "Body",
      path: ["body", "lg"],
      styleName: "Body LG",
      example: "Manage your child's football development in one place.",
    },
    {
      group: "Body",
      path: ["body", "md"],
      styleName: "Body MD",
      example: "Your membership expires in three days.",
    },
    {
      group: "Body",
      path: ["body", "sm"],
      styleName: "Body SM",
      example: "Payment received via bank transfer.",
    },
    { group: "Label", path: ["label", "lg"], styleName: "Label LG", example: "Renew membership" },
    { group: "Label", path: ["label", "md"], styleName: "Label MD", example: "Player name" },
    { group: "Label", path: ["label", "sm"], styleName: "Label SM", example: "Active" },
    { group: "Caption", path: ["caption"], styleName: "Caption", example: "Updated 5 minutes ago" },
  ];

  return entries.map((entry) => {
    const joined = entry.path.join(".");
    return {
      group: entry.group,
      styleName: entry.styleName,
      tokenPrefix: `--type-${entry.path.join("-")}`,
      example: entry.example,
      desktop: (getByPath(font.desktop, joined) as TokenLeaf<FontStyleValue>).value,
      tablet: (getByPath(font.tablet, joined) as TokenLeaf<FontStyleValue>).value,
      mobile: (getByPath(font.mobile, joined) as TokenLeaf<FontStyleValue>).value,
    };
  });
}

export function getSpacingTokens() {
  const spacing = tokensJson.spacing as Record<string, TokenLeaf<string>>;
  return Object.entries(spacing)
    .sort((a, b) => Number(a[0]) - Number(b[0]))
    .map(([key, token]) => ({
      name: key,
      cssVar: `--spacing-${tokenSlug(key)}`,
      value: token.value,
    }));
}

export function getRadiusTokens() {
  const radius = tokensJson.radius as Record<string, TokenLeaf<string>>;
  return Object.entries(radius).map(([key, token]) => ({
    name: key,
    cssVar: `--radius-${tokenSlug(key)}`,
    value: token.value,
  }));
}

export function getShadowTokens() {
  const effects = tokensJson.effect as Record<string, TokenLeaf<ShadowValue>>;
  return Object.entries(effects).map(([key, token]) => {
    const s = token.value;
    const hex = normalizeHex(s.color);
    return {
      name: key,
      cssVar: `--${tokenSlug(key)}`,
      value: `${s.offsetX}px ${s.offsetY}px ${s.radius}px ${s.spread}px ${hex}`,
    };
  });
}

export function getBorderWidthTokens() {
  const widths = tokensJson["border width"] as Record<string, TokenLeaf<string>>;
  return Object.entries(widths)
    .sort((a, b) => Number(a[0]) - Number(b[0]))
    .map(([key, token]) => ({
      name: key,
      cssVar: `--border-width-${tokenSlug(key)}`,
      value: token.value,
    }));
}

export function getMotionTokens() {
  const motion = tokensJson.motion as {
    duration: Record<string, TokenLeaf<string>>;
    easing: Record<string, TokenLeaf<string>>;
  };

  const durations = Object.entries(motion.duration).map(([key, token]) => ({
    name: `duration.${key}`,
    cssVar: `--motion-duration-${tokenSlug(key)}`,
    value: token.value,
  }));

  const easings = Object.entries(motion.easing).map(([key, token]) => ({
    name: `easing.${key}`,
    cssVar: `--motion-easing-${tokenSlug(key)}`,
    value: token.value,
  }));

  return { durations, easings };
}

export function getBreakpointTokens() {
  const breakpoints = tokensJson.breakpoints as Record<string, TokenLeaf<string>>;
  return Object.entries(breakpoints).map(([key, token]) => ({
    name: key,
    cssVar: `--breakpoints-${tokenSlug(key)}`,
    value: token.value,
  }));
}
