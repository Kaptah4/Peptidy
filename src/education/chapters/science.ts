import type { Chapter } from "../types";

/** 11.1 Jak číst studii a 11.2 Metodika hodnocení. */

export const readingStudies: Chapter = {
  slug: "jak-cist-studii",
  number: "11.1",
  title: { cs: "Jak číst studii", en: "How to read a study" },
  summary: {
    cs: "Co znamená n, randomizace, zaslepení a placebo, a proč je studie na dvanácti potkanech něco úplně jiného než studie na dvou tisících lidech.",
    en: "What n, randomisation, blinding and placebo mean, and why a study in twelve rats is something entirely different from one in two thousand people.",
  },
  blocks: [
    {
      kind: "text",
      body: {
        cs: "V nabídkách peptidů se běžně píše, že něco je „doložené studiemi\". Slovo studie ale pokrývá všechno od pokusu na buňkách v laboratorní misce po randomizované hodnocení na tisících pacientů. Rozdíl mezi nimi není v podrobnostech, ale v tom, co z výsledku vůbec plyne.\n\nTahle kapitola je návod, jak si u jakéhokoli tvrzení položit pět otázek, které oddělí nález od reklamy.",
        en: "Peptide listings routinely say that something is \"backed by studies\". But the word study covers everything from an experiment on cells in a dish to a randomised evaluation in thousands of patients. The difference between them is not a detail; it decides what follows from the result at all.\n\nThis chapter is a guide to five questions that separate a finding from advertising.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Na kom to bylo zkoušeno", en: "Who it was tested in" },
    },
    {
      kind: "text",
      body: {
        cs: "Nález z buněčné kultury říká, že látka v nádobě něco dělá. Buňka v misce nemá játra, ledviny ani imunitní systém, k látce se dostane přímo a v koncentraci, kterou zvolil experimentátor. Většina látek, které v misce fungují, u zvířete nefunguje.\n\nNález ze zvířete je o řád dál, ale pořád je to jiný organismus s jinou látkovou výměnou. Historie výzkumu obezity a Alzheimerovy choroby je dlážděná myšími úspěchy, které se u lidí nezopakovaly.\n\nHumánní studie je jediná, ze které plyne něco o lidech. A i tam záleží, na jakých: výsledek u pacientů s konkrétní nemocí nevypovídá o zdravém člověku, který tutéž látku bere kvůli něčemu jinému.",
        en: "A finding in cell culture says the substance does something in a dish. A cell in a dish has no liver, kidneys or immune system; the substance reaches it directly and at a concentration the experimenter chose. Most substances that work in a dish do not work in an animal.\n\nA finding in an animal is a step further, but it is still a different organism with a different metabolism. The history of obesity and Alzheimer's research is paved with mouse successes that were never repeated in humans.\n\nA human study is the only one from which anything about humans follows. And even there it matters which humans: a result in patients with a particular disease says nothing about a healthy person taking the same substance for something else.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Kolik jich bylo", en: "How many there were" },
    },
    {
      kind: "text",
      body: {
        cs: "Písmeno n značí počet účastníků. Čím menší číslo, tím větší roli hraje náhoda a tím snadněji vyjde rozdíl, který ve skutečnosti není.\n\nU dvanácti zvířat stačí, aby dvě měla lepší den, a výsledek se převrátí. U dvou tisíc lidí se náhodné výkyvy vyrovnají. Proto se u malých studií nedá říct „neúčinkuje\", ale ani „účinkuje\": obojí by bylo tvrzení nad rámec toho, co takový soubor unese.",
        en: "The letter n stands for the number of participants. The smaller the number, the bigger the role of chance and the more easily a difference appears that is not really there.\n\nWith twelve animals it takes two having a better day for the result to flip. With two thousand people random fluctuations even out. So with small studies one cannot say \"it does not work\", but neither can one say \"it works\": both would claim more than such a sample can bear.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Randomizace, zaslepení a placebo", en: "Randomisation, blinding and placebo" },
    },
    {
      kind: "list",
      items: [
        {
          cs: "Randomizace znamená, že o zařazení do skupiny rozhodl los. Bez ní se snadno stane, že v léčené skupině skončí lidé, kterým se dařilo líp už na začátku.",
          en: "Randomisation means a lottery decided who went into which group. Without it, people who were already doing better easily end up in the treated group.",
        },
        {
          cs: "Zaslepení znamená, že účastník, a v dvojitě zaslepené studii ani hodnotitel, neví, kdo dostal co. Očekávání mění to, co člověk cítí, i to, co hodnotitel vidí.",
          en: "Blinding means the participant, and in a double-blind study the assessor too, does not know who got what. Expectation changes both what a person feels and what an assessor sees.",
        },
        {
          cs: "Placebo je srovnávací skupina, která dostane totéž bez účinné látky. Bez ní se nedá odlišit účinek látky od toho, co by se stalo tak jako tak.",
          en: "A placebo is a comparison group given the same thing without the active substance. Without one, the substance's effect cannot be told apart from what would have happened anyway.",
        },
      ],
    },
    {
      kind: "note",
      body: {
        cs: "Placebo skupina u studií na hubnutí často zhubne také, protože účast ve studii sama o sobě mění chování. Právě proto se u léku hodnotí rozdíl proti placebu, ne výsledek léčené skupiny.",
        en: "In weight-loss trials the placebo group usually loses weight too, because taking part in a trial changes behaviour by itself. That is exactly why a drug is judged by the difference from placebo, not by the treated group's result.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Co se vlastně měřilo", en: "What was actually measured" },
    },
    {
      kind: "text",
      body: {
        cs: "Primární cíl je otázka, kterou studie položila předem a podle které se hodnotí. Sekundární cíle jsou všechno ostatní, co se při té příležitosti změřilo.\n\nRozdíl je zásadní. Když se měří dvacet věcí, jedna z nich vyjde příznivě jen náhodou. Studie, která nesplnila primární cíl, ale hlásí zlepšení v sekundárním ukazateli, tedy nedokázala to, kvůli čemu vznikla.\n\nDruhá past je rozdíl mezi statistickou a klinickou významností. Statisticky významný rozdíl znamená, že nejde nejspíš o náhodu. Neříká, jestli je ten rozdíl k něčemu. Pokles bolesti o půl bodu na desetibodové škále může být statisticky významný a přitom nepostřehnutelný.",
        en: "The primary endpoint is the question the study asked in advance and by which it is judged. Secondary endpoints are everything else measured along the way.\n\nThe difference matters. When twenty things are measured, one of them comes out favourable by chance alone. A study that missed its primary endpoint but reports improvement in a secondary measure therefore failed to show what it was set up to show.\n\nThe second trap is the difference between statistical and clinical significance. A statistically significant difference means it is probably not chance. It does not say whether the difference is worth anything. A half-point drop on a ten-point pain scale can be statistically significant and imperceptible at the same time.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Zopakoval to někdo", en: "Did anyone replicate it" },
    },
    {
      kind: "text",
      body: {
        cs: "Nález se stává poznatkem, až když ho nezávisle zopakuje jiná skupina. Dokud pochází celá literatura z jednoho pracoviště, zůstává to tvrzení jednoho týmu, i kdyby vyšlo v prestižním časopise.\n\nV tomhle katalogu se to týká hned několika položek: epitalonu, cerebrolysinu, Chavinsonových bioregulátorů, P21. U GDF-11 je to ještě názornější: nález o omlazení srdce byl slavný, nezávislé zopakování ale dopadlo opačně a ukázalo se, že se špatně měřilo.\n\nA občas se stane i to nejhorší: práce, ze které tvrzení pochází, je stažena kvůli zfalšovaným datům. Přesně to potkalo zakládající práce o dihexe.",
        en: "A finding becomes knowledge only when another group replicates it independently. As long as the whole literature comes from one laboratory, it remains one team's claim, however prestigious the journal.\n\nIn this catalogue that applies to several entries: epitalon, cerebrolysin, the Chavinson bioregulators, P21. With GDF-11 it is starker still: the cardiac rejuvenation finding was famous, but independent replication came out the other way and the measurement itself turned out to be unreliable.\n\nAnd occasionally the worst happens: the paper a claim rests on is retracted over falsified data. That is exactly what befell the foundational dihexa papers.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Předčasně ukončená studie", en: "A trial stopped early" },
    },
    {
      kind: "text",
      body: {
        cs: "Ukončení vývoje může mít tři velmi odlišné příčiny a v nabídkách se mezi nimi nerozlišuje.\n\nZa prvé bezpečnostní důvod, tedy že se objevilo poškození. Tak skončil adipotide a ACE-031. Za druhé neúčinnost: látka fungovala v laboratoři, ale u lidí nepřinesla nic, což je případ AOD-9604. Za třetí obchodní důvody, kdy skončila firma nebo se změnila strategie, a látka zůstala bez sponzora. Tak dopadlo ARA-290, u kterého výsledky vypadaly slibně.\n\nZ toho plyne praktické pravidlo: „vývoj byl zastaven\" neznamená automaticky „nefunguje\" ani „je to nebezpečné\". Znamená to, že je potřeba zjistit proč.",
        en: "Development can stop for three very different reasons, and listings do not distinguish between them.\n\nFirst, safety: harm appeared. That is how adipotide and ACE-031 ended. Second, lack of efficacy: the substance worked in the laboratory but delivered nothing in people, which is the AOD-9604 case. Third, commercial reasons: the company wound down or strategy changed and the substance was left without a sponsor. That is what happened to ARA-290, whose results looked promising.\n\nHence a practical rule: \"development was halted\" means neither \"it does not work\" nor \"it is dangerous\" by itself. It means the reason has to be looked up.",
      },
    },
  ],
};

