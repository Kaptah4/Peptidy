import type { Chapter } from "../types";

/** 11.10 Vyvracení mýtů a 11.11 Slovník pojmů. */

export const myths: Chapter = {
  slug: "myty",
  number: "11.10",
  title: { cs: "Mýty a tvrzení", en: "Myths and claims" },
  summary: {
    cs: "Obecné mýty, které se opakují napříč celou oblastí, a přehled všech konkrétních tvrzení posbíraných z katalogu.",
    en: "General myths that recur across the whole field, plus an index of every specific claim collected from the catalogue.",
  },
  blocks: [
    {
      kind: "heading",
      text: { cs: "Je to přirozené, takže je to bezpečné", en: "It is natural, so it is safe" },
    },
    {
      kind: "text",
      body: {
        cs: "Přirozený původ o bezpečnosti podávání nevypovídá nic. Rozhoduje koncentrace, doba a místo.\n\nU mitochondriálních peptidů je to zvlášť názorné. Humanin i MOTS-c vznikají uvnitř buňky v množstvích, která nikdo přesně nezná, a působí tam, kde vznikly. Injekce dodá nesrovnatelně větší množství do krve, tedy někam jinam.\n\nA botulotoxin je taky přírodní produkt. Je to jeden z nejúčinnějších známých jedů.",
        en: "Natural origin says nothing about the safety of administration. Concentration, duration and location decide.\n\nWith mitochondrial peptides this is especially clear. Both humanin and MOTS-c arise inside the cell in amounts nobody knows precisely, and act where they were made. An injection delivers an incomparably larger amount into the blood, which is somewhere else.\n\nAnd botulinum toxin is a natural product too. It is among the most potent poisons known.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Je to jen sekvence aminokyselin", en: "It is only a sequence of amino acids" },
    },
    {
      kind: "text",
      body: {
        cs: "Tenhle argument má naznačit, že peptid je vlastně jen kousek bílkoviny, tedy něco jako jídlo.\n\nZ potravy se aminokyseliny vstřebávají po rozložení a tělo si z nich staví, co potřebuje. Injekce dodá hotovou molekulu s konkrétním tvarem, která sedne na konkrétní receptor a spustí konkrétní děj. Rozdíl je stejný jako mezi cihlami a hotovou zdí.\n\nPrávě proto se u peptidů řeší dávkování v desetinách miligramu a u bílkovin ve stravě v desítkách gramů.",
        en: "This argument is meant to suggest a peptide is really just a bit of protein, so something like food.\n\nFrom food, amino acids are absorbed after being broken down and the body builds what it needs from them. An injection delivers a finished molecule with a particular shape that fits a particular receptor and triggers a particular process. The difference is that between bricks and a finished wall.\n\nThat is exactly why peptide dosing is discussed in tenths of a milligram and dietary protein in tens of grams.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Nejsou hlášené vedlejší účinky, takže žádné nejsou", en: "No side effects are reported, so there are none" },
    },
    {
      kind: "text",
      body: {
        cs: "U registrovaného léku znamená prázdný sloupec něco: existuje systém hlášení, do kterého se závažné příhody sbíraly, a nic se nenašlo.\n\nU látky mimo jakýkoli dohled znamená prázdný sloupec, že hlásit nemá kdo a kam. To je docela jiné sdělení a v aplikaci se u každé takové látky píše výslovně.\n\nA je tu druhá vrstva. Účinky, které by se u řady látek v tomhle katalogu daly čekat, se neprojeví jako reakce po injekci. Zásah do růstových drah nebo do rozhodování buňky o přežití se projeví pomalu a nenápadně, tedy způsobem, který by nikdo s injekcí nespojil.",
        en: "For a registered medicine an empty column means something: a reporting system existed, serious events were collected, and nothing was found.\n\nFor a substance outside any oversight, an empty column means there is nobody and nowhere to report to. That is a rather different message, and the app says so explicitly for every such substance.\n\nAnd there is a second layer. The effects one might expect from many substances here would not show up as a reaction after an injection. Interference with growth pathways or with a cell's survival decision appears slowly and inconspicuously, in a way nobody would connect to an injection.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Doporučují to zkušení uživatelé", en: "Experienced users recommend it" },
    },
    {
      kind: "text",
      body: {
        cs: "Zkušenost z fóra má tři slabiny, které se nedají obejít počtem lidí.\n\nZa prvé, nikdo neví, co bylo ve vialce. Za druhé, nikdo nebral placebo, takže se účinek nedá odlišit od očekávání, od změny tréninku nebo od toho, že se člověk začal víc hlídat. Za třetí, o nezdarech se píše mnohem míň než o úspěších, takže výsledný obraz je zkreslený už tím, kdo se ozve.\n\nNic z toho neznamená, že jsou takové zkušenosti bezcenné. Znamená to, že nemohou nahradit měření.",
        en: "Experience from a forum has three weaknesses that no number of people can overcome.\n\nFirst, nobody knows what was in the vial. Second, nobody took a placebo, so an effect cannot be told apart from expectation, from a change in training or from simply paying more attention. Third, failures are written up far less often than successes, so the resulting picture is skewed by who speaks up.\n\nNone of this makes such experience worthless. It means it cannot replace measurement.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Konkrétní tvrzení z katalogu", en: "Specific claims from the catalogue" },
    },
    { kind: "mythIndex" },
  ],
};

