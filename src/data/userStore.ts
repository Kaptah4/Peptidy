import Dexie, { type EntityTable } from "dexie";

/**
 * Jediná cesta k uživatelským datům. Žádná komponenta nesahá na Dexie
 * přímo — díky tomu je možné později doplnit volitelnou synchronizaci,
 * aniž by se sahalo do obrazovek.
 *
 * Data zařízení nikdy neopouštějí. V1 nemá přihlašování ani synchronizaci.
 */

/** Společný základ všech uživatelských záznamů, připravený na budoucí sync. */
type SyncableRecord = {
  id: string;
  updatedAt: string;
  /** Soft delete — smazaný záznam zůstává, aby se dal jednou replikovat. */
  deletedAt: string | null;
};

export type Course = SyncableRecord & {
  compoundId: string;
  startedOn: string;
  plannedDays: number;
  /** Doporučená pauza po skončení, v dnech. Vyplňuje se z dat látky. */
  washoutDays: number | null;
  dose: string;
  note: string;
  endedOn: string | null;
};

export type Vial = SyncableRecord & {
  compoundId: string;
  /** Množství ve vialce před ředěním, v jednotce látky. */
  amount: number;
  unit: string;
  diluentMl: number;
  reconstitutedOn: string;
  /** Vypočtená expirace obsahu podle stability po naředění. */
  expiresOn: string;
  note: string;
};

export type InjectionSite = SyncableRecord & {
  courseId: string | null;
  usedOn: string;
  /** Identifikátor místa vpichu z mapy těla. */
  site: string;
  note: string;
};

export type SideEffectLog = SyncableRecord & {
  compoundId: string;
  occurredOn: string;
  description: string;
  severity: "mild" | "moderate" | "severe";
  /** true, když popis odpovídá některému ze `stopSignals` dané látky. */
  matchesStopSignal: boolean;
};

export type BiomarkerEntry = SyncableRecord & {
  measuredOn: string;
  marker: string;
  value: number;
  unit: string;
  note: string;
};

/** Potvrzení úvodního upozornění. Jediný záznam s pevným id. */
export type AppState = {
  key: string;
  value: string;
};

class PeptidyDatabase extends Dexie {
  courses!: EntityTable<Course, "id">;
  vials!: EntityTable<Vial, "id">;
  injectionSites!: EntityTable<InjectionSite, "id">;
  sideEffects!: EntityTable<SideEffectLog, "id">;
  biomarkers!: EntityTable<BiomarkerEntry, "id">;
  appState!: EntityTable<AppState, "key">;

  constructor() {
    super("peptidy");
    this.version(1).stores({
      courses: "id, compoundId, startedOn, deletedAt",
      vials: "id, compoundId, expiresOn, deletedAt",
      injectionSites: "id, courseId, usedOn, deletedAt",
      sideEffects: "id, compoundId, occurredOn, deletedAt",
      biomarkers: "id, marker, measuredOn, deletedAt",
      appState: "key",
    });
  }
}

/**
 * V anonymním režimu prohlížeč IndexedDB odmítne. Aplikace pak běží dál
 * s daty jen v paměti a musí to uživateli říct — tiše ztrácet záznamy
 * je horší než je nenabídnout.
 */
let storageUnavailableReason: string | null = null;

export function storageStatus() {
  return {
    persistent: storageUnavailableReason === null,
    reason: storageUnavailableReason,
  };
}

const db = new PeptidyDatabase();

db.open().catch((err: Error) => {
  storageUnavailableReason = err.message;
});

/* ------------------------------------------------------------------ *
 * Pomocníci
 * ------------------------------------------------------------------ */

function newId(): string {
  return crypto.randomUUID();
}

function stamp<T extends object>(data: T): T & Pick<SyncableRecord, "id" | "updatedAt" | "deletedAt"> {
  return { ...data, id: newId(), updatedAt: new Date().toISOString(), deletedAt: null };
}

