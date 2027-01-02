// GABRIMA98 — Developer Journey
// Generates nine self-contained SVG assets. No dependencies or external fonts.
// Tested with Node.js 24. Run: node scripts/generate-section-headers.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const OUTPUT = fileURLToPath(new URL("../assets/sections/", import.meta.url));
const WIDTH = 1200;
const HEIGHT = 104;
const VIEWBOX = "0 0 600 52";
const COLORS = {
  background: "#0D1117", surface: "#161B22",
  primary: "#8B5CF6", secondary: "#C4B5FD",
  accent: "#4ADE80", gold: "#FACC15",
  ink: "#080512", edge: "#4A126C",
  neon: "#BA38F6", light: "#F0B2FF", dim: "#6D219E",
} as const;

type Point = readonly [number, number];
type IconName = "portrait" | "swords" | "map" | "scroll" | "completed" | "trophy" | "calendar" | "chain" | "education";
type Section = { slug: string; title: string; icon: IconName };

const SECTIONS: readonly Section[] = [
  { slug: "player-profile", title: "PLAYER PROFILE", icon: "portrait" },
  { slug: "skill-inventory", title: "SKILL INVENTORY", icon: "swords" },
  { slug: "career-journey", title: "CAREER JOURNEY", icon: "map" },
  { slug: "education-journey", title: "EDUCATION JOURNEY", icon: "education" },
  { slug: "active-quests", title: "ACTIVE QUESTS", icon: "scroll" },
  { slug: "completed-quests", title: "COMPLETED QUESTS", icon: "completed" },
  { slug: "achievements", title: "ACHIEVEMENTS", icon: "trophy" },
  { slug: "activity-log", title: "ACTIVITY LOG", icon: "calendar" },
  { slug: "connect-with-me", title: "CONNECT WITH ME", icon: "chain" },
];

// Original 7x7 bitmap alphabet, converted directly into SVG paths.
// The artwork is independent of installed fonts and network services.
const FONT: Readonly<Record<string, readonly string[]>> = {
  A:["0011100","0110110","1100011","1100011","1111111","1100011","1100011"],
  B:["1111110","1100011","1100011","1111110","1100011","1100011","1111110"],
  C:["0111111","1100000","1100000","1100000","1100000","1100000","0111111"],
  D:["1111100","1100110","1100011","1100011","1100011","1100110","1111100"],
  E:["1111111","1100000","1100000","1111110","1100000","1100000","1111111"],
  F:["1111111","1100000","1100000","1111110","1100000","1100000","1100000"],
  G:["0111110","1100011","1100000","1101111","1100011","1100011","0111110"],
  H:["1100011","1100011","1100011","1111111","1100011","1100011","1100011"],
  I:["1111111","0011100","0011100","0011100","0011100","0011100","1111111"],
  J:["0011111","0000011","0000011","0000011","1100011","1100011","0111110"],
  K:["1100011","1100110","1101100","1111000","1101100","1100110","1100011"],
  L:["1100000","1100000","1100000","1100000","1100000","1100000","1111111"],
  M:["1100011","1110111","1111111","1101011","1100011","1100011","1100011"],
  N:["1100011","1110011","1111011","1101111","1100111","1100011","1100011"],
  O:["0111110","1100011","1100011","1100011","1100011","1100011","0111110"],
  P:["1111110","1100011","1100011","1111110","1100000","1100000","1100000"],
  Q:["0111110","1100011","1100011","1100011","1101011","1100110","0111011"],
  R:["1111110","1100011","1100011","1111110","1101100","1100110","1100011"],
  S:["0111111","1100000","1100000","0111110","0000011","0000011","1111110"],
  T:["1111111","0011100","0011100","0011100","0011100","0011100","0011100"],
  U:["1100011","1100011","1100011","1100011","1100011","1100011","0111110"],
  V:["1100011","1100011","1100011","1100011","0110110","0110110","0011100"],
  W:["1100011","1100011","1100011","1101011","1111111","1110111","1100011"],
  X:["1100011","1100011","0110110","0011100","0110110","1100011","1100011"],
  Y:["1100011","1100011","0110110","0011100","0011100","0011100","0011100"],
  Z:["1111111","0000110","0001100","0011000","0110000","1100000","1111111"],
  " ":["0000000","0000000","0000000","0000000","0000000","0000000","0000000"],
};

