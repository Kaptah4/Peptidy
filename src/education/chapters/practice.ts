import type { Chapter } from "../types";

/** 11.6 Kvalita a zdroje, 11.7 Ekonomika trhu, 11.8 Bezpečnost aplikace, 11.9 Právní status. */

export const quality: Chapter = {
  slug: "kvalita-a-zdroje",
  number: "11.6",
  title: { cs: "Kvalita a co o ní víme", en: "Quality and what we know about it" },
  summary: {
    cs: "Co je certifikát analýzy a co neznamená, rozdíl mezi čistotou a identitou, endotoxiny a sterilita, a proč deklarace nemusí odpovídat obsahu vialky.",
    en: "What a certificate of analysis is and is not, purity versus identity, endotoxins and sterility, and why a declaration need not match the vial.",
  },
  blocks: [
    {
      kind: "text",
      body: {
        cs: "Tahle kapitola neuvádí žádné dodavatele a nedá se z ní vyčíst, kde nakupovat. Popisuje jen to, co jednotlivé pojmy znamenají, protože právě jimi se v nabídkách argumentuje.",
        en: "This chapter names no suppliers and cannot be read as a shopping guide. It only explains what the terms mean, because those are exactly what listings argue with.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Certifikát analýzy", en: "Certificate of analysis" },
    },
    {
      kind: "text",
      body: {
        cs: "Certifikát analýzy je protokol z měření jedné konkrétní šarže. Když je pravý, říká, co laboratoř v předloženém vzorku našla.\n\nCo neříká: že tentýž obsah má vialka, kterou člověk dostal. Mezi vzorkem poslaným do laboratoře a zbožím na cestě k zákazníkovi je celá výroba, balení a doprava. Certifikát také nic neříká o tom, jestli si měření zadal někdo nezávislý, nebo výrobce sám, a jestli se vzorek vybíral náhodně.\n\nA protože jde o obrázek nebo soubor PDF, dá se snadno upravit nebo převzít od jiné šarže. V šedé zóně to není teoretická obava.",
        en: "A certificate of analysis is a report from measuring one specific batch. When genuine, it says what a laboratory found in the sample submitted.\n\nWhat it does not say: that the vial a person received has the same contents. Between the sample sent to the laboratory and the goods on their way to a customer lies the whole of manufacture, packaging and transport. Nor does it say whether the testing was commissioned independently or by the maker, or whether the sample was picked at random.\n\nAnd because it is an image or a PDF, it is easily edited or borrowed from another batch. In the grey zone that is not a theoretical concern.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Čistota není totéž co identita", en: "Purity is not the same as identity" },
    },
    {
      kind: "text",
      body: {
        cs: "Údaj o čistotě 99 procent říká, že drtivá většina obsahu je jedna látka. Neříká, která.\n\nIdentita se prokazuje jinou metodou: hmotnostní spektrometrií, která změří hmotnost molekuly a porovná ji s očekávanou. Čistota se obvykle měří kapalinovou chromatografií, tedy metodou, která rozdělí směs na složky a ukáže, jak velký podíl tvoří ta hlavní.\n\nBez obojího může být vialka poctivě čistá a přitom obsahovat něco jiného. U GDF-11 je to vyhrocené: běžné metody ho nerozliší od myostatinu, takže ani laboratoř snadno neurčí, co v ní je.",
        en: "A purity figure of 99 percent says the overwhelming majority of the contents is a single substance. It does not say which.\n\nIdentity is shown by a different method: mass spectrometry, which measures the molecule's mass and compares it with the expected one. Purity is usually measured by liquid chromatography, which separates a mixture into components and shows what share the main one makes up.\n\nWithout both, a vial can be honestly pure and still contain something else. With GDF-11 this is acute: ordinary methods cannot tell it from myostatin, so not even a laboratory easily determines what is in there.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Sterilita a endotoxiny", en: "Sterility and endotoxins" },
    },
    {
      kind: "text",
      body: {
        cs: "Sterilita znamená, že v přípravku nejsou živé mikroby. Endotoxiny jsou zbytky z jejich buněčných stěn, které po sobě nechají i mrtvé bakterie. Přípravek tedy může být sterilní a přesto vyvolat horečku a zimnici, pokud endotoxinů obsahuje dost.\n\nProto se u injekčních léků měří obojí zvlášť. U prášku ze šedého trhu se neměří ani jedno a k dispozici není ani doklad o tom, v jakých podmínkách se plnil.",
        en: "Sterility means there are no live microbes in a product. Endotoxins are remnants of their cell walls that even dead bacteria leave behind. So a product can be sterile and still cause fever and chills if it contains enough endotoxin.\n\nThat is why injectable medicines are tested for both separately. For grey-market powder neither is tested, and there is no record of the conditions it was filled under.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Skladování a cykly zmrazení", en: "Storage and freeze-thaw cycles" },
    },
    {
      kind: "list",
      items: [
        {
          cs: "Lyofilizovaný prášek vydrží nejdéle. V chladu a ve tmě je stabilní měsíce, u některých látek roky.",
          en: "Lyophilised powder lasts longest. Cold and dark, it is stable for months, and for some substances years.",
        },
        {
          cs: "Naředěný roztok je jiná situace. U většiny látek v tomhle katalogu není stabilita naředěného roztoku vůbec publikovaná a čísla, která kolují, pocházejí z obecných doporučení.",
          en: "A reconstituted solution is a different matter. For most substances here, stability once reconstituted is not published at all, and the figures circulating come from general guidance.",
        },
        {
          cs: "Opakované zmrazení a rozmrazení peptidům škodí. Když se roztok dělí na dávky předem, dělá se to proto, aby se každá rozmrazila jen jednou.",
          en: "Repeated freezing and thawing damages peptides. When a solution is divided into portions in advance, it is so that each is thawed only once.",
        },
        {
          cs: "O tom, jak se se zbožím zacházelo, než dorazilo, se z ničeho nedozvíte. U látky citlivé na teplo je to neznámá, kterou nelze doplnit dodatečně.",
          en: "Nothing tells you how the goods were handled before they arrived. For a heat-sensitive substance that is an unknown which cannot be filled in later.",
        },
      ],
    },
    {
      kind: "note",
      body: {
        cs: "U peptidů bez okamžitého účinku se rozdíl mezi pravým a padělaným obsahem nepozná ničím, co má člověk doma. Prášek nemá barvu, chuť ani měřitelný ukazatel. Právě proto se v tomhle katalogu u řady látek opakuje věta o tom, že obsah vialky ověřit nelze.",
        en: "For peptides with no immediate effect, nothing available at home distinguishes genuine contents from a counterfeit. The powder has no colour, taste or measurable marker. That is why the sentence about being unable to verify a vial's contents recurs across this catalogue.",
      },
    },
  ],
};