type Table =
  | "courses"
  | "vials"
  | "injectionSites"
  | "sideEffects"
  | "biomarkers";

/** Tvar zálohy. Definován samostatně, aby import a export nezávisely jeden na druhém. */
export type ExportPayload = {
  format: "peptidy-export";
  version: number;
  exportedAt: string;
  courses: Course[];
  vials: Vial[];
  injectionSites: InjectionSite[];
  sideEffects: SideEffectLog[];
  biomarkers: BiomarkerEntry[];
};

/** Vrátí jen živé záznamy — smazané zůstávají v databázi kvůli budoucí synchronizaci. */
async function listLive<T extends SyncableRecord>(table: Table): Promise<T[]> {
  const rows = (await db[table].toArray()) as unknown as T[];
  return rows.filter((r) => r.deletedAt === null);
}

/* ------------------------------------------------------------------ *
 * Veřejné API
 * ------------------------------------------------------------------ */

export const userStore = {
  status: storageStatus,

  courses: {
    list: () => listLive<Course>("courses"),
    add: (data: Omit<Course, keyof SyncableRecord>) => db.courses.add(stamp(data)),
    update: (id: string, changes: Partial<Omit<Course, keyof SyncableRecord>>) =>
      db.courses.update(id, { ...changes, updatedAt: new Date().toISOString() }),
    remove: (id: string) =>
      db.courses.update(id, {
        deletedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }),
  },

  vials: {
    list: () => listLive<Vial>("vials"),
    add: (data: Omit<Vial, keyof SyncableRecord>) => db.vials.add(stamp(data)),
    remove: (id: string) =>
      db.vials.update(id, {
        deletedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }),
  },

  injectionSites: {
    list: () => listLive<InjectionSite>("injectionSites"),
    add: (data: Omit<InjectionSite, keyof SyncableRecord>) => db.injectionSites.add(stamp(data)),
  },

  sideEffects: {
    list: () => listLive<SideEffectLog>("sideEffects"),
    add: (data: Omit<SideEffectLog, keyof SyncableRecord>) => db.sideEffects.add(stamp(data)),
  },

  biomarkers: {
    list: () => listLive<BiomarkerEntry>("biomarkers"),
    add: (data: Omit<BiomarkerEntry, keyof SyncableRecord>) => db.biomarkers.add(stamp(data)),
  },

  appState: {
    get: async (key: string) => (await db.appState.get(key))?.value ?? null,
    set: (key: string, value: string) => db.appState.put({ key, value }),
  },

  /** Kompletní záloha včetně smazaných záznamů, aby import nic neztratil. */
  async exportAll(): Promise<ExportPayload> {
    const [courses, vials, injectionSites, sideEffects, biomarkers] = await Promise.all([
      db.courses.toArray(),
      db.vials.toArray(),
      db.injectionSites.toArray(),
      db.sideEffects.toArray(),
      db.biomarkers.toArray(),
    ]);
    return {
      format: "peptidy-export",
      version: 1,
      exportedAt: new Date().toISOString(),
      courses,
      vials,
      injectionSites,
      sideEffects,
      biomarkers,
    };
  },

  /** Import slučuje podle id a novějšího `updatedAt`, nikdy nemaže cizí záznamy. */
  async importAll(payload: ExportPayload) {
    if (payload?.format !== "peptidy-export") {
      throw new Error("Soubor není záloha z této aplikace.");
    }
    await db.transaction(
      "rw",
      [db.courses, db.vials, db.injectionSites, db.sideEffects, db.biomarkers],
      async () => {
        await db.courses.bulkPut(payload.courses ?? []);
        await db.vials.bulkPut(payload.vials ?? []);
        await db.injectionSites.bulkPut(payload.injectionSites ?? []);
        await db.sideEffects.bulkPut(payload.sideEffects ?? []);
        await db.biomarkers.bulkPut(payload.biomarkers ?? []);
      },
    );
  },
};