function rect(x: number, y: number, w: number, h: number, fill: string): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
}
function poly(points: readonly Point[], fill: string): string {
  return `<polygon points="${points.map(([x,y])=>`${x},${y}`).join(" ")}" fill="${fill}"/>`;
}
function path(d: string, fill: string, extra = ""): string {
  return `<path d="${d}" fill="${fill}" ${extra}/>`;
}
// Pixel blocks remain exact in the output. Contiguous runs reduce file size.
function lettering(value: string, x: number, y: number, pixelX = 2, pixelY = 2.5, advance = 17): string {
  const segments: string[] = [];
  for (const [index, char] of [...value].entries()) {
    const glyph = FONT[char];
    if (!glyph) throw new Error(`Unsupported glyph: ${char}`);
    for (let row = 0; row < glyph.length; row++) {
      const line = glyph[row];
      for (let col = 0; col < line.length;) {
        if (line[col] !== "1") { col++; continue; }
        let end = col+1;
        while (line[end] === "1") end++;
        const px = x + index*advance + col*pixelX, py = y + row*pixelY;
        segments.push(`M${px} ${py}h${(end-col)*pixelX}v${pixelY}h-${(end-col)*pixelX}Z`);
        col = end;
      }
    }
  }
  return segments.join("");
}

// Approved GABRIMA98 avatar, converted to an original 56x56 pixel sprite.
// The palette and rows are local data; output is entirely vector paths.
const PORTRAIT_PALETTE: Readonly<Record<string, string>> = {
  "1": "#1A0924",
  "2": "#0B070D",
  "3": "#1B0B24",
  "4": "#3B134B",
  "5": "#210B2B",
  "6": "#56156E",
  "7": "#8C22A9",
  "8": "#371B25",
  "9": "#542930",
  "A": "#612762",
  "B": "#491457",
  "C": "#160C16",
  "D": "#AD25D7",
  "E": "#150C16",
  "F": "#281626",
  "G": "#26131C",
  "H": "#30161A",
  "I": "#421E2A",
  "J": "#751E93",
  "K": "#352133",
  "L": "#1C1322",
  "M": "#47232A",
  "N": "#6C3634",
  "O": "#3D1D47",
  "P": "#B15747",
  "Q": "#905249",
  "R": "#92473A",
  "S": "#B04D3D",
  "T": "#D07057",
  "U": "#ED9372",
  "V": "#B16856",
  "W": "#D07A62",
  "X": "#FBAC84",
  "Y": "#2C1231",
  "Z": "#734A4A",
  "a": "#D5886C",
  "b": "#F7A47E",
  "c": "#77433E",
  "d": "#E88160",
  "e": "#E67C5E",
  "f": "#2C1A36",
  "g": "#945392",
  "h": "#7F5B8D",
  "i": "#ED9B9A",
  "j": "#A36C61",
  "k": "#FCAC95",
  "l": "#E57462",
  "m": "#F595C5",
  "n": "#953837",
  "o": "#AC3C42",
  "p": "#CF65B3",
};
const PORTRAIT_ROWS: readonly string[] = [
  "........................................................",
  "..........................11......2345..................",
  "........................16....151...5671................",
  "........................675..289AB1..C7D1...............",
  "................51...1EEF9788GFHIA75.1876...............",
  "...............4...167JKCLCHMMG22CMA1189D4.1............",
  "..............73..6D7A8CG9NNM8MM22M92G99A6.51...........",
  ".............176189M8EG8I88GGMMMMG989N98MDBJ1...........",
  ".............54738F8C8M8GCCGC2GMFFG9M8H889DD5...........",
  "..........577764JGC888F9N9GCECCGGCG8G22E88BAD5..........",
  ".........5776F8MII9982MN9C2EG9MM8H8GC8M8C88GAB1.........",
  "........133C8888C89GEI9MHG8G9C22G8H8GEG99CMC94J..B......",
  "........5.GMM8HEE9C28888C88EM2CGCH888M8CMG8E8CJ1.O1.....",
  ".........EM8GCCCCHCF88E8CCCGHG888GMIC2E8GGGGC8A1.B6.....",
  "........1FIBMF88GGGC8GCGGFFEG88GCN9E2E2GGGCGF9FE5D6.....",
  "........16788MMFFFG2CC88CCEG8G2E8MCCGFCFCEEL8FFAD75.....",
  "......1.6D88IMCC88FCE288MMMFGECG88E888FG2CF8888MBB......",
  ".....57JDBMCMCCGCCCCGC8CCGGNNGGGGMC8PNQRHGCECGFF3J......",
  "......J7AFME8E22ECGHHSGM9NTUQVRP982NWVXXT8CEGMBB65..5...",
  ".......YF882G2ECCCCHTUNQVUXXURZNHGQQabXXXT2FGF8A7JJY....",
  "......5BF8CG2CGCGGGcbXUVUXXXXbTQVNVaXXXXXdN2C8F3YB5.....",
  "......BB8M2CEG88F8QXXXXUaWabXXXXVdXXXXXXXbPE22FA45......",
  ".....168M8G2GMM88cbXXaNNNI89QWXXXXXXXXXXXXeEG2FFBJ......",
  "......15KLCCM8889bUbWKKM9Z9KKF8QbXXXXXXXXXd9CCFC5B4.....",
  ".......16E288888TWfZ84LCEEBB4FfOVXbXUVQcQaUNCCYL..3.....",
  "........4YEFF88FZ9AFEfFLCJDDYCE2MeTd9KfKf8QZEEJ5..1.....",
  "........Y6ECF8GKgAF92CCE4JJ3EL22CCC8L22LKB6J445..1......",
  ".........6ECFC2hK9RNEEELffE2E2228PSG223EYFECB6..........",
  ".........5KQ922CReTTGLLffE22222CRUWG2CCY4FLYYB1.........",
  ".........5iTUjG8aXXUPFFLC22222ENUXiG222ECLF4L3Y5........",
  ".........jPPPUjMaXXXePMFFFLCLLNaXXkj2222CLffEY55........",
  ".........jPbUTVNbXXXXUTTPPPRRPUXXXkkME2CCffLE61.........",
  ".........jeUSPacbXXXXXXXbbbbUaXUWddeaGFYf4fCB5..........",
  ".........jUTRaXcbXXXXXXXXXXXUTW9RTPMWPRNMFFY5...........",
  ".........QUaSTUcUXXXXXXXXXXXXaTWVTRPPUbUdTTA............",
  ".........1XdUPaNWbXXXXXXXXXXbWQMFM8QUXXXXXiA............",
  "..........jXXXUMQUUXXXXXXXWN988M98FFjXXXXXiA............",
  "..........1VXXTMQVUXXXXXXQM89PTTldP98QXXXXm1............",
  "...........1NNN8NVaXXbXXa88HNnoooooPN8jXXXm1............",
  "............2NRGNVWaUUXXa9TUUUlllllnNM9XXkg.............",
  "............1QTC9NNPWWXXPWXXXXbaTTlUaPMXXiA.............",
  ".............QX889NNNWXaVUXXXbeR88PbXUPXbpB.............",
  ".............jkc88MMNVVQNVXXXXbTNcabXbebWg1.............",
  ".....OOOO1...gkXHG8899N99WbXXXXXUUXXXUVUQ7..............",
  ".1BJ666666J7JgkXQEC88MMMMQWaUXXXXXXXXVQP74..............",
  "JJ64FLL222LF3gkXbRGCGGFF8MNQPWaaaUbXbNMNJ...............",
  "BFLE222222222gkXXUPMEECCF889NNQQQQVVQM865...............",
  "LE22222222222gkXXbeTNC22EGF8M8M99999M8Y6................",
  "C22222BBB3222gkXXXUeTSI222EGGGFF88F8FC41................",
  "J6322JDJJ7B2CakXXXdeeTSnH2222EECLCCECCE111..............",
  "f6JJ67BfffJJfaXXXXbeeeTPRnH22222222GQN2JJ7JB............",
  "Ffff6JJBLFffJAVXXXXdeeUTPSSnM22229nTiA2CFF4JJ751........",
  "LLLFff4BJfLLFffjXXXUeebUePSSSSSSSPeUiK222LFLL67DO.......",
  "LLLLLFFffffffLLLQUXXdeXbeeTPPSSPTedXi222222ELFf6DB......",
  "fLLLLLLLLFFfKfffLLNjbebXUeedeTTTeeUXp2CL22222FFFJ7......",
  "FLLLFFfffFLLFFKffffFFQaXbdeedeeeeeUXgELffE222LF4DDO.....",
];

