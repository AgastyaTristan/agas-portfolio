import {
  Abril_Fatface,
  Anton,
  Bowlby_One,
  Lobster,
  Rubik_Mono_One,
  Rye,
  Silkscreen,
  UnifrakturCook,
  Yellowtail,
} from "next/font/google";

// Every tape has its own lettering. None of these are needed for the first screen.
const abril = Abril_Fatface({ weight: "400", subsets: ["latin"], preload: false });
const anton = Anton({ weight: "400", subsets: ["latin"], preload: false });
const bowlby = Bowlby_One({ weight: "400", subsets: ["latin"], preload: false });
const lobster = Lobster({ weight: "400", subsets: ["latin"], preload: false });
const rubikMono = Rubik_Mono_One({ weight: "400", subsets: ["latin"], preload: false });
const rye = Rye({ weight: "400", subsets: ["latin"], preload: false });
const silkscreen = Silkscreen({ weight: "700", subsets: ["latin"], preload: false });
const unifraktur = UnifrakturCook({ weight: "700", subsets: ["latin"], preload: false });
const yellowtail = Yellowtail({ weight: "400", subsets: ["latin"], preload: false });

export const tapeFonts = {
  abril: abril.className,
  anton: anton.className,
  bowlby: bowlby.className,
  jersey: "font-display",
  lobster: lobster.className,
  rubikMono: rubikMono.className,
  rye: rye.className,
  silkscreen: silkscreen.className,
  unifraktur: unifraktur.className,
  yellowtail: yellowtail.className,
} as const;
