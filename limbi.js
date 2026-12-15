// TRADUCERI (engleza, franceza, germana) pentru textele din index.html si chestionar.
// Fiecare cheie are 3 variante, in ordinea: [engleza, franceza, germana].
// Pastreaza ghilimelele si virgulele. Citeste CUM-MODIFIC-SITE.txt.
var TXT2 = {
  wro: ["WhatsApp · Romania", "WhatsApp · Roumanie", "WhatsApp · Rumänien"],
  wch: ["WhatsApp · Switzerland", "WhatsApp · Suisse", "WhatsApp · Schweiz"],
  wuk: ["WhatsApp · United Kingdom", "WhatsApp · Royaume-Uni", "WhatsApp · Vereinigtes Königreich"],
  q1: ["Have you longed for a place where time doesn’t rush and the loudest sound is the chirping of birds?", "Avez-vous rêvé d’un endroit où le temps ne court pas et où le bruit le plus fort est le chant des oiseaux ?", "Haben Sie sich einen Ort gewünscht, an dem die Zeit nicht rennt und der lauteste Klang das Zwitschern der Vögel ist?"],
  q2: ["A place where clean air fills your lungs and your eyes don’t know where to look, so much beauty, in every season?", "Un endroit où l’air pur remplit vos poumons et où vos yeux ne savent où se poser, tant il y a de beauté, en toute saison ?", "Ein Ort, an dem die reine Luft Ihre Lungen füllt und Ihre Augen vor lauter Schönheit nicht wissen, wohin sie schauen sollen, in jeder Jahreszeit?"],
  q3: ["A place just for you, where you can recharge body and soul and escape the daily hustle?", "Un endroit rien qu’à vous, où recharger le corps et l’âme et s’évader du tourbillon quotidien ?", "Ein Ort nur für Sie, an dem Sie Körper und Seele aufladen und dem Alltagstrubel entfliehen können?"],
  lead: ["Then I think you have found what you were looking for: places for you and your loved ones, in a fairy-tale mountain area that keeps developing without losing its natural beauty.", "Alors je crois que vous avez trouvé ce que vous cherchiez : des lieux pour vous et vos proches, dans une région de montagne de conte de fées, en plein développement, sans que sa beauté naturelle soit altérée.", "Dann haben Sie, glaube ich, gefunden, was Sie suchten: Orte für Sie und Ihre Liebsten, in einer märchenhaften Berggegend, die sich weiterentwickelt, ohne ihre natürliche Schönheit zu verlieren."],
  lh: ["Places awaiting you", "Des lieux qui vous attendent", "Orte, die auf Sie warten"],
  lp: ["These places are in the Vatra Dornei mountain area, Suceava County: the town of Vatra Dornei and the neighbouring communes.", "Ces lieux se trouvent dans la zone de montagne de Vatra Dornei, département de Suceava : la ville de Vatra Dornei et les communes voisines.", "Diese Orte liegen in der Berggegend um Vatra Dornei, Kreis Suceava: in der Stadt Vatra Dornei und den Nachbargemeinden."],
  k1h: ["Land within the village boundary (intravilan)", "Terrain en zone urbanisée (intravilan)", "Bauland innerhalb der Ortschaft (Intravilan)"],
  k1p: ["With utilities nearby. For construction and tourism investments, projects with non-reimbursable funding, etc.", "Avec réseaux à proximité. Pour la construction et les investissements touristiques, projets avec financements non remboursables, etc.", "Mit Versorgungsanschlüssen in der Nähe. Für Bauvorhaben und Tourismusinvestitionen, Projekte mit nicht rückzahlbaren Fördermitteln usw."],
  k1v: ["4 – 20 €/sq m<small>compensation</small>", "4 – 20 €/m²<small>compensation</small>", "4 – 20 €/m²<small>Ausgleich</small>"],
  k2h: ["Extravilan, within the locality", "Extravilan, dans la localité", "Extravilan, innerhalb der Ortschaft"],
  k2p: ["With utilities nearby. You can build your own homestead, farms, or other agricultural or industrial investments, with non-reimbursable funding.", "Avec réseaux à proximité. On peut y construire sa propre ferme, des exploitations, d’autres investissements agricoles ou industriels, avec financements non remboursables.", "Mit Versorgungsanschlüssen in der Nähe. Möglich sind ein eigener Hof, Farmen und andere landwirtschaftliche oder industrielle Investitionen, mit nicht rückzahlbaren Fördermitteln."],
  k2v: ["3 – 7 €/sq m<small>compensation</small>", "3 – 7 €/m²<small>compensation</small>", "3 – 7 €/m²<small>Ausgleich</small>"],
  k3h: ["Extravilan, outside the locality", "Extravilan, hors de la localité", "Extravilan, außerhalb der Ortschaft"],
  k3p: ["Pastures, hay meadows or forest-vegetation land, with no utilities nearby, a possible water source and 4x4 access. You can build cabins, mountain shelters, agricultural outbuildings, etc., with your own funds, or access projects for reforestation, forest plantations, truffle growing, adventure parks, etc.", "Pâturages, prairies de fauche ou terrains à végétation forestière, sans réseaux à proximité, source d’eau possible, accès 4x4. On peut y construire des chalets, abris de montagne, annexes agricoles, etc., sur fonds propres, ou accéder à des projets de reboisement, plantations forestières, culture de la truffe, parcs d’aventure, etc.", "Weiden, Heuwiesen oder Flächen mit Waldbewuchs, ohne Versorgungsanschlüsse in der Nähe, mögliche Wasserquelle, Zufahrt mit 4x4. Möglich sind Hütten, Berghütten, landwirtschaftliche Nebengebäude usw. mit Eigenmitteln, oder Projekte zur Aufforstung, Forstplantagen, Trüffelanbau, Abenteuerparks usw."],
  k3v: ["0.5 – 2 €/sq m<small>compensation</small>", "0,5 – 2 €/m²<small>compensation</small>", "0,5 – 2 €/m²<small>Ausgleich</small>"],
  cp: ["You can compensate for the transfer of these fairy-tale places to you as shown above. Compensation varies with location, area, access road and utilities.", "Vous pouvez compenser le transfert de ces lieux de conte de fées à votre profit comme indiqué ci-dessus. Les compensations varient selon l’emplacement, la surface, la route d’accès et les réseaux.", "Sie können die Übertragung dieser märchenhaften Orte an Sie wie oben angegeben ausgleichen. Der Ausgleich richtet sich nach Lage, Fläche, Zufahrtsweg und Versorgungsanschlüssen."],
  s1h: ["Mountain land in Vatra Dornei and the surrounding communes", "Terrains de montagne à Vatra Dornei et dans les communes environnantes", "Berggrundstücke in Vatra Dornei und den umliegenden Gemeinden"],
  s1p: ["Land in a beautiful mountain area, suitable for cabins, tourism investments or investments that hold their value.", "Terrains dans une belle région de montagne, adaptés aux chalets, aux investissements touristiques ou à des investissements qui conservent leur valeur.", "Grundstücke in einer schönen Berggegend, geeignet für Hütten, Tourismusinvestitionen oder wertbeständige Investitionen."],
  s1a: ["Good for a tourist complex, a recreation camp or an investment.", "Idéaux pour un complexe touristique, un camp de loisirs ou un investissement.", "Gut geeignet für einen Ferienkomplex, ein Erholungscamp oder als Investition."],
  s1b: ["Monasteries nearby, places with a panorama and beautiful views.", "Monastères à proximité, lieux avec panorama et belle vue.", "Klöster in der Nähe, Orte mit Panorama und schöner Aussicht."],
  s1c: ["Ski slopes in winter and many mountain hiking trails in summer.", "Pistes de ski en hiver et de nombreux sentiers de randonnée en été.", "Skipisten im Winter und viele Bergwanderwege im Sommer."],
  s2h: ["Prices and conditions", "Prix et conditions", "Preise und Bedingungen"],
  s2a: ["Attractive, easily negotiable price for buying larger areas in full.", "Prix avantageux et facilement négociable pour l’achat de grandes surfaces en totalité.", "Günstiger, leicht verhandelbarer Preis beim Kauf größerer Flächen im Ganzen."],
  s2b: ["For subdivision the price rises, depending on the plot size and the reduction of the total area needed for access roads.", "En cas de lotissement, le prix augmente selon la taille de la parcelle et la réduction de la surface totale due à la création des voies d’accès.", "Bei Parzellierung steigt der Preis, abhängig von der Parzellengröße und der Verkleinerung der Gesamtfläche durch die Zufahrtswege."],
  s2c: ["Public or private road up to the land.", "Route publique ou privée jusqu’aux terrains.", "Öffentlicher oder privater Weg bis zu den Grundstücken."],
  s2d: ["Prices from €1/sq m outside the village for large areas, and €3/sq m inside the village for areas that cannot be subdivided.", "Prix à partir de 1 €/m² en extravilan pour de grandes surfaces, et 3 €/m² en intravilan pour les surfaces non lotissables.", "Preise ab 1 €/m² im Außenbereich bei großen Flächen und 3 €/m² im Innenbereich bei nicht parzellierbaren Flächen."],
  s2e: ["Minimum plot inside the village: 1,200 sq m.", "Parcelle minimale en intravilan : 1 200 m².", "Mindestparzelle im Innenbereich: 1.200 m²."],
  s2f: ["Mortgage loans accepted.", "Crédit hypothécaire accepté.", "Hypothekarkredit wird akzeptiert."],
  s3h: ["Land for airsoft, paintball and outdoor activities", "Terrains pour l’airsoft, le paintball et les activités de plein air", "Gelände für Airsoft, Paintball und Outdoor-Aktivitäten"],
  s3p: ["We sell or rent forest-covered land or land with rugged or varied terrain, in isolated places in the Vatra Dornei area, for airsoft, paintball, camps and games for adults, and also for responsible young people, for survival and self-improvement activities, or simply for socialising.", "Nous vendons ou louons des terrains boisés ou au relief accidenté ou varié, dans des endroits isolés de la région de Vatra Dornei, pour l’airsoft, le paintball, les camps et les jeux pour adultes, mais aussi pour des jeunes responsables, pour des activités de survie et de dépassement de soi, ou simplement de convivialité.", "Wir verkaufen oder vermieten Waldgrundstücke oder Gelände mit zerklüftetem oder abwechslungsreichem Relief an abgelegenen Orten im Raum Vatra Dornei, für Airsoft, Paintball, Camps und Spiele für Erwachsene, aber auch für verantwortungsbewusste Jugendliche, für Survival- und Selbstüberwindungsaktivitäten oder einfach zum geselligen Beisammensein."],
  s3a: ["Areas larger than 1 hectare of those described above, according to preferences and level of training.", "Surfaces de plus d’un hectare parmi celles décrites ci-dessus, selon les préférences et le niveau d’entraînement.", "Flächen von über 1 Hektar aus den oben beschriebenen, je nach Vorlieben und Trainingsniveau."],
  s3b: ["We provide local support and logistics.", "Nous assurons un soutien et une logistique sur place.", "Wir bieten Unterstützung und Logistik vor Ort."],
  s3c: ["The land is suitable for adventure parks, mountain recreation camps and themed activities!", "Les terrains conviennent aux parcs d’aventure, aux camps de loisirs en montagne et aux activités thématiques !", "Die Grundstücke eignen sich für Abenteuerparks, Erholungscamps in den Bergen und thematische Aktivitäten!"],
  vh: ["Here, your life and family are in harmony", "Ici, votre vie et votre famille sont en harmonie", "Hier sind Ihr Leben und Ihre Familie im Einklang"],
  vp: ["At Armonia Land Life is the place where harmony, joy and health live together.", "Chez Armonia Land Life, c’est l’endroit où l’harmonie, la joie et la santé vivent ensemble.", "Bei Armonia Land Life ist der Ort, an dem Harmonie, Freude und Gesundheit zusammenleben."],
  v1: ["We look for the most harmonious land for your dream.", "Nous cherchons les terrains les plus harmonieux pour votre rêve.", "Wir suchen die harmonischsten Grundstücke für Ihren Traum."],
  v2: ["We make sure everything is harmonious, just as it should be.", "Nous veillons à ce que tout soit harmonieux, comme il se doit.", "Wir sorgen dafür, dass alles harmonisch ist, wie es sein soll."],
  v3: ["We bring the seller’s asking price into harmony with the buyer’s offer.", "Nous mettons en harmonie le prix demandé par le vendeur et l’offre de l’acheteur.", "Wir bringen den Preiswunsch des Verkäufers mit dem Angebot des Käufers in Einklang."],
  v4: ["We bring harmony to transactions!", "Nous apportons l’harmonie dans les transactions !", "Wir bringen Harmonie in Transaktionen!"],
  mo: ["Harmony, faith, health, life!", "Harmonie, foi, santé, vie !", "Harmonie, Glaube, Gesundheit, Leben!"],
  qh: ["Land questionnaire", "Questionnaire terrains", "Fragebogen Grundstücke"],
  qp1: ["From past experience, so as not to waste your time or ours, please answer a questionnaire. Once you answer, we will reply with specifics if we have something that suits you, the sale conditions and the necessary details, including photos and location. For those who are decided, we will then arrange a viewing.", "D’après notre expérience, afin de ne pas gaspiller votre temps ni le nôtre, nous vous prions de répondre à un questionnaire. Dès que vous aurez répondu, nous vous répondrons précisément si nous avons quelque chose qui vous convient, avec les conditions de vente et les détails nécessaires, photos et localisation comprises. Pour les personnes décidées, nous organiserons ensuite une visite.", "Aus Erfahrung bitten wir Sie, um weder Ihre noch unsere Zeit zu verschwenden, einen Fragebogen zu beantworten. Nach Ihrer Antwort melden wir uns konkret, falls wir etwas Passendes haben, mit Verkaufsbedingungen und den nötigen Details, einschließlich Fotos und Lage. Für Entschlossene vereinbaren wir anschließend eine Besichtigung."],
  qp2: ["You may choose several options, but at least one for each question, otherwise we cannot receive your answer. The questionnaire does not cover every possible situation, but once completed we have a basis for discussion.", "Vous pouvez choisir plusieurs variantes, mais au moins une par question, faute de quoi nous ne pouvons pas recevoir votre réponse. Le questionnaire ne couvre pas toutes les situations possibles, mais une fois rempli, il nous donne un cadre de discussion.", "Sie können mehrere Varianten wählen, aber mindestens eine pro Frage, sonst können wir Ihre Antwort nicht entgegennehmen. Der Fragebogen deckt nicht alle möglichen Situationen ab, bildet aber nach dem Ausfüllen einen Rahmen für das Gespräch."],
  qd: ["Other details or questions", "Autres détails ou questions", "Weitere Details oder Fragen"],
  ch: ["The first step towards peace and beauty", "Le premier pas vers la sérénité et la beauté", "Der erste Schritt zu Ruhe und Schönheit"],
  cp1: ["To take the first step towards fulfilling your wish to enjoy stability, peace and beauty, write to us on WhatsApp at: Romania +40 765 521 983, Switzerland +41 79 807 17 88, United Kingdom +44 7888 868706.", "Pour faire le premier pas vers la réalisation de votre souhait de profiter de stabilité, de sérénité et de beauté, écrivez-nous sur WhatsApp aux numéros suivants : Roumanie +40 765 521 983, Suisse +41 79 807 17 88, Royaume-Uni +44 7888 868706.", "Um den ersten Schritt zur Erfüllung Ihres Wunsches nach Stabilität, Ruhe und Schönheit zu tun, schreiben Sie uns auf WhatsApp unter folgenden Nummern: Rumänien +40 765 521 983, Schweiz +41 79 807 17 88, Vereinigtes Königreich +44 7888 868706."],
  cth: ["Thank you in advance for your understanding and good cooperation!", "Nous vous remercions d’avance de votre compréhension et de votre bonne collaboration !", "Vielen Dank im Voraus für Ihr Verständnis und die gute Zusammenarbeit!"],
  fs1: ["The place where you find yourself, the place where you find peace.", "L’endroit où vous vous retrouvez, l’endroit où vous trouvez la paix.", "Der Ort, an dem Sie zu sich finden, der Ort, an dem Sie zur Ruhe kommen."],
  qerr: ["Choose at least one option for question: ", "Choisissez au moins une variante pour la question : ", "Wählen Sie mindestens eine Variante bei Frage: "]
};
var QT = {
 "en": [
  [
   "What kind of land do you want?",
   [
    "building land (intravilan)",
    "extravilan pasture, agricultural outbuildings can be built",
    "extravilan with forest vegetation, temporary shelters and leisure and hunting facilities can be built"
   ]
  ],
  [
   "What should the land look like?",
   [
    "sloping",
    "flat",
    "both or it doesn’t matter"
   ]
  ],
  [
   "What utilities should the land have?",
   [
    "electricity and a water source on the land or nearby",
    "no electricity, but a water source nearby",
    "no electricity and no water source"
   ]
  ],
  [
   "What kind of road access do you want to the land?",
   [
    "direct access from a road passable by an ordinary car",
    "direct access from a road passable by a 4x4 or tractor",
    "access via a cadastral dirt road, passable only when dry"
   ]
  ],
  [
   "What area of land do you want to buy?",
   [
    "at least 1,200 sq m intravilan or at least 2,500 sq m extravilan",
    "1,200–3,500 sq m intravilan or 2,500–10,000 sq m extravilan",
    "larger areas, intravilan and extravilan"
   ]
  ],
  [
   "What budget do you want to allocate to this project?",
   [
    "€5,000–10,000",
    "€10,000–30,000",
    "€30,000–1,500,000"
   ]
  ],
  [
   "Purpose of the purchase",
   [
    "construction with own funds",
    "construction with European or government funds",
    "other purposes"
   ]
  ],
  [
   "How do you want to buy the land?",
   [
    "directly from the owner, and I will handle all the necessary steps myself",
    "directly from the owner, but the agency will handle all the necessary steps",
    "through the agency, which will handle all the necessary steps"
   ]
  ],
  [
   "Buildings on the land",
   [
    "usable buildings that can be used",
    "old buildings that cannot be used",
    "empty, without buildings"
   ]
  ]
 ],
 "fr": [
  [
   "Quel type de terrain souhaitez-vous ?",
   [
    "terrain constructible (intravilan)",
    "pâturage en extravilan, on peut y construire des annexes agricoles",
    "extravilan à végétation forestière, on peut y construire des abris temporaires et des installations de loisirs et de chasse"
   ]
  ],
  [
   "À quoi doit ressembler le terrain ?",
   [
    "en pente",
    "plat",
    "les deux ou peu importe"
   ]
  ],
  [
   "De quels réseaux le terrain doit-il disposer ?",
   [
    "électricité et source d’eau sur le terrain ou à proximité",
    "sans électricité, mais avec une source d’eau à proximité",
    "sans électricité ni source d’eau"
   ]
  ],
  [
   "Quel type d’accès routier souhaitez-vous ?",
   [
    "accès direct à une route praticable en voiture ordinaire",
    "accès direct à une route praticable en 4x4 ou tracteur",
    "accès par un chemin de terre cadastré, praticable seulement par temps sec"
   ]
  ],
  [
   "Quelle surface souhaitez-vous acheter ?",
   [
    "au moins 1 200 m² en intravilan ou au moins 2 500 m² en extravilan",
    "1 200–3 500 m² en intravilan ou 2 500–10 000 m² en extravilan",
    "des surfaces plus grandes, en intravilan et extravilan"
   ]
  ],
  [
   "Quel budget souhaitez-vous consacrer à ce projet ?",
   [
    "5 000–10 000 €",
    "10 000–30 000 €",
    "30 000–1 500 000 €"
   ]
  ],
  [
   "Objectif de l’achat",
   [
    "construction sur fonds propres",
    "construction avec des fonds européens ou gouvernementaux",
    "autres usages"
   ]
  ],
  [
   "Comment souhaitez-vous acquérir le terrain ?",
   [
    "directement auprès du propriétaire, et je ferai moi-même toutes les démarches nécessaires",
    "directement auprès du propriétaire, mais l’agence fera toutes les démarches nécessaires",
    "par l’agence, qui fera toutes les démarches nécessaires"
   ]
  ],
  [
   "Constructions sur le terrain",
   [
    "constructions utilisables",
    "anciennes constructions inutilisables",
    "libre, sans constructions"
   ]
  ]
 ],
 "de": [
  [
   "Welche Art von Grundstück wünschen Sie?",
   [
    "Bauland (Intravilan)",
    "Weide im Außenbereich, landwirtschaftliche Nebengebäude sind möglich",
    "Außenbereich mit Waldbewuchs, temporäre Unterstände sowie Freizeit- und Jagdeinrichtungen sind möglich"
   ]
  ],
  [
   "Wie soll das Grundstück aussehen?",
   [
    "geneigt",
    "eben",
    "beides oder egal"
   ]
  ],
  [
   "Welche Versorgungsanschlüsse soll das Grundstück haben?",
   [
    "Strom und Wasserquelle auf dem Grundstück oder in der Nähe",
    "kein Strom, aber Wasserquelle in der Nähe",
    "weder Strom noch Wasserquelle"
   ]
  ],
  [
   "Welche Zufahrt zum Grundstück wünschen Sie?",
   [
    "direkte Zufahrt über eine mit normalem Pkw befahrbare Straße",
    "direkte Zufahrt über eine mit Geländewagen oder Traktor befahrbare Straße",
    "Zufahrt über einen katastrierten Erdweg, nur bei Trockenheit befahrbar"
   ]
  ],
  [
   "Welche Grundstücksgröße möchten Sie kaufen?",
   [
    "mindestens 1.200 m² Innenbereich oder mindestens 2.500 m² Außenbereich",
    "1.200–3.500 m² Innenbereich oder 2.500–10.000 m² Außenbereich",
    "größere Flächen im Innen- und Außenbereich"
   ]
  ],
  [
   "Welches Budget möchten Sie für dieses Projekt einsetzen?",
   [
    "5.000–10.000 €",
    "10.000–30.000 €",
    "30.000–1.500.000 €"
   ]
  ],
  [
   "Zweck des Erwerbs",
   [
    "Bau mit Eigenmitteln",
    "Bau mit EU- oder Staatsmitteln",
    "andere Zwecke"
   ]
  ],
  [
   "Wie möchten Sie das Grundstück erwerben?",
   [
    "direkt vom Eigentümer, alle nötigen Schritte erledige ich selbst",
    "direkt vom Eigentümer, aber die Agentur erledigt alle nötigen Schritte",
    "über die Agentur, die alle nötigen Schritte erledigt"
   ]
  ],
  [
   "Gebäude auf dem Grundstück",
   [
    "nutzbare Gebäude",
    "alte, nicht nutzbare Gebäude",
    "frei, ohne Gebäude"
   ]
  ]
 ]
};
