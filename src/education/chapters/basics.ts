import type { Chapter } from "../types";

/** 11.3 Převod dávek, 11.3b Co je peptid, 11.4 Farmakokinetika, 11.5 Proč ne v tabletě. */

export const animalDoses: Chapter = {
  slug: "prevod-davek-ze-zvirat",
  number: "11.3",
  title: { cs: "Převod dávek ze zvířat na člověka", en: "Converting animal doses to humans" },
  summary: {
    cs: "Nejčastější zdroj nesmyslných čísel v téhle oblasti. Proč se nepřepočítává lineárně přes hmotnost a co dá správný převod.",
    en: "The most common source of nonsensical figures in this field. Why weight-based scaling is wrong and what the correct conversion gives.",
  },
  blocks: [
    {
      kind: "text",
      body: {
        cs: "Většina látek v tomhle katalogu má data jen ze zvířat. Odtud pochází i většina čísel, která kolují po fórech, a odtud pochází i většina chyb.\n\nPokus obvykle uvádí dávku v miligramech na kilogram hmotnosti zvířete. Vypadá to, že stačí vynásobit vlastní hmotností. Nestačí.",
        en: "Most substances in this catalogue have data only from animals. That is where most of the figures circulating on forums come from, and where most of the errors come from too.\n\nAn experiment usually reports a dose in milligrams per kilogram of animal body weight. It looks as though multiplying by your own weight is enough. It is not.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Proč lineární přepočet neplatí", en: "Why linear scaling does not hold" },
    },
    {
      kind: "text",
      body: {
        cs: "Menší tvor má na jednotku hmotnosti mnohem větší povrch těla a mnohem rychlejší látkovou výměnu. Myš spotřebuje kyslík a odbourá látku několikanásobně rychleji než člověk. Aby dosáhla srovnatelné expozice, musí dostat na kilogram víc.\n\nPřepočet, který tuhle skutečnost zohledňuje, jde přes tělesný povrch. V regulační praxi se vyjadřuje koeficienty, jejichž poměr říká, kolikrát se dávka na kilogram zmenší.\n\nU myši je ten poměr zhruba 3 ku 37. Dávka 10 mg na kilogram u myši odpovídá u člověka asi 0,81 mg na kilogram, ne 10. Rozdíl je víc než dvanáctinásobný, a přesně v tomhle násobku se v komunitních přepočtech chybuje.",
        en: "A smaller creature has far more body surface per unit of weight and a far faster metabolism. A mouse consumes oxygen and clears a substance several times faster than a human. To reach comparable exposure it has to receive more per kilogram.\n\nThe conversion that accounts for this goes through body surface area. In regulatory practice it is expressed by coefficients whose ratio says how much the per-kilogram dose shrinks.\n\nFor a mouse that ratio is roughly 3 to 37. A dose of 10 mg per kilogram in a mouse corresponds to about 0.81 mg per kilogram in a human, not 10. The difference is more than twelvefold, and that multiple is exactly where community conversions go wrong.",
      },
    },
    { kind: "tool", tool: "animalDose" },
    {
      kind: "note",
      body: {
        cs: "Výsledek převodu je akademická informace, ne dávkovací doporučení. Říká jen, jaká dávka u člověka odpovídá téže expozici. Neříká nic o tom, jestli má takovou dávku někdo dostat, ani jestli se účinek pozorovaný u zvířete u člověka vůbec objeví.",
        en: "The result of the conversion is an academic figure, not a dosing recommendation. It says only what dose in a human corresponds to the same exposure. It says nothing about whether anyone should receive that dose, or whether the effect seen in an animal appears in a human at all.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Co převod nespraví", en: "What conversion does not fix" },
    },
    {
      kind: "list",
      items: [
        {
          cs: "Správně převedená dávka z myší studie je pořád dávka z myší studie. Že látka u myši fungovala, o člověku nevypovídá.",
          en: "A correctly converted dose from a mouse study is still a dose from a mouse study. That it worked in a mouse says nothing about a human.",
        },
        {
          cs: "Převod platí pro celkovou expozici, ne pro to, kam se látka v těle dostane. Myš a člověk mají jinak propustnou hematoencefalickou bariéru a jinou stavbu tkání.",
          en: "The conversion applies to overall exposure, not to where the substance goes in the body. Mouse and human differ in blood-brain barrier permeability and tissue structure.",
        },
        {
          cs: "U pokusů, kde se látka podávala jinou cestou, tedy do dutiny břišní nebo přímo do mozkových komor, převod nedává smysl vůbec. Takovou cestu u člověka nikdo nepoužije.",
          en: "For experiments using a different route, into the abdominal cavity or directly into the brain ventricles, the conversion makes no sense at all. Nobody uses such a route in a human.",
        },
        {
          cs: "Bezpečnostní hranice se nepřevádějí. Že zvíře dávku sneslo, neznamená, že ji snese člověk.",
          en: "Safety margins do not transfer. That an animal tolerated a dose does not mean a human will.",
        },
      ],
    },
  ],
};