function renderPortrait(): string {
  const runs = new Map<string, string[]>();
  for (const [y, row] of PORTRAIT_ROWS.entries()) {
    for (let x = 0; x < row.length;) {
      const pixel = row[x];
      let end = x + 1;
      while (end < row.length && row[end] === pixel) end++;
      if (pixel !== ".") {
        const color = PORTRAIT_PALETTE[pixel];
        const shapes = runs.get(color) ?? [];
        const width = end - x;
        shapes.push(`M${x} ${y}h${width}v1h-${width}Z`);
        runs.set(color, shapes);
      }
      x = end;
    }
  }
  const paths = [...runs].map(([color, shapes]) => path(shapes.join(""), color));
  return '<g transform="scale(0.5714285714285714)">' + paths.join("") + '</g>';
}

// The approved Education icon, without its square frame.
const EDUCATION_PALETTE: Readonly<Record<string, string>> = {
      "1": "#4E2454",
      "2": "#B44ADF",
      "3": "#480973",
      "4": "#7D4F84",
      "5": "#D062F1",
      "6": "#8717D2",
      "7": "#7C12C7",
      "8": "#AE2FED",
      "9": "#9D27DE",
      "A": "#E795F5",
      "B": "#9823DC",
      "C": "#390267",
      "D": "#9C24E7",
      "E": "#69189B",
      "F": "#310451",
      "G": "#BE95A2",
      "H": "#8816D8",
      "I": "#6E0FB1",
      "J": "#3B2443",
      "K": "#6A524D",
      "L": "#D9A473",
      "M": "#D3A320",
      "N": "#FACE0F",
      "O": "#F4D727",
      "P": "#F1B206",
      "Q": "#D28F07",
      "R": "#96581C",
      "S": "#54068E",
      "T": "#C73AFA",
      "U": "#E89502",
      "V": "#56301D",
      "W": "#CB7503",
      "X": "#903CB4",
      "Y": "#6D4B12",
      "Z": "#B6890D",
      "a": "#B26E08",
      "b": "#A57355",
      "c": "#3D0172",
      "d": "#331C1D",
      "e": "#160028",
      "f": "#1B0033",
      "g": "#0F0117",
      "h": "#F4E15C",
      "i": "#FCE5B6",
      "j": "#DAC4A3",
      "k": "#FCECCC",
      "l": "#F8DCAA",
      "m": "#B68A69",
      "n": "#FCF3DB",
      "o": "#760CCA",
      "p": "#E1B889",
      "q": "#CF966A",
      "r": "#F6CB93",
      "s": "#270C33",
      "t": "#E9D8C2",
    };
