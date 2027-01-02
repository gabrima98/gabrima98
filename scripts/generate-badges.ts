/**
 * GABRIMA98 — Achievement badge generator
 * Usage from the repository root: node scripts/generate-badges.ts
 * Verify without writing: node scripts/generate-badges.ts --check
 * Requires Node.js 24+; no external dependencies.
 *
 * Original custom RPG artwork, derived from the approved concept.
 * Does not query GitHub or grant achievements.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

type Badge = {
  slug: string;
  title: string;
  description: string;
  palette: Record<string, string>;
  rows: string[];
};

const SIZE = 52;
const OUTPUT = fileURLToPath(new URL("../assets/badges/", import.meta.url));

// Same frame used by the official decorative icon generator.
const FRAME = `
    <path d="M7 1H57V3H60V6H63V58H60V61H57V63H7V61H4V58H1V6H4V3H7Z" fill="#39105D"/>
    <path d="M7 1H57V4H60V7H62V57H59V60H56V62H8V60H5V57H2V7H5V4H7Z" fill="#7F2AC5"/>
    <rect x="8" y="1" width="48" height="1" fill="#EAC0FF"/>
    <rect x="8" y="2" width="48" height="1" fill="#D27AFF"/>
    <path d="M5 4H8V6H5V9H3V55H2V7H5Z" fill="#A34DE6"/>
    <rect x="2" y="8" width="1" height="47" fill="#EAC0FF"/>
    <path d="M56 2H57V4H60V7H62V57H61V9H59V6H56Z" fill="#A34DE6"/>
    <path d="M57 61H7V60H5V57H3V55H5V57H8V59H56V57H59V54H61V57H59V60H57Z" fill="#4B1577"/>
    <rect x="8" y="61" width="48" height="1" fill="#D27AFF"/>
    <path d="M8 4H56V7H59V57H56V60H8V57H5V7H8Z" fill="#1F0A35"/>
    <path d="M9 5H55V8H58V56H55V59H9V56H6V8H9Z" fill="#10041C"/>
`;

// Each character represents a 1×1 pixel; "." reveals the shared background.
const BADGES: Badge[] = [
  {
    slug: "pull-shark",
    title: "Pull Shark",
    description: "Merged pull requests.",
    palette: {
      "0": "#DC8407",
      "1": "#BB6706",
      "2": "#FCD94F",
      "3": "#FCC92E",
      "4": "#FDEEA0",
      "5": "#F8AE0F",
      "6": "#E7A8FC",
      "7": "#EBB5FC",
      "8": "#7629AB",
      "9": "#9D2DE2",
      "A": "#AF3AEF",
      "B": "#C357F8",
      "C": "#CF70F9",
      "D": "#E197FC",
      "E": "#D98CF9",
      "F": "#FDDE67",
      "G": "#9427D9",
      "H": "#781AB8",
      "I": "#B549F1",
      "J": "#12022A",
      "K": "#D27503",
      "L": "#7E1EC1",
      "M": "#A536E8",
      "N": "#2D084F",
      "O": "#F8B924",
      "P": "#1C0141",
      "Q": "#8822CB",
      "R": "#851DC8",
      "S": "#62119B",
      "T": "#58108D",
      "U": "#6A14A6",
      "V": "#FAF5F9",
      "W": "#450E70",
      "X": "#3B0866",
      "Y": "#8840B4",
      "Z": "#EACEF5",
      "a": "#D3B7E9",
      "b": "#8F28D2",
      "c": "#AE60DB",
      "d": "#F2E7F7",
      "e": "#735795",
      "f": "#5F4875",
      "g": "#B5AED6",
      "h": "#C2ADD9",
      "i": "#A85604",
      "j": "#683310",
      "k": "#E88D05",
      "l": "#FDC31C",
      "m": "#E17D01",
      "n": "#241427",
      "o": "#8F4707",
      "p": "#FDE571",
      "q": "#025731",
      "r": "#E4D0E2",
      "s": "#03C360",
      "t": "#2FFA8D",
      "u": "#A38633",
      "v": "#5C195D",
    },
    rows: [
      "....................................................",
      "....................................................",
      "....................................................",
      "...........0.......1................................",
      "...........2.......3................................",
      "...........4......325...677768......................",
      "..........140......5....9ABCD77E....................",
      "........5F44225..........GHAAII67J..................",
      "..........12K............JHHLMIIC6EN................",
      "...........O..............PHHHLIAACDC...............",
      "...........K...............QHHHHLRQIIIIIIIIIM.......",
      "..........................JHSSSIED6667667766666CN...",
      "..76C.....................STUE6666ECIMMAAAMMMIBDE...",
      "..MCE76Q..................IC66EIIIII9...SUTMMMMMG...",
      "...SAAE76...............B77CBMMMMMMMQTVV..TMMMMMG...",
      "....WGQA76X...........Y67CM99MMMMN9M9UVX..MM97Zaa...",
      ".....LAQQID7........66CI9999W9XMPG9999bcc9dVVVaae...",
      "......IAQRA77.....IDEMGG99GGPMPGJ999CVVVVVVVVaaZ....",
      "......QAQQQBDb...DDBQbGGGQQbP9JGJ99aVVVVVVVVaaa.....",
      ".......IIQQQCD.cCBGQbbbGLHLRJGJbP9IVVZPdVVdaaa......",
      ".......bIQQQIABIMQQQQRRRLLHHTbbbbbVVVVVfJJ..........",
      ".......PIQQHHHHHHHHHHHHHHHHHHHHRbdVVVVVVVdZag.......",
      "........HGbUUUUUUHHHHHHHCEEECIGQdVVVVVVVdaaa........",
      ".......NCAQQSUhDaZ7YY8SZDBIIBI8hVVVVVdZaaah.........",
      ".......LCGQRHJ.haaaZd8Z6IBBB9TeVVVdZaaaag...........",
      ".......EBbQGT....Naag67BBBB9ScadZaaaaah.............",
      "......YDMQGR........W7BBBBQWeaaaaaaffP..............",
      "......EBGGH.........7CBBMUNghaahNJJXW......0........",
      ".....cCGGH.........ZEBBRTJiii1j.PXXTW......2........",
      ".....DMGT.........Z7IGT.1KKKkk...WST.......4........",
      ".....bS...........IbX...jl55mj...SS.......O45n......",
      "........................op351....X......5F44F235....",
      "........................o43k1.............03K.......",
      ".........K..............O4lki..............3........",
      ".........2.............54F5k1..............O........",
      ".......K243K..........5lp5kK1K.............K........",
      "........nO......n33323p4pp223555555.................",
      ".........K....nF052235k5kkk0kKKkmmKiO...............",
      "..............55F2lllllkn4pjkOlllll5k0..............",
      ".............Jok5kkkkmKj4noljKm00mmmoj..............",
      "............LMGUSXXXXNn4qrsi3JXXXXTTTHU.............",
      "............LUSMGLSSTN4qrVssi3NTSS9HXTS.............",
      "............QUSbQUSSSN2tVVssq5PTSSHHXTS.............",
      "............QUSbQUSSSN2stsqqq5PTSSHHXTU.............",
      "...........uvXX9bUSSSXjlqsq.5jXTSSUHNNvu............",
      "...........522kTTTXWWWNilqq5oNXXXXWWk33k............",
      "...........5k5444444pp20KlOiiO2Fppppp5Kk............",
      "...........imk22lll55555Koo15555555550Ki............",
      ".............Kkkk000000000mm0mmmmm0mKK..............",
      "....................................................",
      "....................................................",
      "....................................................",
    ],
  },
  {
    slug: "yolo",
    title: "YOLO",
    description: "Merged a pull request without a review.",
    palette: {
      "0": "#FDD646",
      "1": "#6F14AD",
      "2": "#231F19",
      "3": "#FDE98F",
      "4": "#71360B",
      "5": "#CA5DF9",
      "6": "#E79D18",
      "7": "#FDD339",
      "8": "#E698FC",
      "9": "#58108C",
      "A": "#914A07",
      "B": "#FDC725",
      "C": "#160917",
      "D": "#FCCD34",
      "E": "#8B1FCD",
      "F": "#E68602",
      "G": "#451155",
      "H": "#300850",
      "I": "#621298",
      "J": "#470B75",
      "K": "#AC5602",
      "L": "#FCB915",
      "M": "#FFE03B",
      "N": "#C97306",
      "O": "#F4A913",
      "P": "#2A0B36",
      "Q": "#3B0765",
      "R": "#7725AC",
      "S": "#FDC21B",
      "T": "#FCDA57",
      "U": "#B44BF1",
      "V": "#EAD582",
      "W": "#1E014E",
      "X": "#FDE371",
      "Y": "#ED9507",
      "Z": "#0F0330",
      "a": "#FDEFB1",
      "b": "#FCDD68",
      "c": "#D2A143",
      "d": "#F49803",
      "e": "#C86902",
      "f": "#F6F2D3",
      "g": "#FEE35E",
      "h": "#F9A708",
      "i": "#B96505",
      "j": "#8C6A33",
      "k": "#FBCC4B",
      "l": "#D87802",
      "m": "#FCB40C",
      "n": "#D16D02",
      "o": "#502315",
      "p": "#A92FEC",
      "q": "#E17D02",
      "r": "#7C15C2",
      "s": "#B9F8D2",
      "t": "#0AC965",
      "u": "#4FF79A",
      "v": "#165E2F",
    },
    rows: [
      "....................................................",
      "....................................................",
      "....................................................",
      ".......0.....................................1......",
      "......234....................................5......",
      ".....63376..................................189.....",
      "......AB4......C.B00007000077770DBC........5885E9...",
      ".......B......DDBFAGGH99999II99JKLDMDDC.....95J.....",
      ".......N....3OPHHQQJ9I1111REEEE11199QPST.....U......",
      "............S3VHHHWHQQJ99999IIIJJJQJHXXY.....Z......",
      "............LL7abPPPZPPPHHHHHHHPHPcXXBdF............",
      "......TTT0..2edSXff3a33XbbgbgTTTTT0LhiiA.j000k......",
      "....CbXXXXB.ALhlYOOmD7DDDBBSSLSSmdeiKeYC.TaaaaD.....",
      "...CbaBBBSSFA7hmTff0mhddYHHHHHHHPhhnlnF4YSSSSSbB....",
      "...3aBSFFFhFK7hmkff077777I88885JSLhnnndKYmFFBSBTL...",
      "...3BBe..oKdKDhhkff77777H8ppppIZLShnnndAdeo.FBSLd...",
      "...3BB...mmF4OLhDaa7777H8ppppJBSSShnnFl4FLd..F0Ll...",
      "...3BS...neK.dDhD33777WU5pppJcSSSLhnnFi.KiK..F0Ll...",
      "...bSB........DhS3X77798pppIHHHHSLdnnF.......F7ml...",
      "...BBB........DhhXX77H8UppppU5EPLLFnnF.......OSml...",
      "....dBd.......BhhgT77Ep11Eppp1HmLLnnnF......7Bmn....",
      "....CdB06.....lBh007PQHHQUpp1WFLLdnnFA.....07LF.....",
      ".....ASLDT0dC..BhL077DBBH5p1HmmLmnnnF..C6TbBmdA.....",
      "......AAYOOLOiCoLhS7777jRpIJLmLmlnnFC.6OLmhdoo......",
      "...........idhF2NYYmBBBQU9HmmmLlenFo4FhFK...........",
      "............4Fhi2LYFmSh99PmmmmdeeF4.ehl4............",
      "...........kkAhn..dFFdh94mmmhdenlo..lh4Lm...........",
      "...........BBehe...FFFoidYFFlenno...lhiDd...........",
      "...........mhmYe....NFllFFFneen2....qhmhF...........",
      "......................BTabDmdF......................",
      "......................YBTBShni......................",
      "........Q..............ilKKAK..............L........",
      "........E..............FThdne..............g........",
      "........5.............YLaBLdei............AXK.......",
      ".....I5f85UI.........FSb3BLmdlA.........F00T7LN.....",
      ".....I5885pI.......VXaaa3b07DBBO..........KBK.......",
      ".......9UJ........YhBX30kDDDLLYFiA.........S........",
      "........p.......j6iiileeeiieKKAAAoOo.......N........",
      "...............Fh30DBBBLo3X4hSLSLLlli...............",
      "...............AKLYYYFF43AlBAllFqFeKA...............",
      "..............rpRI9QJQP32stlBPQQJJIJRI..............",
      "..............11REE1IH3osfttiBHI11pHJ9..............",
      "..............11RrEIIHTufftt2mHI11EQJ9..............",
      "..............11RrRIIH0tutvv2mHI11EQJ9..............",
      "............TLGQR1RI1J4Svtv2SoQI11EHQPYL............",
      "............hTTOQIJQQJQnDtvSAHQJJJ9AhDDl............",
      "............hFOaaaa3330lqDLAAOTXXXXX3nll............",
      "............AFd00SLLmmmheAAKdmmmmmmLLnlK............",
      "..............FYdFFFFFFFFFFFlllllFFFFi..............",
      "....................................................",
      "....................................................",
      "....................................................",
    ],
  },
];

function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, (character) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[character]!,
  );
}

function renderSprite(badge: Badge): string {
  if (badge.rows.length !== SIZE || badge.rows.some((row) => row.length !== SIZE)) {
    throw new Error(`Invalid sprite dimensions: ${badge.slug}`);
  }

  // Combine horizontal runs of the same color into vector-only SVG paths.
  const paths = new Map<string, string[]>();

  for (let y = 0; y < SIZE; y++) {
    const row = badge.rows[y];
    for (let x = 0; x < SIZE;) {
      const symbol = row[x];
      let end = x + 1;
      while (end < SIZE && row[end] === symbol) end++;
      const width = end - x;

      if (symbol !== ".") {
        const color = badge.palette[symbol];
        if (!color || !/^#[0-9A-F]{6}$/i.test(color)) {
          throw new Error(`Invalid palette character "${symbol}" in ${badge.slug}`);
        }
        const runs = paths.get(color) ?? [];
        runs.push(`M${x} ${y}h${width}v1h-${width}Z`);
        paths.set(color, runs);
      }
      x = end;
    }
  }

  return Array.from(paths, ([color, runs]) =>
    `      <path d="${runs.join("")}" fill="${color}"/>`,
  ).join("\n");
}

function renderBadge(badge: Badge): string {
  const id = `badge-${badge.slug}`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" role="img" aria-labelledby="${id}-title ${id}-description">
  <title id="${id}-title">${escapeXml(badge.title)}</title>
  <desc id="${id}-description">${escapeXml(badge.description)} Custom GABRIMA98 achievement trophy.</desc>
  <g shape-rendering="crispEdges">
    <!-- Shared octagonal RPG frame. The exterior is transparent. -->${FRAME}
    <g transform="translate(6 6)">
${renderSprite(badge)}
    </g>
  </g>
</svg>
`;
}

const checkOnly = process.argv.includes("--check");
if (!checkOnly) mkdirSync(OUTPUT, { recursive: true });

for (const badge of BADGES) {
  const path = join(OUTPUT, `${badge.slug}.svg`);
  const svg = renderBadge(badge);
  if (checkOnly) {
    let saved: string | undefined;
    try {
      // Git on Windows may check out files with CRLF line endings.
      saved = readFileSync(path, "utf8").replace(/\r\n/g, "\n");
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
    if (saved !== svg) {
      console.error(`Outdated or missing: ${path}`);
      process.exitCode = 1;
    } else {
      console.log(`Verified: ${badge.slug}.svg`);
    }
  } else {
    writeFileSync(path, svg, "utf8");
    console.log(`Generated: ${badge.slug}.svg`);
  }
}
