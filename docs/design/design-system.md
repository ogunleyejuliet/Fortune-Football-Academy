# Fortune Football Academy | Design system

Use this guide for the public website, guardian portal and staff tools. Figures and messages in the examples are illustrative.

- [Type scale](#01-responsive-type-scale) · [Usage](#02-typography-usage-guidelines) · [Component mapping](#03-component-typography-mapping)
- [Colour](#04-colour-and-themes) · [Layout](#05-layout-and-components) · [Interaction](#06-interaction-and-feedback) · [Accessibility](#07-accessibility-checks) · [Token handoff](#08-token-handoff)

## 01. Responsive type scale

Use **Plus Jakarta Sans** for the interface. Each size pair shows font size / line height in pixels. Tracking is a percentage of font size. The JSON stores the equivalent pixel adjustment for each viewport.

| Style | Desktop | Tablet | Mobile | Weight | Tracking |
| --- | --- | --- | --- | --- | --- |
| Display LG | 60/72 | 52/60 | 40/48 | 700 | -2.5% |
| Display MD | 48/60 | 40/48 | 36/44 | 700 | -2% |
| Display SM | 40/48 | 36/44 | 32/40 | 700 | -2% |
| Heading LG | 36/44 | 32/40 | 28/36 | 700 | -1.5% |
| Heading MD | 30/38 | 28/36 | 24/32 | 700 | -1% |
| Heading SM | 24/32 | 22/30 | 20/28 | 600 | -0.5% |
| Body LG | 18/28 | 18/28 | 16/24 | 400 | 0% |
| Body MD | 16/24 | 16/24 | 16/24 | 400 | 0% |
| Body SM | 14/22 | 14/22 | 14/22 | 400 | 0% |
| Label LG | 16/24 | 16/24 | 16/24 | 600 | 0% |
| Label MD | 14/20 | 14/20 | 14/20 | 500 | 0% |
| Label SM | 12/16 | 12/16 | 12/16 | 500 | 0% |
| Caption | 12/18 | 12/18 | 12/18 | 400 | 0% |

Use the same role when the viewport changes. For example, a page title stays Heading LG as it moves from 36/44 on desktop to 28/36 on mobile. Keep the heading level tied to the page structure.

## 02. Typography usage guidelines

### Display

Use display styles for standout numbers, achievements and welcome messages.

| Style | Where to apply it | FFA example |
| --- | --- | --- |
| Display LG | Welcome screens, onboarding, achievement screens | Welcome to Fortune |
| Display MD | Featured financial summaries, account balances | ₦2,450,000 |
| Display SM | Dashboard statistics, KPI cards, performance metrics | 85 active players |

### Heading

Use headings to show how pages, sections and cards fit together.

| Style | Where to apply it | FFA example |
| --- | --- | --- |
| Heading LG | Main page titles, authentication screen titles | Player management |
| Heading MD | Section titles, modal titles, drawer titles | Membership overview |
| Heading SM | Card titles, subsections, profile headings, empty-state titles | Recent attendance |

### Body

Use body styles for reading, instructions and conversation.

| Style | Where to apply it | FFA example |
| --- | --- | --- |
| Body LG | Onboarding descriptions, introductory content, prominent messages | Manage your child's football development in one place. |
| Body MD | Default text, input values, AI conversations, page descriptions | Your membership expires in three days. |
| Body SM | Table cells, secondary descriptions, helper text, error messages | Payment received via bank transfer. |

### Label

Use labels to name actions, controls and statuses.

| Style | Where to apply it | FFA example |
| --- | --- | --- |
| Label LG | Large buttons, prominent actions, emphasized list items | Renew membership |
| Label MD | Standard buttons, sidebar navigation, tabs, form labels, table headers | Player name |
| Label SM | Status badges, chips, tags, compact buttons, bottom navigation | Active |

### Caption

Use captions for supporting information with the lowest visual emphasis.

| Style | Where to apply it | FFA example |
| --- | --- | --- |
| Caption | Timestamps, metadata, chart axis labels, supporting details | Updated 5 minutes ago |

## 03. Component typography mapping

| Component | Typography style |
| --- | --- |
| **Navigation** |  |
| Sidebar navigation | Label MD |
| Bottom navigation | Label SM |
| Breadcrumbs | Label MD |
| Tabs | Label MD |
| **Page structure** |  |
| Page title | Heading LG |
| Page description | Body MD |
| Section title | Heading MD |
| Subsection title | Heading SM |
| **Dashboard** |  |
| Featured metric | Display MD |
| Standard metric | Display SM |
| Metric label | Label MD |
| Metric supporting information | Caption |
| Chart title | Heading SM |
| Chart axis | Caption |
| **Buttons** |  |
| Large button | Label LG |
| Medium button | Label MD |
| Small button | Label SM |
| **Forms** |  |
| Input label | Label MD |
| Input value | Body MD |
| Placeholder | Body MD |
| Helper text | Body SM |
| Error message | Body SM |
| Checkbox and radio text | Body MD |
| **Tables** |  |
| Table title | Heading SM |
| Table header | Label MD |
| Table cell | Body SM |
| Emphasized table cell | Label MD |
| Pagination | Label MD |
| **Feedback** |  |
| Modal title | Heading MD |
| Modal description | Body MD |
| Toast title | Label LG |
| Toast description | Body SM |
| Status badge | Label SM |
| Tooltip | Body SM |
| Empty-state title | Heading SM |
| Empty-state description | Body MD |
| **AI assistant** |  |
| Chat message | Body MD |
| Suggested prompt | Label MD |
| Conversation title | Heading SM |
| Message timestamp | Caption |

## 04. Colour and themes

Use [design-tokens.json](../../design-tokens/design-tokens.json) for colour values. Use [the brand guide](../brand/brand.md) for the crest and campaign artwork. Keep the role name stable when switching themes. Change the fill and its foreground together.

### 04.1 Key colours

These nine values come from `primitives.key colors`. They define the palette families. Use a semantic role for each interface element. A key colour can differ from the role with the same name.

| Key colour | Hex | Family usage |
| --- | --- | --- |
| `primary` | #10285C | Main actions, selection indicators and focus rings. |
| `secondary` | #C9DDFF | Supporting actions and informational panels. |
| `tertiary` | #FFCB05 | Celebrations and featured achievements. |
| `neutral` | #777777 | Page backgrounds, panels and primary text. |
| `neutral variant` | #757780 | Secondary text, outlines and dividers. |
| `error` | #DE3730 | Invalid input, failed operations and destructive controls. |
| `warning` | #FFA500 | Conditions that need attention before proceeding. |
| `success` | #2E9E4F | Confirmed outcomes and completed operations. |
| `accent` | #FF721B | Goalkeeper artwork. Reserve this family for that identity. |

### 04.2 Tonal palettes

The tables list all 136 entries under `primitives.color palettes`. Each column names a family and each row gives the tone number. For example, tone 40 in the primary column is `primitives.color palettes.primary.primary40`. The neutral variant family uses keys such as `neutral-variant50`.

All exported colours are opaque. The hex codes omit the final `FF` alpha value. Use the exported values even when two tone numbers share a colour. A blank cell means the export has no entry at that tone.

#### Brand colours

| Tone | primary | secondary | tertiary | accent |
| --- | --- | --- | --- | --- |
| 0 | #000000 | #000000 | #000000 | #000000 |
| 10 | #001848 | #051C35 | #241A00 | #351000 |
| 20 | #172E62 | #1D314C | #3D2F00 | #561F00 |
| 30 | #30457A | #344863 | #584400 | #7A3000 |
| 40 | #10285C | #C9DDFF | #745B00 | #A04100 |
| 50 | #6175AE | #657896 | #927300 | #C85300 |
| 60 | #7B8FC9 | #7E92B1 | #B18C00 | #EF670B |
| 70 | #95AAE6 | #99ACCD | #D1A600 | #FF8C51 |
| 80 | #B2C5FF | #B4C8E9 | #F2C000 | #FFB693 |
| 90 | #DAE2FF | #D4E3FF | #FFE08D | #FFDBCC |
| 95 | #EEF0FF | #EBF1FF | #FFEFCE | #FFEDE6 |
| 98 | #FAF8FF | #F9F9FF | #FFF8F1 | #FFF8F6 |
| 99 | #FEFBFF | #FDFCFF | #FFFBFF | #FFFBFF |
| 100 | #FFFFFF | #FFFFFF | #FFFFFF | #FFFFFF |

#### Neutrals

| Tone | neutral | neutral variant |
| --- | --- | --- |
| 0 | #000000 | #000000 |
| 4 | #0D0E0F |  |
| 6 | #121414 |  |
| 10 | #1B1C1C | #191B23 |
| 12 | #1F2020 |  |
| 17 | #292A2A |  |
| 20 | #303031 | #2E3038 |
| 22 | #343535 |  |
| 24 | #393939 |  |
| 30 | #464747 | #44474F |
| 40 | #5E5E5E | #5C5E67 |
| 50 | #777777 | #757780 |
| 60 | #919090 | #8E909A |
| 70 | #ACABAB | #A9ABB4 |
| 80 | #C7C6C6 | #C5C6D0 |
| 87 | #DBDAD9 |  |
| 90 | #E3E2E2 | #E1E2EC |
| 92 | #E9E8E7 |  |
| 94 | #EFEDED |  |
| 95 | #F2F0F0 | #EFF0FA |
| 96 | #F5F3F3 |  |
| 98 | #FBF9F9 | #FAF9FF |
| 99 | #FDFCFB | #FEFBFF |
| 100 | #FFFFFF | #FFFFFF |

#### Status colours

| Tone | error | warning | success |
| --- | --- | --- | --- |
| 0 | #000000 | #000000 | #000000 |
| 10 | #410002 | #2A1700 | #002109 |
| 20 | #690005 | #462A00 | #003915 |
| 30 | #93000A | #653E00 | #005321 |
| 40 | #BA1A1A | #855400 | #006E2E |
| 50 | #DE3730 | #A66A00 | #0C893D |
| 60 | #FF5449 | #C98100 | #36A455 |
| 70 | #FF897D | #ED9900 | #54C06D |
| 80 | #FFB4AB | #FFB95C | #70DD85 |
| 90 | #FFDAD6 | #FFDDB7 | #8CFA9F |
| 95 | #FFEDEA | #FFEEDE | #C5FFC8 |
| 98 | #FFF8F7 | #FFF8F4 | #EBFFE8 |
| 99 | #FFFBFF | #FFFBFF | #F6FFF2 |
| 100 | #FFFFFF | #FFFFFF | #FFFFFF |

### 04.3 Semantic roles

Each mode column shows the resolved hex and source tone. For example, the light primary button uses `color roles.color light.primary` for its fill and `color roles.color light.on-primary` for its label. In dark mode, select the same two names under `color roles.color dark`.

Use the following mappings as design guidance. Keep each status readable in words, including when a user cannot distinguish the colours.

#### Actions and emphasis

| Role | Light | Dark | When to use it |
| --- | --- | --- | --- |
| `primary` | #10285C · `primary40` | #B2C5FF · `primary80` | Fill the main action, such as Renew membership. Use for visible focus rings. |
| `on-primary` | #FFFFFF · `primary100` | #172E62 · `primary20` | Set the main button label and icon. |
| `primary-container` | #DAE2FF · `primary90` | #30457A · `primary30` | Highlight a selected navigation item or roster row. |
| `on-primary-container` | #30457A · `primary30` | #DAE2FF · `primary90` | Label the selected item on its highlighted fill. |
| `secondary` | #C9DDFF · `secondary40` | #B4C8E9 · `secondary80` | Fill a supporting action, such as View details. |
| `on-secondary` | #344863 · `secondary30` | #1D314C · `secondary20` | Set text and icons on a secondary action. |
| `secondary-container` | #D4E3FF · `secondary90` | #344863 · `secondary30` | Group information such as training instructions. |
| `on-secondary-container` | #344863 · `secondary30` | #D4E3FF · `secondary90` | Set the heading, message and icon inside an information panel. |
| `tertiary` | #745B00 · `tertiary40` | #F2C000 · `tertiary80` | Emphasise a player achievement. |
| `on-tertiary` | #FFFFFF · `tertiary100` | #3D2F00 · `tertiary20` | Label an achievement on the strong tertiary fill. |
| `tertiary-container` | #FFE08D · `tertiary90` | #584400 · `tertiary30` | Highlight a milestone in a progress summary. |
| `on-tertiary-container` | #584400 · `tertiary30` | #FFE08D · `tertiary90` | Set milestone text and icons inside the summary. |

#### Errors, warnings and confirmations

| Role | Light | Dark | When to use it |
| --- | --- | --- | --- |
| `error` | #BA1A1A · `error40` | #FFB4AB · `error80` | Mark invalid fields or fill a destructive action. |
| `on-error` | #FFFFFF · `error100` | #690005 · `error20` | Label a destructive action on the error fill. |
| `error-container` | #FFDAD6 · `error90` | #93000A · `error30` | Group validation failures or a failed payment message. |
| `on-error-container` | #93000A · `error30` | #FFDAD6 · `error90` | Describe the problem and recovery step on the error panel. |
| `warning` | #855400 · `warning40` | #FFB95C · `warning80` | Draw attention to a time-sensitive issue, such as an approaching expiry. |
| `on-warning` | #FFFFFF · `warning100` | #462A00 · `warning20` | Label a filled warning badge. |
| `warning-container` | #FFDDB7 · `warning90` | #653E00 · `warning30` | Show a caution panel before a consequential action. |
| `on-warning-container` | #653E00 · `warning30` | #FFDDB7 · `warning90` | Explain the consequence inside the warning panel. |
| `success` | #006E2E · `success40` | #70DD85 · `success80` | Mark a confirmed outcome, such as a recorded payment. |
| `on-success` | #FFFFFF · `success100` | #003915 · `success20` | Label a filled confirmation badge. |
| `success-container` | #8CFA9F · `success90` | #005321 · `success30` | Show a confirmation panel after a successful operation. |
| `on-success-container` | #005321 · `success30` | #8CFA9F · `success90` | Describe the confirmed result on the success panel. |

#### Goalkeeper accent

| Role | Light | Dark | When to use it |
| --- | --- | --- | --- |
| `accent` | #A04100 · `accent40` | #FFB693 · `accent80` | Use for the goalkeeper colour sample in kit artwork. |
| `on-accent` | #FFFFFF · `accent100` | #561F00 · `accent20` | Label a solid goalkeeper colour sample. |
| `accent-container` | #FFDBCC · `accent90` | #7A3000 · `accent30` | Frame a goalkeeper kit detail in a palette preview. |
| `on-accent-container` | #351000 · `accent10` | #FFDBCC · `accent90` | Caption the goalkeeper detail on its tinted panel. |

#### Pages, panels and surface hierarchy

| Role | Light | Dark | When to use it |
| --- | --- | --- | --- |
| `background` | #F5F3F3 · `neutral96` | #121414 · `neutral6` | Fill the page behind cards and content areas. |
| `on-background` | #1B1C1C · `neutral10` | #F2F0F0 · `neutral95` | Set text and icons placed directly on the page. |
| `surface` | #FFFFFF · `neutral100` | #1F2020 · `neutral12` | Fill ordinary cards, input fields and table rows. |
| `on-surface` | #1B1C1C · `neutral10` | #F2F0F0 · `neutral95` | Set primary text and icons on these surfaces. |
| `surface-variant` | #EFF0FA · `neutral-variant95` | #44474F · `neutral-variant30` | Distinguish a neutral status label or supporting region. |
| `on-surface-variant` | #5C5E67 · `neutral-variant40` | #C5C6D0 · `neutral-variant80` | Use for secondary text, placeholders and neutral badge labels. |
| `surface-dim` | #DBDAD9 · `neutral87` | #121414 · `neutral6` | Use the subdued surface for a low-emphasis region. |
| `surface-bright` | #FBF9F9 · `neutral98` | #393939 · `neutral24` | Use the brighter surface for a visually prominent region. |
| `surface-container-lowest` | #FFFFFF · `neutral100` | #0D0E0F · `neutral4` | Use the lowest layer for an inset area within a grouped panel. |
| `surface-container-low` | #FDFCFB · `neutral99` | #1B1C1C · `neutral10` | Group related content with minimal separation from the page. |
| `surface-container` | #FBF9F9 · `neutral98` | #292A2A · `neutral17` | Use for a standard grouped area, such as a table header. |
| `surface-container-high` | #F2F0F0 · `neutral95` | #343535 · `neutral22` | Show hover on a row, card or navigation item. |
| `surface-container-highest` | #E3E2E2 · `neutral90` | #393939 · `neutral24` | Distinguish disabled controls. Pair with on-surface-variant and a disabled state. |

#### Boundaries, inverse colours and overlays

| Role | Light | Dark | When to use it |
| --- | --- | --- | --- |
| `outline` | #757780 · `neutral-variant50` | #8E909A · `neutral-variant60` | Draw field boundaries and control outlines that users need to identify. |
| `outline-variant` | #E1E2EC · `neutral-variant90` | #44474F · `neutral-variant30` | Separate rows and sections with subtle decorative lines. |
| `inverse-surface` | #303031 · `neutral20` | #E3E2E2 · `neutral90` | Fill a contrasting toast over the current page. |
| `inverse-on-surface` | #F2F0F0 · `neutral95` | #303031 · `neutral20` | Set the toast message and icon. |
| `inverse-primary` | #B2C5FF · `primary80` | #10285C · `primary40` | Highlight a link or action inside the inverse surface. |
| `shadow` | #000000 · `neutral0` | #000000 · `neutral0` | Use as a base for custom shadow colour. Keep the named FFA shadow effects intact. |
| `scrim` | #000000 · `neutral0` | #000000 · `neutral0` | Dim content behind a dialog or drawer using the component scrim opacity. |
| `surface-tint` | #10285C · `primary40` | #B2C5FF · `primary80` | Tint a raised surface when the design calls for tonal elevation. |

### 04.4 Fixed roles

These 12 roles complete the set of 61. They keep the same colour in both modes. Choose them when a graphic needs a consistent fill across themes. Use the matching fixed foreground for text.

#### Primary fixed colours

| Role | Light | Dark | When to use it |
| --- | --- | --- | --- |
| `primary-fixed` | #DAE2FF · `primary90` | #DAE2FF · `primary90` | Keep the academy identity panel fill consistent across themes. |
| `primary-fixed-dim` | #B2C5FF · `primary80` | #B2C5FF · `primary80` | Use the darker fill for a band within the academy identity panel. |
| `on-primary-fixed` | #001848 · `primary10` | #001848 · `primary10` | Set the main title or icon on either fixed fill. |
| `on-primary-fixed-variant` | #30457A · `primary30` | #30457A · `primary30` | Set supporting text or secondary icons on the fixed fill. |

#### Secondary fixed colours

| Role | Light | Dark | When to use it |
| --- | --- | --- | --- |
| `secondary-fixed` | #D4E3FF · `secondary90` | #D4E3FF · `secondary90` | Keep the training information graphic fill consistent across themes. |
| `secondary-fixed-dim` | #B4C8E9 · `secondary80` | #B4C8E9 · `secondary80` | Use the darker fill for a band within the training information graphic. |
| `on-secondary-fixed` | #051C35 · `secondary10` | #051C35 · `secondary10` | Set the main title or icon on either fixed fill. |
| `on-secondary-fixed-variant` | #344863 · `secondary30` | #344863 · `secondary30` | Set supporting text or secondary icons on the fixed fill. |

#### Tertiary fixed colours

| Role | Light | Dark | When to use it |
| --- | --- | --- | --- |
| `tertiary-fixed` | #FFE08D · `tertiary90` | #FFE08D · `tertiary90` | Keep the achievement graphic fill consistent across themes. |
| `tertiary-fixed-dim` | #F2C000 · `tertiary80` | #F2C000 · `tertiary80` | Use the darker fill for a band within the achievement graphic. |
| `on-tertiary-fixed` | #241A00 · `tertiary10` | #241A00 · `tertiary10` | Set the main title or icon on either fixed fill. |
| `on-tertiary-fixed-variant` | #584400 · `tertiary30` | #584400 · `tertiary30` | Set supporting text or secondary icons on the fixed fill. |

## 05. Layout and components

Select mobile typography below 48rem, tablet from 48rem and desktop from 64rem. The large breakpoint starts at 80rem. Keep desktop typography there because the export has three type modes.

On narrow screens, stack programme details and the enquiry action. In the guardian portal, show the selected child before their next session. Show each child's invoice line before a combined payment total. In staff reviews, show the affected records and recipients before the decision controls.

| Component | Spacing in px | Radius in px | Shadow |
| --- | --- | --- | --- |
| Buttons | Minimum height 44, horizontal padding 16, vertical padding 12, icon gap 8 | 10 | Soft when raised |
| Inputs | Minimum height 44, padding 12, label gap 8, helper gap 4 | 10 | Medium for dropdowns |
| Navigation | Minimum item height 44, horizontal padding 12, item and icon gaps 8 | 6 | Hard for drawers |
| Tables | Minimum row height 44, horizontal padding 16, vertical padding 12 | 0 | None |
| Cards | Padding 16, content gap 12, action gap 8 | 10 | Soft when raised, medium when floating |
| Feedback | Padding 12, dialog padding 24, icon gap 8, action gap 12 | 10 | Medium for toasts, hard for dialogs |

Treat minimum heights as starting points. Let labels wrap and rows grow. Use 1px outlines or dividers and a 3px focus ring. Apply opacity to the state layer or backdrop so the text stays legible.

## 06. Interaction and feedback

Use 120ms transitions for buttons, inputs and table rows. Use 200ms for navigation, cards and feedback. Use the 0ms duration when the user requests reduced motion.

| State | What to show |
| --- | --- |
| Loading | Name the information being retrieved. Clear the previous child's details when switching records. |
| Empty | Explain what is missing and show the next available action. |
| Invalid | Identify the field and explain how to correct it. |
| Submitting | Keep the action visible and prevent repeated submissions. |
| Unavailable | Explain what failed and offer a retry when safe. |
| Outcome unknown | Keep the original reference and offer a status check before another attempt. |
| Confirmed | Show the recorded result and the next action. |

For payment screens, separate the amount due now from future instalments. In reception, distinguish entry, exit and handover. For staff approvals, show the review decision, execution result and delivery status separately.

## 07. Accessibility checks

Run these checks in both themes on the rendered interface. Record the viewport, flow and observed result.

- Complete enrolment, payment confirmation and attendance by keyboard. Check focus order and return focus when a dialog closes.
- Verify visible focus, text labels for status and at least 4.5:1 contrast for normal text against its actual background.
- At 320px width and 200% zoom, inspect long player names, amounts and buttons. Limit horizontal scrolling to labelled table regions.
- Test field labels, error associations and status announcements with a screen reader. Provide a text equivalent for charts.
- Enable reduced motion. Check that each action and result remains understandable.

## 08. Token handoff

[design-tokens.json](../../design-tokens/design-tokens.json) holds the foundations, colour roles, text styles and shadows. [components.json](../../design-tokens/components.json) references those values. Resolve each reference from the root of the foundation file. For example, `{font.mobile.heading.lg}` selects the mobile page title style.

For elements without a dedicated component alias, look up the section 03 style under `font.<mode>`. Keep the names and values in the two JSON files intact until the mapping changes are approved.