const EDUCATION_ROWS: readonly string[] = [
      "....................................................",
      "...........................111......................",
      ".........................1122233....................",
      "......................114556768933..................",
      "....................11A55B777776883C................",
      "..................1455577777777777D8EFF.............",
      "...............11GAA6667776777777777BDBFF...........",
      ".............11AAAH666666I3333777777776DBFF.........",
      "..........JJ4AA2HHH66666IKLLM1CI777777776DDFF.......",
      "........JJAAAHHHHHHH666EKNOONP1CE7777777777DDF......",
      ".......JAA5HHHHHHHHH666EKPNNNQMR33S7777777777DD3....",
      ".....4AAT8BHHHHHHHH6666SFRUUUVQPOO1333777777777DD3..",
      "...2AA88888DHHHHHHH66667EF111F1RWPOOOK11JI7777776DE.",
      "..X555T88888DBBHHH6666666I333II3FYRQQOOOZ13777HBBEF.",
      "..FSE2555888888DBH66666677777I7IE33FFRaQNOb17B7E3C..",
      "...FFSEX5558888889B66777777777III66ISCF1RQNR3E3C....",
      "......CSEE555T88889BB67777777I766BBBHIIIEVQN1C......",
      "........C3SE255588888BB67777766BBBBB88BEc.aNV.......",
      "..........CCSEX2558888D9B6776BBBBB887I3CF.aOd.......",
      "............FFSSEX5588889BBBBBBBTTXE33....ROd.......",
      "...........FFefFSSSE5588D99999T2E3cC......RPd.......",
      "...........FcFFgeFSSSE25229822E3CC...F....RPd.......",
      "...........CSccCeegfC33EX55XE3CF...FFC...dRaY.......",
      "...........3EII3ccFfgeFC3EX3CF...FCCC3...ahiNV......",
      "..........CIIIBB6S3CCfefF33FfeFFCCCCC3..dNhhOZ......",
      "..........37IIDDBIISCCCFeffefCCCCSCCC3..dQPNUR......",
      "..........3B66DDB7IIES3CCFFFCCCSCSCCCS...Vaaad......",
      "..........FI6DD8D66IEESSCCCCCCCSCSCC3E...VQPW.......",
      "....JjjjK..F3IDDD66IIESSCCCCCCCSCScSIS...MPOUY......",
      "...KiikillKJgCSSBBH6IESSCCCCCCCSSIIIF...aNPOUZd.....",
      "..KLmmnnkkllbKfFCSII77IIIEcCCSEoISFF....aNNNPUV.....",
      "..KmRRmnnnnnijpJeeFCC33SSSIIII3S3F.....VQNNUNUY.....",
      ".JLbqpmGnnnnnkklrKJYZaVFFFC3cCCF.......RNUNUNUUd....",
      ".bqbilLmjnnnnnnkklZNPUQaRYsFF..........RNWNUNQUd....",
      ".pbrlrrbjiinnnnnnqhhhONNUaVd...........RPWNUNWWd....",
      ".pmLRRqbjlliknnnkQhhhhhOWLllmKd........VRQPUPaY.....",
      ".pqbRbbbjlllliknpUNNNNhWLkniilpmmmK......VaWQd......",
      ".pLbbrmblllllllpRaaaUPUZtnnnnkkkllljjm....ddV.......",
      ".pLmbrmGrpprrlLRMOOaRUaLnnnnnnnnnnniiilb............",
      ".dLrRRblpLpppLRhQaaQQYMlllkknnnnnnnnnkppK...........",
      ".dbrLRpLmmLLLqaMaUUWQRqrlllikknnnnnnnmRRLd..........",
      "..VqrrpmqqqqqROaQUUWQRqrrrrlllinnnnntRmqpd..........",
      "...VbbbbVdddVVQMWUWMURbLprrrlllllkknbRqqpd..........",
      "............YaYQPaMPRYbqqLLrrrrlllilbmqLb...........",
      "...........VNQaYaQaYRQRbqqqLprrrrliGRqqLK...........",
      "...........ZNNUQVdRWUPZddbqqqLprrrjbbqqmd...........",
      "..........VOONNQ..ZPPNNV..VbLqqLLppRmqLb............",
      "..........QNMONY..aNNNPY...ddbLLLLpbqqLJ............",
      "..........QYdMMd...OPPPP......VbLLLbmpb.............",
      "..........d..YZ....NQdYPd.......KKpqqK..............",
      "..............V....Qd..V..........JJJ...............",
      "....................................................",
    ];