export const whatIsPeptide: Chapter = {
  slug: "co-je-peptid",
  number: "11.3b",
  title: { cs: "Co je vlastně peptid", en: "What a peptide actually is" },
  summary: {
    cs: "Rozdíl mezi peptidem, bílkovinou, malou molekulou a hormonem, a proč se v peptidových ceníkách objevují látky, které peptidy nejsou.",
    en: "The difference between a peptide, a protein, a small molecule and a hormone, and why peptide listings contain substances that are not peptides.",
  },
  blocks: [
    {
      kind: "text",
      body: {
        cs: "Peptid je řetězec aminokyselin spojených peptidovou vazbou. Hranice mezi peptidem a bílkovinou je dohodnutá, ne přírodní: zhruba do padesáti aminokyselin se mluví o peptidu, nad to o bílkovině.\n\nZ toho plynou vlastnosti, které mají skoro všechny peptidy společné: rozloží se v trávicím traktu, špatně procházejí membránami, v těle vydrží krátce a odbourávají se na aminokyseliny, které tělo použije znovu.\n\nV ceníkách se ale pod hlavičkou peptidů prodává i řada látek, které do téhle definice nespadají. Chovají se jinak, a proto je v aplikaci u každé z nich viditelný štítek a vysvětlení, čím vlastně je.",
        en: "A peptide is a chain of amino acids joined by peptide bonds. The line between a peptide and a protein is a convention, not a natural boundary: up to roughly fifty amino acids we speak of a peptide, above that of a protein.\n\nFrom this follow properties nearly all peptides share: they break down in the digestive tract, cross membranes poorly, last a short time in the body and are cleared into amino acids the body reuses.\n\nBut price lists sell plenty of substances under the peptide heading that do not fit this definition. They behave differently, which is why each one in the app carries a visible label and an explanation of what it actually is.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Třídy, které v aplikaci najdete", en: "The classes you will find in the app" },
    },
    {
      kind: "terms",
      items: [
        {
          term: { cs: "Přirozený peptid", en: "Natural peptide" },
          body: {
            cs: "Řetězec, který se v těle nebo v přírodě vyskytuje, například humanin nebo MOTS-c.",
            en: "A chain that occurs in the body or in nature, for instance humanin or MOTS-c.",
          },
        },
        {
          term: { cs: "Syntetický analog peptidu", en: "Synthetic peptide analog" },
          body: {
            cs: "Upravená verze přirozené molekuly, obvykle se záměnami aminokyselin nebo s navázanou mastnou kyselinou, aby vydržela déle. Semaglutid, CJC-1295, PT-141.",
            en: "A modified version of a natural molecule, usually with substituted amino acids or an attached fatty acid so it lasts longer. Semaglutide, CJC-1295, PT-141.",
          },
        },
        {
          term: { cs: "Peptidový hormon", en: "Peptide hormone" },
          body: {
            cs: "Hormon, který je svou stavbou peptid nebo bílkovina. HCG a HMG jsou navíc složené ze dvou podjednotek s cukernými řetězci, což jim prodlužuje působení.",
            en: "A hormone that is a peptide or protein by structure. HCG and HMG are also made of two subunits with sugar chains, which lengthens their action.",
          },
        },
        {
          term: { cs: "Růstový faktor", en: "Growth factor" },
          body: {
            cs: "Bílkovina, která buňkám říká, aby rostly nebo se dělily. IGF-1 LR3, GDF-11, follistatin.",
            en: "A protein telling cells to grow or divide. IGF-1 LR3, GDF-11, follistatin.",
          },
        },
        {
          term: { cs: "Fúzní bílkovina", en: "Fusion protein" },
          body: {
            cs: "Uměle spojené části dvou bílkovin, obvykle proto, aby výsledek vydržel v těle déle. ACE-031.",
            en: "Parts of two proteins joined artificially, usually so the result lasts longer in the body. ACE-031.",
          },
        },
        {
          term: { cs: "Kosmetický peptid", en: "Cosmetic peptide" },
          body: {
            cs: "Krátký peptid určený do krému, ne pod kůži. Argirelin, SNAP-8, Matrixyl 3000, oligopeptid-24.",
            en: "A short peptide meant for a cream, not for under the skin. Argireline, SNAP-8, Matrixyl 3000, oligopeptide-24.",
          },
        },
        {
          term: { cs: "Bílkovinný toxin", en: "Protein toxin" },
          body: {
            cs: "Botulotoxin. Je to bílkovina, ale patří mezi nejúčinnější známé jedy a dávkuje se v miliardtinách gramu.",
            en: "Botulinum toxin. It is a protein, but among the most potent poisons known, dosed in billionths of a gram.",
          },
        },
        {
          term: { cs: "Malá molekula", en: "Small molecule" },
          body: {
            cs: "Není to peptid vůbec. Vyrábí se chemickou syntézou, často funguje v tabletě a odbourávají ji jaterní enzymy. MK-677, SLU-PP-332, dihexa.",
            en: "Not a peptide at all. Made by chemical synthesis, often works as a tablet and is cleared by liver enzymes. MK-677, SLU-PP-332, dihexa.",
          },
        },
        {
          term: { cs: "Analog nukleosidu a nukleotid", en: "Nucleoside analog and nucleotide" },
          body: {
            cs: "Molekuly příbuzné stavebním kamenům DNA a RNA. AICAR a NAD+.",
            en: "Molecules related to the building blocks of DNA and RNA. AICAR and NAD+.",
          },
        },
        {
          term: { cs: "Nepeptidový hormon", en: "Non-peptide hormone" },
          body: {
            cs: "Hormon jiné chemické povahy, například melatonin, který vychází z aminokyseliny tryptofanu, ale peptid to není.",
            en: "A hormone of a different chemical nature, such as melatonin, derived from the amino acid tryptophan but not a peptide.",
          },
        },
        {
          term: { cs: "Rozpouštědlo", en: "Solvent" },
          body: {
            cs: "Bakteriostatická voda. Nemá mít žádný účinek, jejím úkolem je prášek rozpustit a zabránit množení bakterií.",
            en: "Bacteriostatic water. It is meant to have no effect; its job is to dissolve powder and prevent bacterial growth.",
          },
        },
        {
          term: { cs: "Přípravek s nezveřejněným složením", en: "Undisclosed formulation" },
          body: {
            cs: "Výrobek, u kterého se složení nezveřejňuje. Lemon bottle a red lip balm. Bez znalosti složení se nedá posoudit ani účinek, ani riziko.",
            en: "A product whose composition is not disclosed. Lemon bottle and red lip balm. Without knowing the composition, neither effect nor risk can be assessed.",
          },
        },
      ],
    },
    {
      kind: "note",
      body: {
        cs: "Proč to má praktický důsledek: peptid se nedá vzít v tabletě, malá molekula ano. Peptid neinteraguje s jaterními enzymy, malá molekula může. Peptid se odbourá na aminokyseliny, hormon může zasáhnout do celé osy. Označení „peptid\" na ceníku o vlastnostech látky nevypovídá.",
        en: "Why this has practical consequences: a peptide cannot be taken as a tablet, a small molecule can. A peptide does not interact with liver enzymes, a small molecule may. A peptide is cleared into amino acids, while a hormone can reach into a whole axis. The word \"peptide\" on a price list says nothing about a substance's properties.",
      },
    },
  ],
};