export const marketEconomics: Chapter = {
  slug: "ekonomika-trhu",
  number: "11.7",
  title: { cs: "Ekonomika trhu", en: "The economics of the market" },
  summary: {
    cs: "Proč je mezi velkoobchodní a domácí cenou řádový rozdíl, co se za marži platí a proč vyšší cena nezaručuje kvalitu.",
    en: "Why wholesale and domestic prices differ by an order of magnitude, what the margin buys, and why a higher price guarantees nothing.",
  },
  blocks: [
    {
      kind: "text",
      body: {
        cs: "Cenová pásma v aplikaci vycházejí z velkoobchodního ceníku, kde se ceny počítají za balení deseti vialek. Domácí přeprodej bývá násobně dražší a rozdíl stojí za vysvětlení, protože se z něj dá vyčíst, jak celý trh funguje.",
        en: "The price bands in the app come from a wholesale list where prices are per box of ten vials. Domestic resale tends to be several times dearer, and the gap is worth explaining, because it reveals how the whole market works.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Co se za marži platí", en: "What the margin buys" },
    },
    {
      kind: "list",
      items: [
        {
          cs: "Riziko dovozu a to, že zásilka může být zadržena. Přeprodejce ho nese za zákazníka.",
          en: "The risk of importing and of a shipment being seized. The reseller carries it for the customer.",
        },
        {
          cs: "Rychlost dodání a to, že se dá reklamovat u někoho, s kým jde mluvit stejným jazykem.",
          en: "Delivery speed and having someone to complain to who speaks the same language.",
        },
        {
          cs: "Menší balení. Kdo nechce deset vialek, platí za dělení.",
          en: "Smaller packs. Anyone who does not want ten vials pays for the splitting.",
        },
        {
          cs: "Někdy nezávislé přeměření šarže, což je jediná položka z tohohle seznamu, která má co do činění s kvalitou.",
          en: "Sometimes independent retesting of a batch, the only item on this list that has anything to do with quality.",
        },
      ],
    },
    {
      kind: "heading",
      text: { cs: "Co se za marži neplatí", en: "What the margin does not buy" },
    },
    {
      kind: "text",
      body: {
        cs: "Zboží obvykle pochází ze stejné výroby jako to velkoobchodní. Přeprodejce většinou nevyrábí, jen kupuje, přebaluje a posílá dál. Vyšší cena tedy sama o sobě neznamená jiný obsah vialky.\n\nZ toho plyne to nejdůležitější: cena nevypovídá o kvalitě ani o čistotě. Nejlevnější nabídka může obsahovat totéž co nejdražší, a nejdražší nemusí obsahovat nic.",
        en: "The goods usually come from the same manufacture as the wholesale ones. A reseller mostly does not produce anything; they buy, repack and forward. A higher price therefore does not by itself mean different contents.\n\nFrom this follows the most important point: price says nothing about quality or purity. The cheapest offer may contain the same as the dearest, and the dearest may contain nothing.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Proč menší vialka vychází dráž", en: "Why a smaller vial costs more" },
    },
    {
      kind: "text",
      body: {
        cs: "V cenových pásmech je rozpětí za miligram často široké a důvod je prozaický. Náklady na vialku, uzávěr, plnění a dopravu jsou skoro stejné, ať je v ní dva miligramy nebo sto. U malé vialky se tyhle náklady rozpočítají na malé množství látky.\n\nProto je u pásem uvedený i medián: je blíž tomu, co se skutečně kupuje, než krajní hodnoty.",
        en: "Price bands often show a wide per-milligram range, and the reason is prosaic. The cost of the vial, stopper, filling and shipping is nearly the same whether it holds two milligrams or a hundred. In a small vial those costs are spread over a small amount of substance.\n\nThat is why the bands also give a median: it is closer to what people actually buy than the extremes.",
      },
    },
    {
      kind: "note",
      body: {
        cs: "Ceny v aplikaci se neaktualizují a časem se přeznačí na historické. Poměry mezi látkami zůstávají užitečné i po letech, absolutní čísla ne.",
        en: "Prices in the app are not updated and are relabelled as historical over time. Ratios between substances stay useful for years; absolute figures do not.",
      },
    },
  ],
};