function renderEducation(): string {
  const runs = new Map<string, string[]>();
  for (const [y, row] of EDUCATION_ROWS.entries()) {
    for (let x = 0; x < row.length;) {
      const pixel = row[x];
      let end = x + 1;
      while (end < row.length && row[end] === pixel) end++;
      if (pixel !== ".") {
        const color = EDUCATION_PALETTE[pixel];
        const shapes = runs.get(color) ?? [];
        const width = end - x;
        shapes.push(`M${x} ${y}h${width}v1h-${width}Z`);
        runs.set(color, shapes);
      }
      x = end;
    }
  }
  const paths = [...runs].map(([color, shapes]) => path(shapes.join(""), color));
  return '<g transform="scale(0.6153846153846154)">' + paths.join("") + '</g>';
}

// Original icons, drawn as small layered vector sprites on a 32x32 grid.
const icons: Record<IconName, () => string> = {
  portrait: renderPortrait,
  education: renderEducation,
  swords: () => {
    const blade = [
      path("M3 2H7L25 20L28 19L31 22L28 25L26 24L23 27L21 30L18 27L20 24L2 6V2Z", "#0A0618"),
      path("M3 3H7L23 19L20 22L4 6Z", "#EBDDFF"),
      path("M5 4L22 20L20 22L4 6V4Z", "#B998E4"),
      path("M4 3H7L23 19L22 20Z", "#FFFFFF"),
      path("M20 19L22 17L29 24L27 26Z", "#6626A2"),
      path("M19 19L21 17L28 24L26 25Z", "#D581FF"),
      path("M24 24L26 22L30 27L28 29Z", "#A33BDA"),
      path("M27 27L29 26L31 28L29 30L27 29Z", "#F0B2FF"),
    ].join("");
    return `<g>${blade}</g><g transform="translate(32 0) scale(-1 1)">${blade}</g>`;
  },
  map: () => [
    path("M3 7H6V5H14V7H24V5H29V8H31V27H28V30H23V27H16V25H9V29H4V27H2V10Z", "#2D1127"),
    path("M4 7H7V6H13V8H24V7H28V9H29V26H26V27H23V25H16V23H9V26H5V25H4Z", "#E9A45C"),
    path("M6 8H12V10H17V11H24V9H27V24H24V23H16V21H9V24H6Z", "#FFD997"),
    path("M6 9H8V21H6Z M13 10H15V22H13Z M26 12H28V24H26Z", "#F1B56F"),
    path("M6 16H8V14H10V12H13V14H15V16H17V18H20V17H22V15H24V17H22V19H19V20H16V18H14V16H12V14H11V15H9V17H8V19H6Z", "#9F543B"),
    path("M19 2H26V3H29V6H31V11H29V14H27V17H25V20H23V17H21V14H19V11H17V6H19Z", "#210D39"),
    path("M20 3H26V4H28V6H29V11H27V14H25V17H24V15H22V12H20V10H19V6H20Z", "#C142F1"),
    path("M21 4H26V5H28V7H26V6H21V8H20V6H21Z", "#F0B2FF"),
    path("M22 6H26V7H27V10H25V12H22V10H21V7H22Z", "#31174F"),
    rect(23,7,2,2,"#12091F"),
  ].join(""),
  scroll: () => scrollIcon(false),
  completed: () => scrollIcon(true),
  trophy: () => [
    path("M8 3H24V5H30V12H28V15H24V18H21V22H18V25H24V29H26V31H6V29H8V25H14V22H11V18H8V15H4V12H2V5H8Z", "#38132A"),
    path("M8 5H4V11H6V13H9V11H7V7H9Z M24 5H28V11H26V13H23V11H25V7H23Z", "#E99616"),
    path("M10 4H22V15H20V18H18V24H22V27H24V29H8V27H10V24H14V18H12V15H10Z", "#CA6412"),
    path("M9 3H23V13H21V16H18V18H14V16H11V13H9Z", "#FFB51E"),
    path("M10 4H22V9H20V13H18V15H14V13H12V9H10Z", "#FFD85A"),
    rect(10,4,2,7,"#FFF3B0"), rect(12,4,7,1,"#FFF0A0"),
    path("M15 6H17V8H20V10H18V13H16V11H15V13H13V10H11V8H15Z", "#C77B0D"),
    rect(15,18,2,7,"#FFC232"), rect(11,25,10,2,"#FFCE48"),
    rect(9,28,14,1,"#F7A21C"),
    path("M1 14H3V17H5V20H7V22H9V24H6V22H4V20H2V17H1Z M31 14H29V17H27V20H25V22H23V24H26V22H28V20H30V17H31Z", "#E38769"),
    path("M3 23H6V25H10V27H6V26H3Z M29 23H26V25H22V27H26V26H29Z", "#AB4B63"),
  ].join(""),
  calendar: () => [
    path("M4 5H7V2H11V5H15V2H19V5H23V2H27V5H30V8H31V28H28V31H4V28H1V8H4Z", "#0D091A"),
    path("M4 7H28V9H29V28H27V29H5V27H3V9H4Z", "#6E289F"),
    path("M5 12H27V27H5Z", "#D8BEF8"), rect(6,13,20,13,"#F0E1FD"),
    rect(4,8,24,5,"#AA3DEE"), rect(4,8,24,1,"#EBA6FF"),
    ...[8,16,24].flatMap(x=>[rect(x-1,3,4,7,"#1D102F"),rect(x,2,2,6,"#CC85FF"),rect(x,2,1,5,"#F0CAFF")]),
    ...[15,21].flatMap(y=>[7,13,19].flatMap(x=>[rect(x,y,4,4,"#532D7A"),rect(x+1,y+1,2,2,"#9B6BD0")])),
  ].join(""),
  chain: () => {
    const link = [
      path("M19 1H25L31 7V13L22 22H17L11 16V11Z M19 7L16 10V13L20 17L23 16L26 13V9L23 6Z", "#0A0516", 'fill-rule="evenodd"'),
      path("M19 3H25L29 7V13L22 20H17L13 16V11Z M19 7L16 11V13L20 17L23 15L26 12V9L23 6Z", "#A747E5", 'fill-rule="evenodd"'),
      path("M19 3H25V5H20L15 10V15L17 17H15L13 15V11Z", "#F4C5FF"),
      path("M27 7H29V13L22 20H17V18H21L27 12Z", "#7331AD"),
    ].join("");
    return link + `<g transform="translate(32 32) rotate(180)">${link}</g>` +
      path("M12 18L17 13L19 15L14 20Z", "#CE79F8") +
      path("M13 18L17 14L18 15L14 19Z", "#F0B2FF");
  },
};