export const pharmacokinetics: Chapter = {
  slug: "farmakokinetika-prakticky",
  number: "11.4",
  title: { cs: "Farmakokinetika prakticky", en: "Pharmacokinetics in practice" },
  summary: {
    cs: "Poločas, hromadění a ustálená hladina. Proč se CJC-1295 s DAC a bez DAC chovají úplně jinak a co dělá pegylace.",
    en: "Half-life, accumulation and steady state. Why CJC-1295 with and without DAC behave completely differently, and what pegylation does.",
  },
  blocks: [
    {
      kind: "text",
      body: {
        cs: "Poločas je doba, za kterou z těla zmizí polovina látky. Je to nejužitečnější jediné číslo, které se o látce dá znát, protože z něj plyne skoro všechno praktické: jak často se podává, jak dlouho trvá, než se hladina ustálí, a jak rychle odezní případný nežádoucí účinek.",
        en: "The half-life is the time in which half the substance leaves the body. It is the single most useful number to know about a substance, because nearly everything practical follows from it: how often it is given, how long the level takes to settle and how quickly an adverse effect subsides.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Hromadění a ustálená hladina", en: "Accumulation and steady state" },
    },
    {
      kind: "text",
      body: {
        cs: "Když se další dávka podá dřív, než odezní ta předchozí, zbytky se sčítají. Hladina roste, dokud se přírůstek nevyrovná s odbouráváním, a od té chvíle kolísá kolem ustálené hodnoty.\n\nRozhoduje poměr rozestupu a poločasu. Při rozestupu rovném poločasu vyjde ustálená hladina dvojnásobná proti první dávce. Při rozestupu pěti poločasů se prakticky nic nehromadí.\n\nDruhá věc, která z poločasu plyne, je čas do ustálení. K devadesáti procentům ustálené hladiny je to zhruba tři a třetina poločasu, ať je dávka jakákoli. U semaglutidu s poločasem týden to znamená přes měsíc, a právě proto se dávka nezvyšuje po prvním podání: člověk by reagoval na hodnotu, která ještě není konečná.",
        en: "When the next dose comes before the previous one has cleared, the remainders add up. The level rises until the increment matches clearance, and from then on it fluctuates around a steady value.\n\nWhat decides this is the ratio of interval to half-life. With an interval equal to the half-life, the steady level comes out twice the first dose. With an interval of five half-lives, practically nothing accumulates.\n\nThe second thing that follows from the half-life is the time to steady state. Reaching ninety percent takes roughly three and a third half-lives, whatever the dose. For semaglutide, with a half-life of a week, that is over a month, which is exactly why the dose is not raised after the first injection: you would be reacting to a value that is not yet final.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Dvě podoby téže látky", en: "Two versions of the same substance" },
    },
    {
      kind: "text",
      body: {
        cs: "CJC-1295 je nejnázornější příklad v celém katalogu. Prodává se ve dvou verzích, které se liší jedinou chemickou spojkou.\n\nVerze bez DAC působí desítky minut. Vyvolá jeden nárůst růstového hormonu, který odezní, a nárazový rytmus výdeje zůstane zachovaný. Verze s DAC se v krvi váže na albumin a vydrží šest až osm dní. Hladina se kumuluje a IGF-1 zůstává zvýšené nepřetržitě.\n\nJsou to dvě různé látky s dávkováním, které se neprolíná: co je u jedné denní dávka, je u druhé týdenní. V nabídkách se přitom obě popisují stejným názvem.",
        en: "CJC-1295 is the clearest example in the whole catalogue. It is sold in two versions differing by a single chemical linker.\n\nThe version without DAC acts for tens of minutes. It produces one growth hormone rise that subsides, and the pulsatile rhythm of release is preserved. The DAC version binds albumin in the blood and lasts six to eight days. Levels accumulate and IGF-1 stays elevated continuously.\n\nThese are two different substances whose dosing does not overlap: what is a daily dose for one is a weekly dose for the other. Yet listings describe both under the same name.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Čím se působení prodlužuje", en: "How action is prolonged" },
    },
    {
      kind: "list",
      items: [
        {
          cs: "Navázaná mastná kyselina drží molekulu u albuminu v krvi. Tak fungují semaglutid, tirzepatid i kagrilintid, u kterých z minut vzniknou dny.",
          en: "An attached fatty acid keeps the molecule bound to albumin in the blood. That is how semaglutide, tirzepatide and cagrilintide turn minutes into days.",
        },
        {
          cs: "Pegylace znamená navázání dlouhého řetězce polyetylenglykolu. Molekula tím zvětší svůj objem, ledviny ji odfiltrují pomaleji a v těle vydrží déle. Tak vzniká PEG-MGF z MGF.",
          en: "Pegylation means attaching a long polyethylene glycol chain. The molecule grows in size, the kidneys filter it out more slowly and it lasts longer. That is how PEG-MGF is made from MGF.",
        },
        {
          cs: "Záměna aminokyselin brání enzymům, které řetězec ukusují od konců. Tak vznikly analogy GHRH i upravené verze semaxu a selanku.",
          en: "Substituting amino acids blocks the enzymes that nibble the chain from its ends. That is how the GHRH analogs and the modified versions of semax and selank came about.",
        },
      ],
    },
    {
      kind: "note",
      body: {
        cs: "Delší působení není samo o sobě výhoda. Znamená taky, že nežádoucí účinek neodezní za hodinu, ale za týdny, a že se chyba v dávce nedá odčinit vynecháním další dávky.",
        en: "Longer action is not an advantage in itself. It also means an adverse effect does not pass in an hour but over weeks, and that a dosing error cannot be undone by skipping the next dose.",
      },
    },
  ],
};