export const injectionSafety: Chapter = {
  slug: "bezpecnost-aplikace",
  number: "11.8",
  title: { cs: "Bezpečnost aplikace", en: "Injection safety" },
  summary: {
    cs: "Sterilní technika, rozdíl podkožního a nitrosvalového podání, rotace míst vpichu, jak poznat infekci a kdy jít okamžitě k lékaři.",
    en: "Sterile technique, subcutaneous versus intramuscular, rotating sites, how to spot an infection and when to seek care immediately.",
  },
  blocks: [
    {
      kind: "note",
      body: {
        cs: "Tahle kapitola nikoho k ničemu nenavádí. Popisuje, co je při podání pod kůži riziko, protože největší škody v téhle oblasti nezpůsobují látky samotné, ale nesterilní zacházení a přehlédnutá infekce.",
        en: "This chapter urges nobody to do anything. It describes what the risks of injecting under the skin are, because the greatest harm in this field comes not from the substances themselves but from non-sterile handling and missed infections.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Sterilní technika", en: "Sterile technique" },
    },
    {
      kind: "list",
      items: [
        {
          cs: "Jehla je jednorázová. Použitá jehla je tupá a nese na sobě, co potkala, takže druhý vpich bolí víc a přináší mikroby pod kůži.",
          en: "A needle is single use. A used needle is blunt and carries whatever it met, so a second puncture hurts more and takes microbes under the skin.",
        },
        {
          cs: "Zátka vialky se před každým odběrem otře alkoholem a nechá zaschnout. Vlhký alkohol se s obsahem stříkačky nemá potkat.",
          en: "The vial stopper is wiped with alcohol before each withdrawal and allowed to dry. Wet alcohol should not meet the syringe contents.",
        },
        {
          cs: "Místo vpichu se otře také a nechá zaschnout. Vpich do vlhké kůže alkohol pod ni zanese a pálí.",
          en: "The injection site is wiped too and allowed to dry. Injecting through wet skin carries alcohol underneath and stings.",
        },
        {
          cs: "Jehla se do lahvičky s rozpouštědlem nevrací. Každý vpich do zátky přenáší mikroby z povrchu dovnitř.",
          en: "A needle is not returned into the diluent bottle. Every puncture of the stopper carries surface microbes inside.",
        },
        {
          cs: "Použité jehly patří do pevné uzavíratelné nádoby, ne do koše. V lékárně se dá koupit nádoba k tomu určená.",
          en: "Used needles belong in a rigid sealable container, not a bin. Pharmacies sell containers made for it.",
        },
      ],
    },
    {
      kind: "heading",
      text: { cs: "Podkožně a nitrosvalově", en: "Subcutaneous and intramuscular" },
    },
    {
      kind: "text",
      body: {
        cs: "Podkožní podání míří do tukové vrstvy pod kůží. Používá se u drtivé většiny peptidů, protože vstřebávání je pomalejší a rovnoměrnější a jehla je krátká a tenká.\n\nNitrosvalové podání míří do svalu. Vstřebávání je rychlejší, jehla delší a riziko zásahu cévy nebo nervu vyšší. U peptidů nemá obvykle žádnou výhodu a představa, že se látka dostane přesně tam, kde má působit, doložená není.\n\nMísta vpichu se střídají. Opakované vpichy do jednoho bodu vedou ke ztvrdnutí podkoží a k horšímu vstřebávání, což je popsané i u inzulinu, který se takhle používá desítky let.",
        en: "A subcutaneous injection targets the fat layer under the skin. It is used for the vast majority of peptides, because absorption is slower and more even and the needle is short and thin.\n\nAn intramuscular injection targets muscle. Absorption is faster, the needle longer and the risk of hitting a vessel or nerve higher. For peptides it usually has no advantage, and the idea that the substance reaches exactly where it should act is not documented.\n\nSites are rotated. Repeated injections into one spot lead to hardened subcutaneous tissue and worse absorption, which is documented even for insulin, used this way for decades.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Kdy jít k lékaři", en: "When to see a doctor" },
    },
    {
      kind: "list",
      items: [
        {
          cs: "Zarudnutí, otok a bolest v místě vpichu, které se po dnu nezlepšují nebo se zhoršují. Bolestivá boule s teplou kůží může být absces a ten se sám nevstřebá.",
          en: "Redness, swelling and pain at the site that do not improve within a day or that worsen. A painful lump with warm skin may be an abscess, and it will not resolve on its own.",
        },
        {
          cs: "Horečka a zimnice po podání. Může jít o reakci na endotoxiny nebo o začínající infekci.",
          en: "Fever and chills after dosing. This can be a reaction to endotoxins or the start of an infection.",
        },
        {
          cs: "Červený pruh šířící se od místa vpichu. To je známka postupující infekce a patří do péče ještě týž den.",
          en: "A red streak spreading from the site. That is a sign of advancing infection and needs care the same day.",
        },
      ],
    },
    {
      kind: "heading",
      text: { cs: "Anafylaxe", en: "Anaphylaxis" },
    },
    {
      kind: "text",
      body: {
        cs: "Anafylaxe je prudká alergická reakce, která se rozvine během minut. Poznává se podle kombinace příznaků: kopřivka nebo vyrážka, otok rtů, jazyka nebo obličeje, dušnost nebo pískoty, sevření hrdla, závrať a pokles tlaku, případně náhlá nevolnost a zvracení.\n\nJe to stav ohrožující život a řeší se voláním záchranné služby, ne čekáním, jestli to přejde. Kdo měl závažnou alergickou reakci v minulosti, má o téhle možnosti vědět předem.",
        en: "Anaphylaxis is a violent allergic reaction that develops within minutes. It is recognised by a combination of signs: hives or rash, swelling of the lips, tongue or face, breathlessness or wheezing, throat tightness, dizziness and falling blood pressure, sometimes sudden nausea and vomiting.\n\nIt is life-threatening and is dealt with by calling emergency services, not by waiting to see whether it passes. Anyone who has had a severe allergic reaction before should know about this possibility in advance.",
      },
    },
  ],
};