export const gradingMethod: Chapter = {
  slug: "metodika-hodnoceni",
  number: "11.2",
  title: { cs: "Metodika hodnocení", en: "How the grading works" },
  summary: {
    cs: "Podle čeho se přiděluje stupeň důkazů a stupeň rizika, proč se ty dvě osy nikdy neslučují a jak se řeší rozpory mezi zdroji.",
    en: "How the evidence grade and risk tier are assigned, why the two axes are never merged, and how conflicts between sources are handled.",
  },
  blocks: [
    {
      kind: "text",
      body: {
        cs: "Každá látka v katalogu má dvě známky. První říká, jak silné jsou důkazy o účinku, druhá jak velké je riziko. Tahle kapitola popisuje, podle čeho se přidělují, aby šlo hodnocení ověřit místo věřit mu.",
        en: "Every substance in the catalogue carries two marks. The first says how strong the evidence of effect is, the second how large the risk is. This chapter describes how they are assigned, so that the grading can be checked rather than taken on trust.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Osa A: síla důkazů", en: "Axis A: strength of evidence" },
    },
    {
      kind: "terms",
      items: [
        {
          term: { cs: "A", en: "A" },
          body: {
            cs: "Více nezávislých humánních studií, nebo registrovaný lék. V katalogu to má jen hrstka položek, například semaglutid nebo HMG.",
            en: "Multiple independent human trials, or a registered medicine. Only a handful of entries have it, for instance semaglutide or HMG.",
          },
        },
        {
          term: { cs: "B", en: "B" },
          body: {
            cs: "Humánní studie existují, ale jsou malé, krátké nebo v jiné populaci, než na jakou se tvrzení vztahuje.",
            en: "Human trials exist, but they are small, short or in a different population from the one the claim concerns.",
          },
        },
        {
          term: { cs: "C", en: "C" },
          body: {
            cs: "Jen humánní pilotní nebo pozorovací data, tedy měření hladin a souvislostí bez pokusu.",
            en: "Only human pilot or observational data: measured levels and associations, without an experiment.",
          },
        },
        {
          term: { cs: "D", en: "D" },
          body: {
            cs: "Pouze zvířecí modely. Humánní nález žádný, což u řady oblíbených peptidů platí bez výjimky.",
            en: "Animal models only. No human finding at all, which holds without exception for a number of popular peptides.",
          },
        },
        {
          term: { cs: "E", en: "E" },
          body: {
            cs: "Pouze laboratorní pokusy, teorie nebo pozorování. Sem patří i směsi, u kterých existují data ke složkám, ale ne ke kombinaci.",
            en: "Laboratory work, theory or observation only. This also covers mixtures where data exist for the components but not for the combination.",
          },
        },
      ],
    },
    {
      kind: "heading",
      text: { cs: "Osa B: riziko", en: "Axis B: risk" },
    },
    {
      kind: "terms",
      items: [
        {
          term: { cs: "R1", en: "R1" },
          body: {
            cs: "Schválený lék s popsaným bezpečnostním profilem, případně běžná kosmetická složka používaná způsobem, pro který byla vyrobena.",
            en: "An approved medicine with a characterised safety profile, or a common cosmetic ingredient used the way it was made for.",
          },
        },
        {
          term: { cs: "R2", en: "R2" },
          body: {
            cs: "Humánní bezpečnostní data existují, ale použití je mimo schválený rámec.",
            en: "Human safety data exist, but the use falls outside the approved framework.",
          },
        },
        {
          term: { cs: "R3", en: "R3" },
          body: {
            cs: "Žádná humánní bezpečnostní data. Dlouhodobé účinky nezná nikdo, protože je nikdo nesledoval.",
            en: "No human safety data. Nobody knows the long-term effects, because nobody has followed them.",
          },
        },
        {
          term: { cs: "R4", en: "R4" },
          body: {
            cs: "Doložená závažná toxicita, nebo vývoj zastavený kvůli poškození. Sem patří i látky, jejichž mechanismus míří přímo do růstových drah.",
            en: "Documented serious toxicity, or development halted over harm. It also covers substances whose mechanism aims straight at growth pathways.",
          },
        },
      ],
    },
    {
      kind: "note",
      body: {
        cs: "Obě osy jsou oddělené schválně a nikdy se neslučují do jednoho skóre. Látka může mít výborná data a přitom vysoké riziko, jako ACE-031, i mizivá data a nízké riziko, jako běžná kosmetická složka. Jedno číslo by tenhle rozdíl zahodilo.",
        en: "The two axes are deliberately separate and are never merged into a single score. A substance can have excellent data and high risk, like ACE-031, or minimal data and low risk, like an ordinary cosmetic ingredient. A single number would throw that distinction away.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Jak se řeší rozpory mezi zdroji", en: "How conflicts between sources are handled" },
    },
    {
      kind: "text",
      body: {
        cs: "Když si dva zdroje odporují, aplikace si nevybírá vítěze. Popíše rozpor a řekne, co je o něm známo.\n\nU GDF-11 stojí proti sobě práce o omlazení srdce a práce, podle které látka svalovou obnovu brzdí. V záznamu jsou obě, a k nim vysvětlení, že se běžné metody neuměly rozlišit od myostatinu. U TB-500 se rozlišuje mezi literaturou o celém thymosinu beta-4 a o fragmentu, který se pod tím názvem prodává.\n\nPravidlo zní: raději popsat nejistotu, než ji schovat za jedno číslo.",
        en: "When two sources conflict, the app does not pick a winner. It describes the conflict and says what is known about it.\n\nWith GDF-11 the papers on cardiac rejuvenation stand against work showing the substance hinders muscle repair. Both are in the entry, along with the explanation that ordinary methods could not tell it apart from myostatin. With TB-500 the literature on whole thymosin beta-4 is distinguished from the fragment actually sold under that name.\n\nThe rule is: better to describe the uncertainty than hide it behind a single number.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Co znamená prázdná sekce", en: "What an empty section means" },
    },
    {
      kind: "text",
      body: {
        cs: "Sekce se v detailu nikdy neskrývají. Když pro ni data nejsou, zůstane na místě a napíše proč.\n\nJe to záměr. U většiny látek v tomhle katalogu je právě absence dat ta hlavní informace, a schovaná sekce by budila dojem, že se na ni prostě zapomnělo.",
        en: "Sections are never hidden in an entry. When there are no data for one, it stays in place and says why.\n\nThat is deliberate. For most substances here the absence of data is the main information, and a hidden section would suggest it was simply forgotten.",
      },
    },
  ],
};