function scrollIcon(completed: boolean): string {
  const base = [
    path("M6 4H26V2H29V4H31V9H29V11H25V25H23V28H22V30H4V28H1V24H3V12H4V7H6Z", "#32112B"),
    path("M7 5H26V4H29V9H25V22H23V27H21V28H4V26H3V24H5V13H6V8H7Z", "#D58A4E"),
    path("M8 6H25V10H23V22H21V26H5V24H7V14H8Z", "#FFD39A"),
    path("M9 7H24V9H9Z M7 22H21V24H7Z", "#FFE5BB"),
    path("M25 4H28V5H29V8H27V10H25V7H26V5H25Z", "#B55A42"),
    rect(6,25,13,2,"#F2AC68"),
  ].join("");
  const marks = completed ? [
    path("M8 15L11 12L15 16L23 8L27 12L15 24Z", "#341337"),
    path("M10 15L11 14L15 18L23 10L25 12L15 22Z", "#BD49ED"),
    path("M11 15L15 19L23 11L24 12L15 21Z", "#E996FF"),
  ].join("") : [
    ...[10,15,20].flatMap(y=>[rect(9,y,4,4,"#673B4D"),rect(10,y+1,2,2,"#FFDDB0"),rect(15,y+1,7,1.5,"#915141")]),
  ].join("");
  return base + marks;
}