export const legalStatus: Chapter = {
  slug: "pravni-status",
  number: "11.9",
  title: { cs: "Právní status v Česku a v EU", en: "Legal status in Czechia and the EU" },
  summary: {
    cs: "Co znamená registrace léku, co je neregistrovaný přípravek a co ve skutečnosti znamená označení pouze pro výzkumné účely.",
    en: "What drug registration means, what an unregistered product is, and what the label for research use only actually means.",
  },
  blocks: [
    {
      kind: "text",
      body: {
        cs: "Tahle kapitola popisuje stav, ne návod. Neradí, jak cokoli obcházet, a neuvádí, kde nakupovat.",
        en: "This chapter describes the state of things, not a how-to. It does not advise circumventing anything and names no sources.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Registrovaný lék", en: "A registered medicine" },
    },
    {
      kind: "text",
      body: {
        cs: "Registrace znamená, že léková agentura posoudila dokumentaci o výrobě, jakosti, účinnosti a bezpečnosti a přípravek schválila pro konkrétní použití. S registrací přichází příbalová informace, sledování nežádoucích účinků po uvedení na trh a odpovědnost výrobce.\n\nV katalogu takových položek není mnoho: semaglutid, tirzepatid, liraglutid, HCG, HMG, botox, oxytocin, tesamorelin, melatonin v tabletě. U některých platí registrace jen v některých zemích, což je u tesamorelinu a semaxu podstatný rozdíl.",
        en: "Registration means a medicines agency reviewed the documentation on manufacture, quality, efficacy and safety and approved the product for a specific use. With registration come a package leaflet, post-marketing surveillance of adverse effects and manufacturer liability.\n\nThere are not many such entries in this catalogue: semaglutide, tirzepatide, liraglutide, HCG, HMG, botulinum toxin, oxytocin, tesamorelin, oral melatonin. For some, registration holds only in certain countries, which is an important distinction for tesamorelin and semax.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Použití mimo registraci", en: "Off-label use" },
    },
    {
      kind: "text",
      body: {
        cs: "Registrovaný lék se dá použít i jinak, než na co je schválený. Děje se to běžně a v medicíně to má své místo, protože registrace pokrývá jen to, co výrobce doložil.\n\nRozdíl je v tom, kdo za to nese odpovědnost. Při použití mimo registraci ji přebírá předepisující lékař. Když si člověk lék opatří sám a použije ho jinak, není odpovědný nikdo a bezpečnostní data z registračních studií se na tuhle situaci nevztahují.",
        en: "A registered medicine can be used differently from what it was approved for. This happens routinely and has its place in medicine, because registration covers only what the manufacturer demonstrated.\n\nThe difference is who bears responsibility. In off-label use the prescribing doctor takes it on. When someone obtains a medicine themselves and uses it differently, nobody is responsible, and safety data from the registration trials do not apply to that situation.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Neregistrované přípravky a výzkumné chemikálie", en: "Unregistered products and research chemicals" },
    },
    {
      kind: "text",
      body: {
        cs: "Většina látek v tomhle katalogu registraci nemá nikde na světě. Prodávají se s označením, které v různých obměnách zní „pouze pro výzkumné účely\" nebo „není určeno k humánnímu použití\".\n\nTo označení není známka kvality ani kategorie čistoty. Je to právní formulace, která prodejce vyvazuje z odpovědnosti: zboží se prodává jako laboratorní materiál, a co s ním kupující udělá, už není věcí prodejce. Právě proto se u něj nesleduje sterilita, endotoxiny ani obsah.\n\nV České republice i v Evropské unii je nabízení takového přípravku k humánnímu použití nezákonné a dovoz léčiv pro vlastní potřebu je omezený.",
        en: "Most substances in this catalogue hold no registration anywhere in the world. They are sold with a label that in various wordings says \"for research use only\" or \"not for human use\".\n\nThat label is not a mark of quality or a purity grade. It is a legal formula that releases the seller from responsibility: the goods are sold as laboratory material, and what the buyer does with them is no longer the seller's concern. That is precisely why sterility, endotoxins and content are not monitored.\n\nIn Czechia and the European Union, offering such a product for human use is unlawful, and importing medicines for personal use is restricted.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Kosmetika je jiný režim", en: "Cosmetics are a different regime" },
    },
    {
      kind: "text",
      body: {
        cs: "Kosmetická složka podléhá pravidlům pro bezpečnost, ale ne pro doložení účinnosti. Tvrzení na obalu se posuzují podle pravidel pro reklamu, ne podle klinických studií.\n\nZ toho plyne, proč se u kosmetických peptidů v aplikaci opakuje, že mechanismus popsaný v laboratoři a účinek slíbený v reklamě jsou dvě různá tvrzení. A také proč je vpravení kosmetické suroviny pod kůži jiná situace než její nanesení na kůži: kosmetika není vyráběna sterilně.",
        en: "A cosmetic ingredient is subject to safety rules, but not to proving efficacy. Label claims are judged by advertising rules, not by clinical trials.\n\nHence why the app repeats, for cosmetic peptides, that a mechanism described in the laboratory and an effect promised in advertising are two different claims. And also why injecting a cosmetic raw material under the skin is a different situation from applying it to skin: cosmetics are not made sterile.",
      },
    },
    {
      kind: "heading",
      text: { cs: "Sport a doping", en: "Sport and doping" },
    },
    {
      kind: "text",
      body: {
        cs: "Řada látek z katalogu je na seznamu zakázaných látek, a to většinou v soutěži i mimo ni. Týká se to sekretagogů růstového hormonu, růstových faktorů, gonadotropinů u mužů a látek zasahujících do metabolických přepínačů.\n\nZákaz nevypovídá o účinnosti. AICAR se na seznam dostal rok po myší studii, dávno předtím, než u lidí kdokoli něco změřil.",
        en: "Many substances in the catalogue are on the prohibited list, mostly both in and out of competition. This covers growth hormone secretagogues, growth factors, gonadotropins in men and substances acting on metabolic regulators.\n\nA ban says nothing about efficacy. AICAR was listed a year after the mouse study, long before anyone measured anything in humans.",
      },
    },
  ],
};
