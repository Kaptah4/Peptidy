import { describe, expect, it } from "vitest";

import {
  courseProgress,
  daysBetween,
  matchesStopSignal,
  nextInjectionSite,
  vialStatus,
} from "./tracking";

const course = {
  startedOn: "2026-08-01",
  plannedDays: 30,
  washoutDays: 14,
  endedOn: null,
};

describe("daysBetween", () => {
  it("počítá po dnech přes přelom měsíce", () => {
    expect(daysBetween("2026-08-28", "2026-09-02")).toBe(5);
  });

  it("stejný den je nula", () => {
    expect(daysBetween("2026-08-01", "2026-08-01")).toBe(0);
  });
});

describe("courseProgress", () => {
  it("první den kúry je den jedna, ne nula", () => {
    const progress = courseProgress(course, "2026-08-01");
    expect(progress).toMatchObject({ day: 1, total: 30, finished: false });
  });

  it("uprostřed kúry ukáže, kolikátý den běží", () => {
    expect(courseProgress(course, "2026-08-15")?.day).toBe(15);
  });

  it("poslední den plánu ještě není konec", () => {
    expect(courseProgress(course, "2026-08-30")).toMatchObject({ day: 30, finished: false });
  });

  it("den po konci začíná pauza", () => {
    const progress = courseProgress(course, "2026-08-31");
    expect(progress).toMatchObject({ finished: true, washoutDay: 1, washoutRemaining: 14 });
  });

  it("poslední den pauzy zbývá jeden, potom už nic", () => {
    expect(courseProgress(course, "2026-09-13")?.washoutRemaining).toBe(1);
    expect(courseProgress(course, "2026-09-14")?.washoutRemaining).toBe(0);
    expect(courseProgress(course, "2026-09-20")?.washoutRemaining).toBe(0);
  });

  it("bez zadané pauzy se zbývající dny nedopočítávají", () => {
    const noWashout = { ...course, washoutDays: null };
    expect(courseProgress(noWashout, "2026-09-01")?.washoutRemaining).toBeNull();
  });

  it("předčasně ukončená kúra počítá pauzu od skutečného konce", () => {
    const early = { ...course, endedOn: "2026-08-10" };
    expect(courseProgress(early, "2026-08-12")).toMatchObject({
      finished: true,
      washoutDay: 2,
    });
  });

  it("nesmyslné datum nevrací nic", () => {
    expect(courseProgress({ ...course, startedOn: "nesmysl" }, "2026-08-10")).toBeNull();
  });
});

describe("vialStatus", () => {
  it("čerstvá vialka je v pořádku", () => {
    expect(vialStatus("2026-09-20", "2026-08-26")).toBe("fresh");
  });

  it("tři dny před koncem už upozorňuje", () => {
    expect(vialStatus("2026-08-29", "2026-08-26")).toBe("expiringSoon");
  });

  it("den po expiraci je prošlá", () => {
    expect(vialStatus("2026-08-25", "2026-08-26")).toBe("expired");
  });

  it("poslední den ještě není prošlá", () => {
    expect(vialStatus("2026-08-26", "2026-08-26")).toBe("expiringSoon");
  });
});

describe("nextInjectionSite", () => {
  it("bez záznamů začíná prvním místem", () => {
    expect(nextInjectionSite([])).toBe("abdomen-left-upper");
  });

  it("nepoužité místo má přednost před dávno použitým", () => {
    const used = [{ site: "abdomen-left-upper", usedOn: "2020-01-01" }];
    expect(nextInjectionSite(used)).toBe("abdomen-right-upper");
  });

  it("když jsou použitá všechna, vybere nejdéle nepoužité", () => {
    const used = [
      { site: "abdomen-left-upper", usedOn: "2026-08-20" },
      { site: "abdomen-right-upper", usedOn: "2026-08-21" },
      { site: "abdomen-left-lower", usedOn: "2026-08-22" },
      { site: "abdomen-right-lower", usedOn: "2026-08-23" },
      { site: "thigh-left", usedOn: "2026-08-24" },
      { site: "thigh-right", usedOn: "2026-08-25" },
      { site: "glute-left", usedOn: "2026-08-19" },
      { site: "glute-right", usedOn: "2026-08-26" },
    ];
    expect(nextInjectionSite(used)).toBe("glute-left");
  });

  it("počítá poslední použití, ne první", () => {
    const used = [
      { site: "abdomen-left-upper", usedOn: "2026-08-01" },
      { site: "abdomen-left-upper", usedOn: "2026-08-26" },
      { site: "abdomen-right-upper", usedOn: "2026-08-02" },
      { site: "abdomen-left-lower", usedOn: "2026-08-03" },
      { site: "abdomen-right-lower", usedOn: "2026-08-04" },
      { site: "thigh-left", usedOn: "2026-08-05" },
      { site: "thigh-right", usedOn: "2026-08-06" },
      { site: "glute-left", usedOn: "2026-08-07" },
      { site: "glute-right", usedOn: "2026-08-08" },
    ];
    expect(nextInjectionSite(used)).toBe("abdomen-right-upper");
  });
});

describe("matchesStopSignal", () => {
  const signals = [
    "Otoky, které neustupují, zejména na rukou a v obličeji",
    "Zvýšená žízeň a časté močení",
    "Silná bolest břicha vystřelující do zad",
  ];

  it("pozná popis, který odpovídá varovnému signálu", () => {
    expect(matchesStopSignal("mám otoky na rukou", signals)).toBe(true);
  });

  it("jiný tvar slova neuhodne, a proto rozhraní nabízí signály rovnou k výběru", () => {
    // Porovnání je záměrně hloupé: hledá kmeny slov, ne ohýbá češtinu.
    expect(matchesStopSignal("od včera mi otekly ruce", signals)).toBe(false);
  });

  it("pozná i jinak formulovaný popis téhož", () => {
    expect(matchesStopSignal("pořád mám žízeň", signals)).toBe(true);
  });

  it("běžnou potíž bez souvislosti neoznačí", () => {
    expect(matchesStopSignal("trochu mě bolela hlava", signals)).toBe(false);
  });

  it("prázdný popis neoznačí", () => {
    expect(matchesStopSignal("   ", signals)).toBe(false);
  });

  it("nezáleží na diakritice", () => {
    expect(matchesStopSignal("caste moceni v noci", signals)).toBe(true);
  });
});