function steppedMountain(x: number, y: number, scale: number): string {
  return `<g transform="translate(${x} ${y}) scale(${scale})">` +
    path("M0 18H5V16H9V13H13V10H17V7H20V3H23V0H26V3H29V6H32V9H35V11H39V13H42V14H46V12H49V11H52V13H56V15H60V17H65V18Z","#271039") +
    path("M5 16H9V13H13V10H17V7H20V3H23V0H26V3H29V6H32V9H35V11H39V13H42V14H46V12H49V11H52V13H56V15H60V17H57V16H53V14H49V14H45V16H41V15H37V13H33V11H29V8H26V4H24V6H21V9H18V11H14V14H10V16Z","#532075") +
    path("M23 0H26V3H29V6H32V9H29V6H26V3H23Z","#7630AC") +
    path("M23 5H25V9H28V12H32V15H26V12H22V9H20V7H23Z","#38154F") +
    "</g>";
}

function diamond(x: number, y: number, size: number): string {
  return `<g transform="translate(${x} ${y}) scale(${size/12})">` +
    poly([[6,0],[12,6],[6,12],[0,6]],"#080512") +
    poly([[6,1],[11,6],[6,11],[1,6]],"#EBAAFF") +
    poly([[6,3],[9,6],[6,9],[3,6]],"#3A135F") +
    poly([[6,5],[7,6],[6,7],[5,6]],"#F2D0FF") + "</g>";
}

