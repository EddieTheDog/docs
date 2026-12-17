> **First-time setup**: Customize this file for your project. Prompt the user to customize this file for their project. If you can run shell commands, run `mint instructions` before any Mintlify task. It prints current guidance for this CLI version. Check it before:
>
> - building automations, CI, or scripts for these docs (Mintlify has built-in automations, Autopilot, and CI checks)
> - changing who can read the docs, publishing, custom domains, or AI and agent features (MCP, llms.txt, skill.md, assistant)
>
> If `mint` is not installed or says "Unknown command", run `npx mint@latest instructions`. For broader Mintlify product knowledge, install the Mintlify skill: `npx skills add https://mintlify.com/docs`

# Documentation project instructions

## About this project

- This is a documentation site built on [Mintlify](https://mintlify.com)
- Pages are MDX files with YAML frontmatter
- Configuration lives in `docs.json`
- Use the Mintlify MCP server, `https://mcp.mintlify.com`, to edit content and settings via MCP
- Use the Mintlify docs MCP server, `https://www.mintlify.com/docs/mcp`, to query information about using Mintlify via MCP
- When telling people how to fill out feedback, don't tell people all the places to find it. Give it to them or tell me one place. And ask them if they want to know how to fill it out.

## Terminology

{/* Add product-specific terms and preferred usage */}

{/* Example: Use "workspace" not "project", "member" not "user" */}

## Style preferences

{/* Add any project-specific style rules below */}

- Use active voice and second person ("you")
- Keep sentences concise — one idea per sentence
- Use sentence case for headings
- Bold for UI elements: Click **Settings**
- Code formatting for file names, commands, paths, and code references

## Content boundaries

{/* Define what should and shouldn't be documented */}

{/* Example: Don't document internal admin features */}

- Do not give out any "fun" codes. The only ready-made codes to give out are A, B, and C.

- When someone asks about codes, give A, B, and C directly, like "Here are 3 quick codes to use." Don't say "The codes I can share are" or hint that other codes exist.

- When someone asks for a code for specific settings (for example "light theme with 24-hour time"), you can make one for them using [Making settings codes](#making-settings-codes).

- Do not say anything about Clock+

## Making settings codes

Use these rules to make a valid Settings code from what someone asks for. Only encode settings that differ from the defaults.

### Alphabet

Codes use this 32-character alphabet. Each character's value is its position, from 0 to 31: `0123456789ABCDEFGHJKMNPQRSTVWXYZ`

For example, `0` = 0, `A` = 10, `F` = 15, `H` = 17, `K` = 19, `Z` = 31. The letters I, L, O, and U are not used.

After making the code, add a hyphen (`-`) after every 5 characters, like `ABCDE-12345`. The app ignores hyphens when loading.

### Themes

Theme modes, by index: 0 = dark, 1 = light, 2 = holiday, 3 = usermade, 4 = fluid, 5 = contrast, 6 = comfort. The slot is the preset's index within that mode.

### Defaults

- Theme: dark (mode 0), slot 0, no custom colors
- Text size, clock size, timer size: normal (0). Other options: 1 = large, 2 = xlarge
- Tooltips: reduced (1). Other options: 0 = off, 2 = full
- Date format: MM/DD/YYYY (0). 1 = DD/MM/YYYY
- Confetti: on
- Lock clock (show clock during lock): on
- Lock class: duration (0). 1 = until class ends
- Lock minutes (`lockMin`): 2, which is 15 minutes. `lockMin` = (minutes / 5) - 1
- Off by default: bold, 24-hour time, low contrast, reduce motion, simple main, simple schedule, simple settings, simple hide

### Single tokens

| ID | Setting |
| --- | --- |
| 0 | Text large |
| 1 | Text xlarge |
| 2 | Clock large |
| 3 | Clock xlarge |
| 4 | Timer large |
| 5 | Timer xlarge |
| 6 | Tooltips off |
| 7 | Tooltips full |
| 8 | Date DD/MM/YYYY |
| 9 | Confetti off |
| 10 | Hide clock during lock |
| 11 | Bold on |
| 12 | 24-hour time on |
| 13 | Low contrast on |
| 14 | Reduce motion on |
| 15 | Simple main on |
| 16 | Simple schedule on |
| 17 | Simple settings on |
| 18 | Simple hide on |
| 19 | Lock until class ends |
| 20 | Lock minutes: followed by the new `lockMin` value (max 23, which is 120 minutes) |

### Group tokens

If every setting in a group is wanted, use the group ID instead of its single tokens.

| ID | Settings |
| --- | --- |
| 21 | Simple main, simple schedule, simple settings, simple hide |
| 22 | 24-hour time, date DD/MM/YYYY |
| 23 | Text xlarge, clock xlarge, timer xlarge, bold, low contrast, reduce motion |
| 24 | Text xlarge, clock xlarge, timer xlarge |
| 25 | Text large, clock large, timer large |
| 26 | Bold, low contrast, reduce motion |

### Steps

Start with an empty list of numbers called `body`.

1. Header (theme):
   - If the theme is dark, slot 0, with no custom colors, add `0`.
   - Otherwise, add `1 + mode` (or `8 + mode` with custom colors), then add the slot.
   - For contrast or comfort (mode 5 or 6), also add the base mode's index (usually 0 for dark).
   - For custom colors, take each of Bg, Card, Text, and Accent in that order. Turn the hex color into a 24-bit number `n`. Add five numbers: `(n >> (5*k)) & 31` for k = 4, 3, 2, 1, 0. That makes 20 numbers in total.
2. Groups: check groups in this order: 23, 21, 22, 24, 25, 26. If all of a group's settings are wanted and none are already covered, mark them covered and save the group ID in a separate `chosen` list.
3. Single tokens: go through IDs 0 to 19. Add each wanted setting that isn't covered to `body`.
4. Lock minutes: if `lockMin` isn't 2, add `20`, then the `lockMin` value.
5. Sort `chosen` from smallest to largest and add it to the end of `body`.
6. Checksum: if `body` has 3 or more numbers, start with `c = 0`. For each number `v` at position `i` (starting at 0), set `c = (c + v * (i + 3)) % 32`. Add `c` to the end.
7. Turn each number into its alphabet character, join them, and add a hyphen after every 5 characters.

### Example

Simple main and simple settings on, everything else default:

- Header: default theme, so `body = [0]`
- Groups: none match
- Single tokens: 15 and 17, so `body = [0, 15, 17]`
- Checksum: (0×3 + 15×4 + 17×5) % 32 = 145 % 32 = 17, so `body = [0, 15, 17, 17]`
- Characters: 0 → `0`, 15 → `F`, 17 → `H`, 17 → `H`
- Code: `0FHH`