export const oralRoute: Chapter = {
  slug: "proc-peptidy-nefunguji-v-tablete",
  number: "11.5",
  title: { cs: "Proč peptidy nefungují v tabletě", en: "Why peptides do not work as tablets" },
  summary: {
    cs: "Trávení, průchod játry a biologická dostupnost. Co znamená, když se u peptidu píše, že se dá brát ústy.",
    en: "Digestion, first pass through the liver and bioavailability. What it means when a peptide is said to work by mouth.",
  },
  blocks: [
    {
      kind: "text",
      body: {
        cs: "Trávicí trakt je zařízení na rozkládání bílkovin na aminokyseliny. Peptid je krátká bílkovina. Když se spolkne, dopadne stejně jako kousek masa: enzymy v žaludku a ve střevě ho rozstříhají dřív, než se stihne vstřebat.\n\nCo projde, čeká druhá překážka. Krev ze střeva teče nejdřív do jater, a ta velkou část látek zachytí a odbourají ještě před vstupem do oběhu. Tomu se říká první průchod játry.",
        en: "The digestive tract is a machine for breaking proteins down into amino acids. A peptide is a short protein. Swallowed, it fares like a piece of meat: enzymes in the stomach and gut cut it up before it can be absorbed.\n\nWhatever gets through faces a second obstacle. Blood from the gut flows first to the liver, which captures and clears much of it before it enters the circulation. This is called first-pass metabolism.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Biologická dostupnost", en: "Bioavailability" },
    },
    {
      kind: "text",
      body: {
        cs: "Biologická dostupnost je podíl dávky, který se dostane do krevního oběhu v nezměněné podobě. U injekce pod kůži je vysoká, u peptidu podaného ústy bývá v jednotkách procent nebo v jejich zlomcích, a navíc se mezi lidmi i mezi jednotlivými dávkami hodně liší.\n\nProto existují registrované tabletové formy jen tam, kde se s tím výrobce vypořádal zvláštním trikem. Tableta se semaglutidem obsahuje mnohonásobně víc účinné látky než injekce a musí se užívat nalačno s malým množstvím vody, protože jinak se nevstřebá vůbec.",
        en: "Bioavailability is the fraction of a dose that reaches the bloodstream unchanged. For a subcutaneous injection it is high; for a peptide taken by mouth it tends to be a few percent or fractions of one, and it varies widely between people and between doses.\n\nThat is why registered oral forms exist only where the manufacturer solved this with a special trick. The semaglutide tablet contains many times more active substance than the injection and must be taken fasting with a small amount of water, because otherwise it is not absorbed at all.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Výjimky, které nejsou výjimkami", en: "Exceptions that are not exceptions" },
    },
    {
      kind: "list",
      items: [
        {
          cs: "KPV a BPC-157 se popisují jako účinné ústy. U KPV to má zvířecí podklad, ale nejde o vstřebání do krve: peptid přežije natolik, aby dosáhl střevní sliznice, kde má působit. Na potíže mimo trávicí trakt se to nevztahuje.",
          en: "KPV and BPC-157 are described as working by mouth. For KPV there is animal support, but it is not about absorption into the blood: the peptide survives enough to reach the intestinal lining where it should act. That does not extend to problems outside the gut.",
        },
        {
          cs: "MK-677 funguje v tabletě, ale není to peptid. Je to malá molekula, na kterou trávicí enzymy nemají.",
          en: "MK-677 works as a tablet, but it is not a peptide. It is a small molecule that digestive enzymes cannot touch.",
        },
        {
          cs: "Nosní podání obchází trávení, ne první průchod játry, a proto se používá u semaxu a selanku. Dávka na jedno stisknutí ale závisí na tom, jak se roztok naředil, ne na tom, co je napsané na vialce.",
          en: "The nasal route bypasses digestion, not the liver's first pass, which is why it is used for semax and selank. But the dose per actuation depends on how the solution was made up, not on what the vial says.",
        },
        {
          cs: "Kolagenové peptidy v doplňcích stravy se opravdu vstřebávají, jenže jako aminokyseliny a krátké úlomky. Do kůže se nedostane hotový kolagen, tělo si z dodaných stavebních kamenů staví, co potřebuje.",
          en: "Collagen peptides in supplements really are absorbed, but as amino acids and short fragments. No finished collagen reaches the skin; the body builds what it needs from the supplied building blocks.",
        },
      ],
    },
  ],
};