function renderSection(section: Section): string {
  // Panel and overlapping octagonal icon badge mirror the approved concept.
  const frame = "M21 8H579V11H585V14H590V18H595V22H598V33H595V37H590V41H585V44H579V47H21V44H15V41H10V37H5V33H2V22H5V18H10V14H15V11H21Z";
  const inner = "M22 10H578V13H584V16H589V20H593V24H596V31H593V35H588V39H583V42H578V45H22V42H16V39H11V35H7V31H4V24H7V20H11V16H16V13H22Z";
  const badge = "M38 2H81V5H86V10H90V16H92V36H90V42H86V47H81V50H38V47H33V42H29V36H27V16H29V10H33V5H38Z";
  const glyphPath = lettering(section.title, 107, 16, 2, 2.5, 17);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="${VIEWBOX}" role="img" aria-labelledby="section-title section-desc">
  <title id="section-title">${section.title}</title>
  <desc id="section-desc">Purple 16-bit RPG section banner with a custom ${section.icon} icon.</desc>
  <defs>
    <linearGradient id="panel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#110B21"/>
      <stop offset=".65" stop-color="#130D24"/>
      <stop offset="1" stop-color="#29103E"/>
    </linearGradient>
    <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F0B2FF"/>
      <stop offset=".22" stop-color="#B932EA"/>
      <stop offset=".5" stop-color="${COLORS.primary}"/>
      <stop offset="1" stop-color="#9A1FCB"/>
    </linearGradient>
    <linearGradient id="badge" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1F1134"/>
      <stop offset="1" stop-color="#10091D"/>
    </linearGradient>
    <linearGradient id="letters" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFF6FF"/>
      <stop offset=".24" stop-color="#F7E5FF"/>
      <stop offset=".75" stop-color="#E1B5FF"/>
      <stop offset="1" stop-color="${COLORS.secondary}"/>
    </linearGradient>
    <clipPath id="panel-clip"><path d="${inner}"/></clipPath>
  </defs>
  <g shape-rendering="crispEdges">
    <!-- panel outline, bevel and interior -->
    <g transform="translate(0 1)">${path(frame, COLORS.ink, 'stroke="#080512" stroke-width="2"')}</g>
    ${path(frame, "url(#metal)", 'stroke="#4A126C" stroke-width="1"')}
    ${path(inner, "url(#panel)")}
    ${rect(22,8,556,1,COLORS.light)}
    ${rect(22,10,556,1,"#4C155E")}
    ${rect(22,43,556,1,"#47215E")}
    ${rect(22,46,556,1,"#D34AFF")}
    ${rect(16,11,5,1,"#F0B2FF")}${rect(579,11,5,1,"#F0B2FF")}
    ${rect(7,19,2,3,"#D27EF4")}${rect(591,19,2,3,"#D27EF4")}
    <g clip-path="url(#panel-clip)">
      ${steppedMountain(5,35,.75)}${(section.icon === "education" ? steppedMountain(386, 30, .83) : steppedMountain(Math.max(347, 107 + section.title.length * 17 - 1),25,1.03))}${steppedMountain(545,27,1)}
      ${rect(5,43,591,1,"#33154B")}
    </g>
    <!-- diamond filigree -->
    ${rect(433,26,44,1,"#070311")}${rect(491,26,49,1,"#070311")}
    ${rect(433,25,44,1,"#BB6EE1")}${rect(491,25,49,1,"#BB6EE1")}
    ${rect(434,24,42,1,"#E8C1FA")}${rect(492,24,47,1,"#E8C1FA")}
    ${diamond(420,23,7)}${diamond(477,18,15)}${diamond(544,23,7)}
    <!-- shadowed pixel lettering -->
    ${path(glyphPath, "#080512", 'transform="translate(1.5 2)" stroke="#080512" stroke-width="1"')}
    ${path(glyphPath, "url(#letters)")}
    <!-- octagonal emblem -->
    ${path(badge,"#0A0613",'transform="translate(2 1)" stroke="#080512" stroke-width="2"')}
    ${path(badge,"url(#metal)",'stroke="#4A126C" stroke-width="1"')}
    ${path("M39 4H80V7H84V11H88V17H90V35H88V41H84V45H80V48H39V45H35V41H31V35H29V17H31V11H35V7H39Z","url(#badge)")}
    ${rect(39,2,41,1,COLORS.light)}
    ${rect(39,49,41,1,"#E37BFF")}
    <g transform="translate(38 5) scale(1.36)">${icons[section.icon]()}</g>
  </g>
</svg>
`;
}

function main(): void {
  const check = process.argv.includes("--check");
  if (process.argv.slice(2).some(arg => arg !== "--check")) {
    throw new Error("Usage: node scripts/generate-section-headers.ts [--check]");
  }
  if (!check) mkdirSync(OUTPUT, { recursive: true });
  let errors = 0;
  for (const section of SECTIONS) {
    const filename = section.slug + ".svg";
    const target = join(OUTPUT, filename);
    const expected = renderSection(section);
    if (check) {
      try {
        // Git for Windows may check out text files with CRLF.
        if (readFileSync(target, "utf8").replace(/\r\n/g, "\n") !== expected) {
          throw new Error("content differs");
        }
        console.log("OK", filename);
      } catch {
        console.error("Missing or outdated:", filename);
        errors++;
      }
    } else {
      writeFileSync(target, expected, "utf8");
      console.log("Generated", filename);
    }
  }
  if (errors) process.exitCode = 1;
}
main();