export const glossary: Chapter = {
  slug: "slovnik",
  number: "11.11",
  title: { cs: "Slovník pojmů", en: "Glossary" },
  summary: {
    cs: "Pojmy, které se v aplikaci opakují, vysvětlené jednou a pořádně.",
    en: "Terms that recur throughout the app, explained once and properly.",
  },
  blocks: [
    {
      kind: "terms",
      items: [
        {
          term: { cs: "Poločas", en: "Half-life" },
          body: {
            cs: "Doba, za kterou z těla zmizí polovina látky. Určuje rozestup dávek, dobu do ustálení hladiny i to, jak rychle odezní nežádoucí účinek.",
            en: "The time in which half the substance leaves the body. It sets the dosing interval, the time to steady state and how fast an adverse effect subsides.",
          },
        },
        {
          term: { cs: "Ustálená hladina", en: "Steady state" },
          body: {
            cs: "Stav, kdy se přírůstek z nové dávky vyrovná s tím, co se mezitím odbourá. Nastává zhruba po třech a třetině poločasu.",
            en: "The state in which the increment from a new dose matches what is cleared in between. It arrives after roughly three and a third half-lives.",
          },
        },
        {
          term: { cs: "Biologická dostupnost", en: "Bioavailability" },
          body: {
            cs: "Podíl dávky, který se dostane do krevního oběhu v nezměněné podobě. U peptidů podaných ústy bývá v jednotkách procent nebo jejich zlomcích.",
            en: "The fraction of a dose reaching the bloodstream unchanged. For peptides taken by mouth it tends to be a few percent or fractions of one.",
          },
        },
        {
          term: { cs: "První průchod játry", en: "First-pass metabolism" },
          body: {
            cs: "Krev ze střeva teče nejdřív do jater, která velkou část látky odbourají dřív, než se dostane do oběhu.",
            en: "Blood from the gut flows first to the liver, which clears much of a substance before it reaches the circulation.",
          },
        },
        {
          term: { cs: "Lyofilizace", en: "Lyophilisation" },
          body: {
            cs: "Vysušení zmrazením. Prášek ve vialce takhle vzniká a v suchém stavu vydrží mnohem déle než v roztoku.",
            en: "Freeze-drying. That is how the powder in a vial is made, and dry it lasts far longer than in solution.",
          },
        },
        {
          term: { cs: "Bakteriostatická voda", en: "Bacteriostatic water" },
          body: {
            cs: "Sterilní voda s konzervantem, který brání množení bakterií. Umožňuje odebírat z jedné vialky opakovaně po dobu týdnů.",
            en: "Sterile water with a preservative that prevents bacterial growth. It allows repeated withdrawals from one vial over weeks.",
          },
        },
        {
          term: { cs: "Dílek na inzulinové stříkačce", en: "Insulin syringe unit" },
          body: {
            cs: "Jednotka inzulinu, tedy měřítko objemu vztažené k jinému léku. S obsahem vialky nemá nic společného; vztah mezi nimi vzniká teprve tím, jakým objemem se vialka naředí.",
            en: "A unit of insulin, a volume scale tied to a different drug. It has nothing to do with a vial's contents; the relationship arises only from the volume used to reconstitute it.",
          },
        },
        {
          term: { cs: "IU", en: "IU" },
          body: {
            cs: "Mezinárodní jednotka. Vyjadřuje biologickou účinnost, ne hmotnost, a používá se u látek, kde se hmotnost nedá spolehlivě přepočítat na účinek, tedy u HCG, HMG a růstového hormonu.",
            en: "International unit. It expresses biological activity, not mass, and is used where mass cannot be reliably converted to effect, that is for HCG, HMG and growth hormone.",
          },
        },
        {
          term: { cs: "Sekretagog", en: "Secretagogue" },
          body: {
            cs: "Látka, která nedodává hormon, ale nutí tělo vyplavit vlastní. Proto zůstává výdej pod kontrolou zpětné vazby a hladiny nelze vyhnat libovolně vysoko.",
            en: "A substance that supplies no hormone but prompts the body to release its own. Release therefore stays under feedback control and levels cannot be driven arbitrarily high.",
          },
        },
        {
          term: { cs: "Analog", en: "Analog" },
          body: {
            cs: "Upravená verze přirozené molekuly. Úpravy obvykle prodlužují působení nebo zvyšují odolnost proti rozkladu. Data od původní molekuly na analog automaticky neplatí.",
            en: "A modified version of a natural molecule. The modifications usually prolong action or increase resistance to breakdown. Data from the original do not automatically apply to the analog.",
          },
        },
        {
          term: { cs: "Randomizovaná studie", en: "Randomised trial" },
          body: {
            cs: "Studie, ve které o zařazení do skupiny rozhodl los. Je to základní pojistka proti tomu, aby se do léčené skupiny dostali lidé s lepší výchozí situací.",
            en: "A study in which a lottery decided group allocation. It is the basic safeguard against people with a better starting position ending up in the treated group.",
          },
        },
        {
          term: { cs: "Placebo", en: "Placebo" },
          body: {
            cs: "Srovnávací podání bez účinné látky. Bez něj se nedá odlišit účinek látky od toho, co by se stalo tak jako tak.",
            en: "A comparison treatment without the active substance. Without it, a substance's effect cannot be told apart from what would have happened anyway.",
          },
        },
        {
          term: { cs: "Primární cíl", en: "Primary endpoint" },
          body: {
            cs: "Otázka, kterou studie položila předem a podle které se hodnotí. Studie, která ho nesplnila, nedokázala to, kvůli čemu vznikla, i když hlásí zlepšení jinde.",
            en: "The question a study asked in advance and by which it is judged. A study that missed it failed to show what it was set up for, even if it reports improvement elsewhere.",
          },
        },
        {
          term: { cs: "Nezávislá replikace", en: "Independent replication" },
          body: {
            cs: "Zopakování nálezu jinou skupinou. Dokud nenastane, zůstává nález tvrzením jednoho pracoviště.",
            en: "Reproduction of a finding by another group. Until it happens, a finding remains one laboratory's claim.",
          },
        },
        {
          term: { cs: "Stažení práce", en: "Retraction" },
          body: {
            cs: "Odvolání publikované studie časopisem, obvykle kvůli chybě nebo zfalšovaným datům. Tvrzení, která z ní vycházela, tím ztrácejí podklad.",
            en: "Withdrawal of a published study by the journal, usually over error or falsified data. Claims resting on it lose their support.",
          },
        },
        {
          term: { cs: "Certifikát analýzy", en: "Certificate of analysis" },
          body: {
            cs: "Protokol z měření jedné šarže. Říká, co laboratoř našla v předloženém vzorku, ne co je ve vialce, kterou člověk dostal.",
            en: "A report from testing one batch. It says what a laboratory found in the sample submitted, not what is in the vial a person received.",
          },
        },
        {
          term: { cs: "Endotoxiny", en: "Endotoxins" },
          body: {
            cs: "Zbytky z buněčných stěn bakterií. Zůstávají i po zabití mikrobů, takže sterilní přípravek s nimi může vyvolat horečku a zimnici.",
            en: "Remnants of bacterial cell walls. They persist after microbes are killed, so a sterile product containing them can still cause fever and chills.",
          },
        },
        {
          term: { cs: "Off-label použití", en: "Off-label use" },
          body: {
            cs: "Použití registrovaného léku jinak, než na co je schválený. V medicíně běžné, ale odpovědnost přebírá předepisující lékař.",
            en: "Using a registered medicine differently from its approval. Routine in medicine, but the prescribing doctor takes on responsibility.",
          },
        },
        {
          term: { cs: "Pouze pro výzkumné účely", en: "For research use only" },
          body: {
            cs: "Právní formulace, která prodejce vyvazuje z odpovědnosti. Není to známka kvality ani kategorie čistoty.",
            en: "A legal formula that releases the seller from responsibility. It is not a mark of quality or a purity grade.",
          },
        },
      ],
    },
  ],
};
