import type { CastMember, EpisodeScript } from "../types";
import { L, lex } from "./helpers";

/* Additional studio cuts of The Last Train, E1, each transcreated for its own city. */

const base = { seriesId: "the-last-train", ep: 1, tier: 1 as const, source: "studio" as const };
const cast = (hero: string, stranger: string, host: string, coat: string): CastMember[] => [
  { id: "hero", name: hero, voice: "f", color: "#e0475b" },
  { id: "stranger", name: stranger, voice: "m", color: "#5bc0eb" },
  { id: "host", name: host, voice: "m", color: "#f5c26b" },
  { id: "coat", name: coat, voice: "m", color: "#9aa5b1" },
];

/* ---------------- German · München ---------------- */

export const lastTrainEp1De1: EpisodeScript = {
  ...base,
  lang: "de",
  title: "Der letzte Zug",
  city: "München",
  cast: cast("Lena", "Jonas", "Mehmet", "Der Mann im grauen Mantel"),
  culture: [
    { title: "Sie oder du?", body: "Lena shouts 'Warten Sie!' (formal) at the train staff, but Jonas goes straight to du. Among people under about 35, du with strangers is normal, especially at night and in casual places." },
    { title: "The late-night Imbiss", body: "After midnight in German cities, the Imbiss (snack bar) is king, and the Döner kebab, popularised by Turkish-German cooks in Berlin, is the classic late-night meal." },
    { title: "Was darf's sein?", body: "'What may it be?' is the standard counter-staff question in Germany, from bakeries to snack bars. Answer with the accusative: einen Kaffee, einen Döner." },
  ],
  lexicon: lex(`
nein|nein|no|1
warten|warten|wait (Warten Sie! = wait! formal)|1
sie|Sie|you (formal) / she / they|1
zu|zu|too / to|1
spät|spät|late|1
das|das|that / the (n.)|1
war|sein|was|1
der|der|the (m.)|1
letzte|letzt-|last|1
zug|Zug|train|1
wirklich|wirklich|really|1
ja|ja|yes|1
nächste|nächst-|next|1
fährt|fahren|leaves / goes (by vehicle)|1
um|um|at (time)|1
fünf|fünf|five|1
uhr|Uhr|o'clock|1
morgens|morgens|in the morning|2
gibt's|es gibt|there is (das gibt's doch nicht = I don't believe it)|2
doch|doch|really / after all (emphasis)|2
nicht|nicht|not|1
ich|ich|I|1
heiße|heißen|am called (ich heiße = my name is)|1
jonas|Jonas|Jonas (name)|1
und|und|and|1
du|du|you (informal)|1
lena|Lena|Lena (name)|1
mir|mir|to me (mir ist kalt = I'm cold)|1
ist|sein|is|1
kalt|kalt|cold|1
habe|haben|have (ich habe Hunger = I'm hungry)|1
hunger|Hunger|hunger|1
da|da|there|1
vorne|vorne|ahead / up front|2
ein|ein|a (m./n.)|1
imbiss|Imbiss|snack bar|3
er|er|he / it (m.)|1
hat|haben|has (hat offen = is open)|1
die|die|the (f. / pl.)|1
ganze|ganz|whole|1
nacht|Nacht|night|1
offen|offen|open|2
okay|okay|OK|1
aber|aber|but|1
nur|nur|only / just|1
einen|ein|a (m. accusative)|1
kaffee|Kaffee|coffee|1
was|was|what|1
in|in|in|1
dem|der|the (dative)|1
umschlag|Umschlag|envelope|3
nichts|nichts|nothing|1
papiere|Papier|papers|2
für|für|for|1
arbeit|Arbeit|work|1
guten|gut|good (Guten Abend = good evening)|1
abend|Abend|evening|1
darf's|dürfen|may it (Was darf's sein? = what'll it be?)|2
sein|sein|to be|1
mit|mit|with|1
milch|Milch|milk|1
bitte|bitte|please|1
mich|mich|me|1
auch|auch|also / too|1
döner|Döner|döner kebab|3
kommt|kommen|comes (kommt sofort = coming right up)|1
sofort|sofort|immediately / right away|2
dein|dein|your (informal)|1
steht|stehen|stands / is written|2
mein|mein|my|1
name|Name|name|1
drauf|darauf|on it|2
unmöglich|unmöglich|impossible|2
schau|schauen|look! (informal)|1
hier|hier|here|1
becker|Becker|Becker (surname)|1
mann|Mann|man|1
im|in + dem|in the|1
grauen|grau|grey|2
mantel|Mantel|coat|3
beobachtet|beobachten|is watching|3
euch|euch|you (plural)|2
seit|seit|for / since|2
einer|ein|one / a (dative f.)|1
stunde|Stunde|hour|1
wir|wir|we|1
müssen|müssen|must / have to|1
gehen|gehen|to go|1
eine|ein|a (f.)|1
nachricht|Nachricht|message|2
öffne|öffnen|open! (informal)|2
den|der|the (m. accusative)|1
wer|wer|who|1
bist|sein|are (du bist = you are)|1
`),
  scenes: [
    {
      setting: "platform-night",
      title: "München Hbf, Gleis 4 · 00:41",
      lines: [
        L("hero", "Nein! Warten Sie!", "No! Wait!", "Warten Sie! is the formal (Sie) command. She's shouting at the train staff."),
        L("stranger", "Zu spät. Das war der letzte Zug.", "Too late. That was the last train."),
        L("hero", "Der letzte? Wirklich?", "The last one? Really?"),
        L("stranger", "Ja. Der nächste Zug fährt um fünf Uhr.", "Yes. The next train leaves at five.", "Fahren = to go by vehicle. Trains, cars and people in them all 'fahren'."),
        L("hero", "Um fünf Uhr morgens? Das gibt's doch nicht.", "At five in the morning? I don't believe it.", "Das gibt's doch nicht! (lit. 'that doesn't exist') = no way, I can't believe it."),
        L("stranger", "Ich heiße Jonas. Und du?", "My name is Jonas. And you?", "He switches to du right away: normal between young people."),
        L("hero", "Lena. Mir ist kalt, und ich habe Hunger.", "Lena. I'm cold, and I'm hungry.", "German says 'to me it is cold' (mir ist kalt) but 'I have hunger' (ich habe Hunger)."),
      ],
    },
    {
      setting: "street-rain",
      title: "Bayerstraße",
      lines: [
        L("stranger", "Da vorne ist ein Imbiss. Er hat die ganze Nacht offen.", "There's a snack bar up ahead. It's open all night.", "Shops 'have open' in German: hat offen."),
        L("hero", "Okay. Aber nur einen Kaffee.", "OK. But just one coffee.", "Einen: the accusative form of ein for masculine nouns like Kaffee."),
        L("stranger", "Was ist in dem Umschlag?", "What's in the envelope?"),
        L("hero", "Nichts. Papiere für die Arbeit.", "Nothing. Papers for work."),
      ],
    },
    {
      setting: "cafe-night",
      title: "Mehmets Imbiss",
      lines: [
        L("host", "Guten Abend! Was darf's sein?", "Good evening! What'll it be?", "Was darf's sein? is what every German counter worker asks."),
        L("hero", "Einen Kaffee mit Milch, bitte.", "A coffee with milk, please.", "Ordering formula: einen/eine/ein + item + bitte.", true),
        L("stranger", "Für mich auch. Und einen Döner.", "Same for me. And a döner."),
        L("host", "Kommt sofort.", "Coming right up."),
        L("stranger", "Dein Umschlag … da steht mein Name drauf.", "Your envelope… my name is on it.", "'Da steht … drauf' (lit. 'there stands … on it') = it says… on it."),
        L("hero", "Was? Das ist unmöglich.", "What? That's impossible."),
        L("stranger", "Schau. Hier steht: Jonas Becker.", "Look. It says here: Jonas Becker."),
      ],
    },
    {
      setting: "cafe-night",
      title: "Das Fenster",
      lines: [
        L("host", "Der Mann im grauen Mantel beobachtet euch seit einer Stunde.", "The man in the grey coat has been watching you for an hour.", "Seit + present tense = has been doing something for a while."),
        L("hero", "Jonas, wir müssen gehen. Sofort.", "Jonas, we have to go. Right now.", "Müssen + infinitive at the end: wir müssen gehen."),
        L("hero", "Eine Nachricht … „Öffne den Umschlag nicht.“", "A message… 'Don't open the envelope.'", "In commands, nicht goes at the end: Öffne den Umschlag nicht!"),
        L("stranger", "Lena … wer bist du?", "Lena… who are you?"),
      ],
    },
  ],
};

/* ---------------- Italian · Roma ---------------- */

export const lastTrainEp1It1: EpisodeScript = {
  ...base,
  lang: "it",
  title: "L'ultimo treno",
  city: "Roma",
  cast: cast("Giulia", "Marco", "Franco", "L'uomo con il cappotto grigio"),
  culture: [
    { title: "Un caffè means espresso", body: "In Italy 'un caffè' is always an espresso, drunk standing at the bar in about a minute. Milky coffees like cappuccino are considered morning drinks." },
    { title: "Rome's midnight cornetti", body: "Romans know the 'cornetto notturno': small bakeries that sell warm croissants through a side door in the middle of the night to people heading home." },
    { title: "Lei vs. tu", body: "Giulia's 'Aspetti!' uses Lei, the formal 'you', for the train staff. With Marco, a young stranger in a shared crisis, tu comes naturally." },
  ],
  lexicon: lex(`
no|no|no|1
aspetti|aspettare|wait! (formal)|1
è|essere|is|1
finita|finire|over / finished|1
era|essere|was|1
l'ultimo|ultimo|the last (one)|1
treno|treno|train|1
davvero|davvero|really|1
sì|sì|yes|1
il|il|the (m.)|1
prossimo|prossimo|next|1
parte|partire|leaves|1
alle|a + le|at (time)|1
cinque|cinque|five|1
di|di|of / in|1
mattina|mattina|morning|1
non|non|not|1
possibile|possibile|possible|2
mi|mi|myself / me|1
chiamo|chiamarsi|I'm called (mi chiamo = my name is)|1
marco|Marco|Marco (name)|1
e|e|and|1
tu|tu|you (informal)|1
giulia|Giulia|Giulia (name)|1
ho|avere|I have|1
freddo|freddo|cold (ho freddo = I'm cold)|1
fame|fame|hunger (ho fame = I'm hungry)|1
c'è|esserci|there is|1
un|un|a (m.)|1
bar|bar|café-bar|1
qui|qui|here|1
vicino|vicino|near|1
aperto|aperto|open|2
tutta|tutto|all / the whole|1
la|la|the (f.)|1
notte|notte|night|1
va|andare|goes (va bene = OK)|1
bene|bene|well|1
ma|ma|but|1
solo|solo|only / just|1
caffè|caffè|coffee (espresso)|1
cosa|cosa|what|1
in|in|in|1
quella|quello|that (f.)|1
busta|busta|envelope|3
niente|niente|nothing|1
carte|carta|papers|2
lavoro|lavoro|work|1
buonasera|buonasera|good evening|1
ragazzi|ragazzo|guys / kids|1
vi|vi|(to) you all|2
porto|portare|I bring (cosa vi porto? = what can I get you?)|1
per|per|for|1
favore|favore|favour (per favore = please)|1
anche|anche|also / too|1
me|me|me|1
due|due|two|1
cornetti|cornetto|croissants|3
subito|subito|right away|1
tua|tuo|your (informal)|1
mio|mio|my|1
nome|nome|name|1
sopra|sopra|on it / on top|2
guarda|guardare|look! / is watching|1
scritto|scrivere|written (c'è scritto = it says)|2
ferri|Ferri|Ferri (surname)|1
quell'uomo|quello + uomo|that man|1
con|con|with|1
cappotto|cappotto|coat|3
grigio|grigio|grey|2
da|da|for / since|1
un'ora|un + ora|an hour|1
dobbiamo|dovere|we must|1
andare|andare|to go|1
messaggio|messaggio|message|2
aprire|aprire|to open (non aprire! = don't open!)|1
chi|chi|who|1
sei|essere|you are|1
`),
  scenes: [
    {
      setting: "platform-night",
      title: "Roma Termini, binario 4 · 00:41",
      lines: [
        L("hero", "No! Aspetti!", "No! Wait!", "Aspetti is the formal (Lei) command, aimed at the station staff."),
        L("stranger", "È finita. Era l'ultimo treno.", "It's over. That was the last train."),
        L("hero", "L'ultimo? Davvero?", "The last one? Really?"),
        L("stranger", "Sì. Il prossimo treno parte alle cinque.", "Yes. The next train leaves at five."),
        L("hero", "Alle cinque di mattina? Non è possibile.", "At five in the morning? That's not possible."),
        L("stranger", "Mi chiamo Marco. E tu?", "My name is Marco. And you?", "Mi chiamo = 'I call myself'."),
        L("hero", "Giulia. Ho freddo e ho fame.", "Giulia. I'm cold and I'm hungry.", "Italian HAS cold and hunger: avere freddo, avere fame."),
      ],
    },
    {
      setting: "street-rain",
      title: "Via Marsala",
      lines: [
        L("stranger", "C'è un bar qui vicino. È aperto tutta la notte.", "There's a bar near here. It's open all night.", "C'è = there is. In Italy, a 'bar' is a café where you have coffee standing up."),
        L("hero", "Va bene. Ma solo un caffè.", "OK. But just one coffee.", "Va bene (lit. 'it goes well') is the everyday 'OK'."),
        L("stranger", "Cosa c'è in quella busta?", "What's in that envelope?"),
        L("hero", "Niente. Carte di lavoro.", "Nothing. Work papers."),
      ],
    },
    {
      setting: "cafe-night",
      title: "Bar da Franco",
      lines: [
        L("host", "Buonasera, ragazzi. Cosa vi porto?", "Good evening, guys. What can I get you?", "Vi = 'to you all'. Ragazzi is a friendly way to address young people."),
        L("hero", "Un caffè, per favore.", "A coffee, please.", "Un caffè is always an espresso in Italy.", true),
        L("stranger", "Anche per me. E due cornetti.", "Same for me. And two croissants."),
        L("host", "Subito.", "Right away."),
        L("stranger", "La tua busta… c'è il mio nome sopra.", "Your envelope… my name is on it.", "Possessives take the article in Italian: la tua busta, il mio nome."),
        L("hero", "Cosa? Non è possibile.", "What? That's not possible."),
        L("stranger", "Guarda. C'è scritto: Marco Ferri.", "Look. It says: Marco Ferri.", "C'è scritto = 'there is written', i.e. it says."),
      ],
    },
    {
      setting: "cafe-night",
      title: "La finestra",
      lines: [
        L("host", "Quell'uomo con il cappotto grigio vi guarda da un'ora.", "That man in the grey coat has been watching you for an hour.", "Da + time with the present tense = has been doing something for that long."),
        L("hero", "Marco, dobbiamo andare. Subito.", "Marco, we have to go. Right now."),
        L("hero", "Un messaggio… «Non aprire la busta.»", "A message… 'Don't open the envelope.'", "Negative tu commands use non + infinitive: non aprire!"),
        L("stranger", "Giulia… chi sei?", "Giulia… who are you?"),
      ],
    },
  ],
};

/* ---------------- Portuguese (Brazil) · São Paulo ---------------- */

export const lastTrainEp1PtBr1: EpisodeScript = {
  ...base,
  lang: "pt-BR",
  title: "O último trem",
  city: "São Paulo",
  cast: cast("Ana", "Rafael", "Seu Antônio", "O homem de casaco cinza"),
  culture: [
    { title: "The 24-hour padaria", body: "In São Paulo the padaria (bakery-café) is an institution, and many never close. At 1 a.m. you can still get a café com leite and a pão de queijo (cheese bread)." },
    { title: "Seu and Dona", body: "Brazilians often call older men 'Seu' + first name and older women 'Dona' + first name: respectful, but warm." },
    { title: "Você and a gente", body: "Brazilian Portuguese uses você for 'you' and very often a gente (lit. 'the people') instead of nós for 'we'." },
  ],
  lexicon: lex(`
não|não|no / not|1
espera|esperar|wait!|1
já|já|already|1
era|ser|was (já era = it's gone)|1
foi|ser|was|1
o|o|the (m.)|1
último|último|last|1
trem|trem|train|1
sério|sério|serious (sério? = really?)|1
é|ser|is (é = yeah)|1
próximo|próximo|next|1
sai|sair|leaves|1
às|a + as|at (time)|1
cinco|cinco|five|1
da|de + a|of the / in the|1
manhã|manhã|morning|1
acredito|acreditar|I believe|1
eu|eu|I|1
sou|ser|I am|1
rafael|Rafael|Rafael (name)|1
e|e|and|1
você|você|you|1
ana|Ana|Ana (name)|1
estou|estar|I am (state)|1
com|com|with|1
frio|frio|cold (estou com frio = I'm cold)|1
fome|fome|hunger (estou com fome = I'm hungry)|1
tem|ter|there is / it has|1
uma|uma|a (f.)|1
padaria|padaria|bakery-café|2
aqui|aqui|here|1
perto|perto|near|1
fica|ficar|stays|1
aberta|aberto|open|2
a|a|the (f.)|1
noite|noite|night|1
toda|todo|all / the whole|1
tá|estar|is (casual: tá bom = OK)|1
bom|bom|good|1
mas|mas|but|1
só|só|only / just|1
um|um|a (m.)|1
café|café|coffee|1
que|que|what / that|1
nesse|em + esse|in that|1
envelope|envelope|envelope|2
nada|nada|nothing|1
papéis|papel|papers|2
do|de + o|of the|1
trabalho|trabalho|work|1
boa|bom|good (boa noite = good evening)|1
vai|ir|goes / will|1
ser|ser|to be|1
leite|leite|milk|1
por|por|for|1
favor|favor|favour (por favor = please)|1
pra|para|for (casual)|1
mim|mim|me|1
também|também|too / also|1
dois|dois|two|1
pães|pão|breads|2
de|de|of|1
queijo|queijo|cheese|1
seu|seu|your|1
meu|meu|my|1
nome|nome|name|1
nele|em + ele|on it|2
quê|que|what (o quê? = what?)|1
pode|poder|can|1
olha|olhar|look!|1
está|estar|is|1
escrito|escrever|written|2
moreira|Moreira|Moreira (surname)|1
aquele|aquele|that (over there)|1
homem|homem|man|1
casaco|casaco|coat|3
cinza|cinza|grey|2
olhando|olhar|looking at|1
vocês|vocês|you (plural)|1
faz|fazer|makes (faz uma hora = for an hour)|1
hora|hora|hour|1
gente|gente|people (a gente = we)|1
precisa|precisar|needs|1
ir|ir|to go|1
agora|agora|now|1
mensagem|mensagem|message|2
abra|abrir|open (não abra = don't open)|2
quem|quem|who|1
`),
  scenes: [
    {
      setting: "platform-night",
      title: "Estação da Luz · 00:41",
      lines: [
        L("hero", "Não! Espera!", "No! Wait!"),
        L("stranger", "Já era. Foi o último trem.", "It's gone. That was the last train.", "Já era (lit. 'it already was') is everyday Brazilian for 'too late, it's gone'."),
        L("hero", "O último? Sério?", "The last one? Seriously?", "Sério? is how Brazilians say 'Really?'"),
        L("stranger", "É. O próximo trem sai às cinco.", "Yeah. The next train leaves at five.", "Brazilians often answer 'yes' with É (lit. 'it is')."),
        L("hero", "Às cinco da manhã? Não acredito.", "At five in the morning? I don't believe it."),
        L("stranger", "Eu sou o Rafael. E você?", "I'm Rafael. And you?", "Brazilians often put an article before names: o Rafael, a Ana."),
        L("hero", "Ana. Estou com frio e com fome.", "Ana. I'm cold and hungry.", "Estar com frio / com fome = to be 'with cold / with hunger'."),
      ],
    },
    {
      setting: "street-rain",
      title: "Rua Mauá",
      lines: [
        L("stranger", "Tem uma padaria aqui perto. Fica aberta a noite toda.", "There's a bakery near here. It stays open all night.", "In Brazil, tem (lit. 'has') is the everyday way to say 'there is'."),
        L("hero", "Tá bom. Mas só um café.", "OK. But just one coffee.", "Tá is the spoken form of está. Tá bom = OK."),
        L("stranger", "O que tem nesse envelope?", "What's in that envelope?"),
        L("hero", "Nada. Papéis do trabalho.", "Nothing. Work papers."),
      ],
    },
    {
      setting: "cafe-night",
      title: "Padaria Estrela",
      lines: [
        L("host", "Boa noite! O que vai ser?", "Good evening! What'll it be?"),
        L("hero", "Um café com leite, por favor.", "A coffee with milk, please.", "Um café com leite is the classic padaria order.", true),
        L("stranger", "Pra mim também. E dois pães de queijo.", "Same for me. And two cheese breads.", "Pra is the spoken form of para (for)."),
        L("host", "É pra já!", "Coming right up!", "É pra já! (lit. 'it's for now') = right away!"),
        L("stranger", "Seu envelope… tem o meu nome nele.", "Your envelope… it has my name on it."),
        L("hero", "O quê? Não pode ser.", "What? It can't be."),
        L("stranger", "Olha. Está escrito: Rafael Moreira.", "Look. It says: Rafael Moreira."),
      ],
    },
    {
      setting: "cafe-night",
      title: "A janela",
      lines: [
        L("host", "Aquele homem de casaco cinza está olhando vocês faz uma hora.", "That man in the grey coat has been watching you for an hour.", "Faz + time = for (that long), lit. 'it makes an hour'."),
        L("hero", "Rafael, a gente precisa ir. Agora.", "Rafael, we need to go. Now.", "A gente = we (very common in Brazil instead of nós)."),
        L("hero", "Uma mensagem… «Não abra o envelope.»", "A message… 'Don't open the envelope.'", "Não abra: negative command using the subjunctive."),
        L("stranger", "Ana… quem é você?", "Ana… who are you?"),
      ],
    },
  ],
};

/* ---------------- Spanish (Mexico) · Ciudad de México ---------------- */

export const lastTrainEp1EsMx1: EpisodeScript = {
  ...base,
  lang: "es-MX",
  title: "El último metro",
  city: "Ciudad de México",
  cast: cast("Valeria", "Mateo", "Don Chuy", "El señor del abrigo gris"),
  culture: [
    { title: "Ustedes, never vosotros", body: "Mexico (and all of Latin America) uses ustedes for 'you all', whether formal or casual. The taquero asks '¿Qué van a querer?' where a Madrid bartender would say '¿Qué os pongo?'" },
    { title: "Ahorita", body: "Ahorita literally means 'right now', but in Mexico it can mean in a second, in an hour, or never. Context (and tone) is everything." },
    { title: "Late-night tacos", body: "When the metro closes, the taquerías stay open. Tacos al pastor, carved from a spit with pineapple, are the classic late-night order, and café de olla is coffee brewed with cinnamon and piloncillo sugar." },
  ],
  lexicon: lex(`
no|no|no / not|1
espérate|esperarse|wait! (informal)|1
ya|ya|already|1
se|se|(reflexive)|1
fue|irse|it left|1
era|ser|it was|1
el|el|the (m.)|1
último|último|last|1
metro|metro|subway|1
en|en|in / on|1
serio|serio|serious (¿en serio? = really?)|1
sí|sí|yes|1
próximo|próximo|next|1
pasa|pasar|comes by|1
a|a|at / to|1
las|las|the (f. pl.)|1
cinco|cinco|five|1
de|de|of|1
la|la|the (f.)|1
mañana|mañana|morning|1
manches|manchar|no manches = no way! (Mexican slang)|3
me|me|me / myself|1
llamo|llamarse|I'm called (me llamo = my name is)|1
mateo|Mateo|Mateo (name)|1
y|y|and|1
tú|tú|you (informal)|1
valeria|Valeria|Valeria (name)|1
tengo|tener|I have|1
frío|frío|cold (tengo frío = I'm cold)|1
hambre|hambre|hunger (tengo hambre = I'm hungry)|1
hay|haber|there is|1
una|una|a (f.)|1
taquería|taquería|taco shop|2
aquí|aquí|here|1
cerca|cerca|near|1
abre|abrir|opens / is open|1
toda|todo|all / the whole|1
noche|noche|night|1
noches|noche|nights (buenas noches = good evening)|1
órale|órale|OK / let's go (Mexico)|3
pero|pero|but|1
nomás|nomás|just / only (Mexico)|3
un|un|a (m.)|1
café|café|coffee|1
qué|qué|what|1
traes|traer|you bring / carry|2
ese|ese|that (m.)|1
sobre|sobre|envelope|2
nada|nada|nothing|1
papeles|papel|papers|2
del|de + el|of the|1
trabajo|trabajo|work|1
buenas|bueno|good (buenas noches = good evening)|1
jóvenes|joven|young people|2
van|ir|you (all) are going|1
querer|querer|to want (¿qué van a querer? = what will you have?)|1
olla|olla|pot (café de olla = pot-brewed spiced coffee)|3
por|por|for|1
favor|favor|favour (por favor = please)|1
otro|otro|another|1
para|para|for|1
mí|mí|me|1
tacos|taco|tacos|1
al|a + el|in the style of|1
pastor|pastor|shepherd (al pastor = spit-roasted pork)|3
ahorita|ahorita|right away (or… eventually)|2
los|los|them / you all|1
traigo|traer|I bring|2
tu|tu|your (informal)|1
tiene|tener|it has|1
mi|mi|my|1
nombre|nombre|name|1
puede|poder|can|1
ser|ser|to be|1
mira|mirar|look!|1
dice|decir|it says|1
ramírez|Ramírez|Ramírez (surname)|1
señor|señor|man / gentleman|1
abrigo|abrigo|coat|3
gris|gris|grey|2
está|estar|is|1
viendo|ver|watching|1
desde|desde|since|2
hace|hacer|ago (desde hace = for)|2
hora|hora|hour|1
nos|nos|ourselves / us|1
tenemos|tener|we have (tenemos que = we have to)|1
que|que|that|1
ir|ir|to go|1
mensaje|mensaje|message|2
abras|abrir|(that) you open — subjunctive|3
quién|quién|who|1
eres|ser|you are|1
`),
  scenes: [
    {
      setting: "platform-night",
      title: "Metro Hidalgo · 00:41",
      lines: [
        L("hero", "¡No! ¡Espérate!", "No! Wait!", "Espérate (wait for me) is how people say 'wait!' in Mexico."),
        L("stranger", "Ya se fue. Era el último metro.", "It's gone. That was the last train."),
        L("hero", "¿El último? ¿En serio?", "The last one? Seriously?", "¿En serio? = really? / seriously?"),
        L("stranger", "Sí. El próximo pasa a las cinco.", "Yes. The next one comes at five."),
        L("hero", "¿A las cinco de la mañana? No manches.", "At five in the morning? No way.", "¡No manches! is a very Mexican, mild 'no way!'"),
        L("stranger", "Me llamo Mateo. ¿Y tú?", "My name is Mateo. And you?"),
        L("hero", "Valeria. Tengo frío y tengo hambre.", "Valeria. I'm cold and I'm hungry.", "Spanish HAS cold and hunger: tener frío, tener hambre."),
      ],
    },
    {
      setting: "street-rain",
      title: "Avenida Hidalgo",
      lines: [
        L("stranger", "Hay una taquería aquí cerca. Abre toda la noche.", "There's a taco place near here. It's open all night."),
        L("hero", "Órale. Pero nomás un café.", "OK. But just one coffee.", "Órale = OK / let's do it. Nomás = just. Both very Mexican."),
        L("stranger", "¿Qué traes en ese sobre?", "What have you got in that envelope?", "In Mexico, traer (to bring) also means 'to have on you'."),
        L("hero", "Nada. Papeles del trabajo.", "Nothing. Work papers."),
      ],
    },
    {
      setting: "cafe-night",
      title: "Tacos Don Chuy",
      lines: [
        L("host", "Buenas noches, jóvenes. ¿Qué van a querer?", "Good evening, young folks. What'll you have?", "Ustedes form: van a querer. Jóvenes is a friendly way to address young customers."),
        L("hero", "Un café de olla, por favor.", "A café de olla, please.", "Café de olla: coffee brewed in a clay pot with cinnamon and piloncillo.", true),
        L("stranger", "Otro para mí. Y cinco tacos al pastor.", "Another for me. And five tacos al pastor."),
        L("host", "Ahorita se los traigo.", "I'll bring them right away.", "Ahorita = right now… in theory. Se los traigo = I bring them to you."),
        L("stranger", "Tu sobre… tiene mi nombre.", "Your envelope… it has my name on it."),
        L("hero", "¿Qué? No puede ser.", "What? It can't be."),
        L("stranger", "Mira. Dice: Mateo Ramírez.", "Look. It says: Mateo Ramírez."),
      ],
    },
    {
      setting: "cafe-night",
      title: "La ventana",
      lines: [
        L("host", "Ese señor del abrigo gris los está viendo desde hace una hora.", "That man in the grey coat has been watching you for an hour.", "Los = you all (object form of ustedes)."),
        L("hero", "Mateo, nos tenemos que ir. Ya.", "Mateo, we have to go. Now.", "Ya at the end = right now!"),
        L("hero", "Un mensaje… «No abras el sobre.»", "A message… 'Don't open the envelope.'", "Negative commands use the subjunctive: no abras."),
        L("stranger", "¿Quién eres, Valeria?", "Who are you, Valeria?"),
      ],
    },
  ],
};

/* ---------------- Korean · 서울 ---------------- */

export const lastTrainEp1Ko1: EpisodeScript = {
  ...base,
  lang: "ko",
  title: "막차",
  city: "서울",
  cast: cast("지은 (Ji-eun)", "민준 (Min-jun)", "박 사장님 (Mr. Park)", "회색 코트의 남자"),
  culture: [
    { title: "막차 and 첫차", body: "막차 (makcha) is the last train, 첫차 (cheotcha) the first. Seoul's subway stops around midnight, and 'missing the makcha' is a classic start to a long night." },
    { title: "포장마차", body: "Pojangmacha are orange-tented street bars serving tteokbokki, fish-cake skewers (어묵) with free broth, and soju until the early hours." },
    { title: "Speech levels", body: "Strangers speak politely with -요 endings. The text message drops all politeness: 열지 마 is a blunt, intimate 'don't open it', written by someone very close or very angry." },
  ],
  lexicon: lex(`
아|아|ah!|1
잠깐만요|잠깐만|wait a moment! (polite)|1
늦었어요|늦다|it's too late (polite)|1
막차였어요|막차|it was the last train|2
막차요|막차|the last train? (polite)|2
진짜요|진짜|really? (polite)|1
네|네|yes / pardon?|1
첫차는|첫차|the first train (topic)|2
다섯|다섯|five|1
시에|시|at … o'clock|1
있어요|있다|there is / it's there|1
새벽|새벽|early morning / dawn|2
시요|시|o'clock? (polite)|1
말도|말|words, even (말도 안 돼요 = that's absurd)|2
안|안|not|1
돼요|되다|works / is OK|1
저는|저|I (humble, topic)|1
민준이에요|민준|I'm Min-jun|1
그쪽은요|그쪽|and you? (polite, to a stranger)|2
지은이에요|지은|I'm Ji-eun|1
춥고|춥다|cold, and…|1
배고파요|배고프다|I'm hungry|1
근처에|근처|nearby|2
포장마차가|포장마차|street tent bar (subject)|3
밤새|밤새|all night|2
열어요|열다|it's open / opens|1
좋아요|좋다|OK / good|1
근데|그런데|but (casual)|1
조금만요|조금만|just a little (polite)|1
그|그|that|1
봉투는|봉투|the envelope (topic)|3
뭐예요|뭐|what is it?|1
아무것도|아무것|nothing (with negative)|2
아니에요|아니다|it isn't|1
회사|회사|company / work|1
서류예요|서류|it's documents|3
어서|어서|quickly (어서 오세요 = welcome)|2
오세요|오다|come (polite)|1
뭐|뭐|what|1
드릴까요|드리다|shall I give you? (humble)|2
어묵|어묵|fish cake (skewer)|3
하나|하나|one|1
주세요|주다|please give me|1
저도요|저|me too (polite)|1
그리고|그리고|and|1
떡볶이|떡볶이|spicy rice cakes|2
하나요|하나|one, please|1
금방|금방|soon / in a moment|2
나와요|나오다|it comes out|1
봉투|봉투|envelope|3
제|제|my (humble)|1
이름이|이름|name (subject)|1
그럴|그렇다|be so (그럴 리가요 = that can't be)|2
리가요|리|reason / possibility|3
보세요|보다|look (polite)|1
김민준이라고|김민준|'Kim Min-jun', it says|1
써|쓰다|written (써 있어요 = it's written)|1
저|저|that (over there)|1
회색|회색|grey|2
코트|코트|coat|2
입은|입다|wearing|1
남자가|남자|man (subject)|1
한|한|one|1
시간째|시간|for … hours now|2
보고|보다|watching|1
민준|민준|Min-jun (name)|1
씨|씨|Mr. / Ms. (polite suffix)|1
가요|가다|let's go / go|1
지금|지금|now|1
당장요|당장|right away (polite)|2
문자가|문자|text message (subject)|2
왔어요|오다|came / arrived|1
열지|열다|open (열지 마 = don't open)|1
마|말다|don't (blunt)|2
지은|지은|Ji-eun (name)|1
누구세요|누구|who are you? (polite)|1
`),
  scenes: [
    {
      setting: "platform-night",
      title: "서울역 4번 승강장 · 0:41",
      lines: [
        L("hero", "아! 잠깐만요!", "Ah! Wait a moment!"),
        L("stranger", "늦었어요. 막차였어요.", "Too late. That was the last train.", "막차 = the last train of the night."),
        L("hero", "막차요? 진짜요?", "The last train? Really?", "Adding 요 keeps even one-word questions polite."),
        L("stranger", "네. 첫차는 다섯 시에 있어요.", "Yes. The first train is at five.", "첫차 = the first train. 는 marks the topic."),
        L("hero", "새벽 다섯 시요? 말도 안 돼요.", "Five in the morning? That's ridiculous.", "말도 안 돼요 (lit. 'it doesn't even make words') = that makes no sense!"),
        L("stranger", "저는 민준이에요. 그쪽은요?", "I'm Min-jun. And you?", "그쪽 (lit. 'that side') is a polite 'you' for strangers."),
        L("hero", "지은이에요. 춥고 배고파요.", "I'm Ji-eun. I'm cold and hungry.", "-고 links two descriptions: 춥고 배고파요 = cold AND hungry."),
      ],
    },
    {
      setting: "street-rain",
      title: "남대문로",
      lines: [
        L("stranger", "근처에 포장마차가 있어요. 밤새 열어요.", "There's a street tent bar nearby. It's open all night."),
        L("hero", "좋아요. 근데 조금만요.", "OK. But just for a bit."),
        L("stranger", "그 봉투는 뭐예요?", "What's that envelope?"),
        L("hero", "아무것도 아니에요. 회사 서류예요.", "It's nothing. Work documents."),
      ],
    },
    {
      setting: "cafe-night",
      title: "박 사장님 포장마차",
      lines: [
        L("host", "어서 오세요! 뭐 드릴까요?", "Welcome! What can I get you?", "어서 오세요 is how every shop greets you. 드릴까요 is the humble 'shall I give…?'"),
        L("hero", "어묵 하나 주세요.", "One fish-cake skewer, please.", "[item] + [number] + 주세요 is the ordering formula. The broth comes free.", true),
        L("stranger", "저도요. 그리고 떡볶이 하나요.", "Me too. And one tteokbokki."),
        L("host", "네, 금방 나와요.", "Sure, it'll be right out."),
        L("stranger", "그 봉투… 제 이름이 있어요.", "That envelope… my name is on it."),
        L("hero", "네? 그럴 리가요.", "What? That can't be.", "그럴 리가요 = there's no way that's true."),
        L("stranger", "보세요. 김민준이라고 써 있어요.", "Look. It says 'Kim Min-jun'.", "Korean names put the family name first: 김 (Kim) + 민준."),
      ],
    },
    {
      setting: "cafe-night",
      title: "창문",
      lines: [
        L("host", "저 회색 코트 입은 남자가 한 시간째 보고 있어요.", "That man in the grey coat has been watching you for an hour.", "-째 after a time = 'for … now'. 보고 있어요 = is watching."),
        L("hero", "민준 씨, 가요. 지금 당장요.", "Min-jun, let's go. Right now.", "씨 after a name is a polite way to address someone."),
        L("hero", "문자가 왔어요… “봉투 열지 마.”", "I got a text… 'Don't open the envelope.'", "-지 마 is a blunt, informal 'don't'. Whoever wrote it knows her well."),
        L("stranger", "지은 씨… 누구세요?", "Ji-eun… who are you?"),
      ],
    },
  ],
};

/* ---------------- Mandarin · 上海 ---------------- */

export const lastTrainEp1Zh1: EpisodeScript = {
  ...base,
  lang: "zh",
  title: "末班车",
  city: "上海",
  cast: cast("林晓 (Lín Xiǎo)", "陈宇 (Chén Yǔ)", "老王 (Lǎo Wáng)", "穿灰大衣的男人"),
  culture: [
    { title: "末班车", body: "Shanghai's metro stops around 11 p.m. Missing the 末班车 (mòbānchē, last train) usually means a taxi, or a long night out." },
    { title: "烧烤 at midnight", body: "Late-night skewer stalls (烧烤) are where Chinese cities go after dark. You call the owner 老板 (lǎobǎn, 'boss') and order with 来 + number + measure word: 来两串 = 'bring two skewers'." },
    { title: "老 + surname", body: "老王 ('old Wang') isn't rude: 老 + surname is a warm, familiar way to address an older man you know." },
  ],
  lexicon: lex(`
哎|哎|hey!|1
等|等|wait|1
一下|一下|a moment|1
来不及|来不及|too late|2
了|了|(change / completion particle)|1
这|这|this|1
是|是|is / was|1
末班车|末班车|last train / bus|3
真的|真的|really|1
吗|吗|(question particle)|1
对|对|right / yes|1
下|下|next|1
一|一|one|1
班|班|(measure word for scheduled trains)|2
早上|早上|morning|1
五|五|five|1
点|点|o'clock|1
不|不|not|1
会|会|will / would|1
吧|吧|(suggestion / softening particle)|1
我|我|I / me|1
叫|叫|am called|1
陈宇|陈宇|Chen Yu (name)|1
你|你|you|1
呢|呢|and…? (follow-up question particle)|1
林晓|林晓|Lin Xiao (name)|1
又|又|both … and (又冷又饿)|2
冷|冷|cold|1
饿|饿|hungry|1
附近|附近|nearby|2
有|有|there is / have|1
个|个|(general measure word)|1
烧烤|烧烤|barbecue skewers|3
摊|摊|stall|3
开|开|open|1
到|到|until|1
天亮|天亮|daybreak|2
好|好|good / OK|1
不过|不过|but|2
就|就|just / only|1
坐|坐|sit|1
一会儿|一会儿|a little while|1
那个|那个|that|1
信封|信封|envelope|3
里|里|inside|1
什么|什么|what|1
没|没|not (没什么 = nothing)|1
工作|工作|work|1
上|上|on / regarding|1
的|的|(possessive / descriptive particle)|1
文件|文件|documents|2
来|来|come / bring (来了 = coming!)|1
两|两|two|1
位|位|(polite measure word for people)|2
吃|吃|eat|1
点儿|点儿|a bit, some|1
老板|老板|boss / owner|2
串|串|skewer (measure word)|3
羊肉|羊肉|lamb|2
再|再|again / also|1
壶|壶|pot (measure word)|3
热|热|hot|1
茶|茶|tea|1
嘞|嘞|(cheerful particle: 好嘞 = you got it)|3
马上|马上|right away|1
上面|上面|on it / on top|1
名字|名字|name|1
可能|可能|possible|1
看|看|look|1
写|写|write|1
着|着|(ongoing state: 写着 = it says)|2
穿|穿|wearing|1
灰|灰|grey|2
大衣|大衣|coat|3
男人|男人|man|1
盯|盯|stare at|3
你们|你们|you (plural)|1
一个|一个|one|1
小时|小时|hour|1
我们|我们|we|1
得|得|must (děi)|2
走|走|go / leave|1
条|条|(measure word for messages)|2
短信|短信|text message|2
别|别|don't|1
打开|打开|open|1
到底|到底|on earth / really|2
谁|谁|who|1
`),
  scenes: [
    {
      setting: "platform-night",
      title: "上海火车站 · 0:41",
      lines: [
        L("hero", "哎|！|等|一下|！", "Hey! Wait!"),
        L("stranger", "来不及|了|。|这|是|末班车|。", "Too late. That was the last train.", "末班车 (mòbānchē) = the last train or bus of the night."),
        L("hero", "末班车|？|真的|吗|？", "The last train? Really?", "吗 at the end turns a statement into a yes/no question."),
        L("stranger", "对|。|下|一|班|是|早上|五|点|。", "Right. The next one is at five in the morning.", "班 is the measure word for scheduled runs: 下一班 = the next one."),
        L("hero", "早上|五|点|？|不|会|吧|…", "Five in the morning? No way…", "不会吧 = 'it can't be!' A very common reaction."),
        L("stranger", "我|叫|陈宇|。|你|呢|？", "I'm Chen Yu. And you?", "你呢？ = and you? 呢 bounces the question back."),
        L("hero", "林晓|。|我|又|冷|又|饿|。", "Lin Xiao. I'm cold and hungry.", "又…又… = both … and …"),
      ],
    },
    {
      setting: "street-rain",
      title: "天目西路",
      lines: [
        L("stranger", "附近|有|个|烧烤|摊|。|开|到|天亮|。", "There's a barbecue stall nearby. It's open till dawn."),
        L("hero", "好|吧|。|不过|就|坐|一会儿|。", "OK. But just for a little while.", "好吧 = OK (a bit reluctant)."),
        L("stranger", "那个|信封|里|是|什么|？", "What's in that envelope?"),
        L("hero", "没|什么|。|工作|上|的|文件|。", "Nothing. Work documents.", "没什么 = it's nothing."),
      ],
    },
    {
      setting: "cafe-night",
      title: "老王烧烤",
      lines: [
        L("host", "来|了|！|两|位|吃|点儿|什么|？", "Coming! What will you two have?", "两位 = 'two (people)', using the polite measure word 位."),
        L("hero", "老板|，|来|两|串|羊肉|。", "Boss, two lamb skewers, please.", "Call the owner 老板. 来 + number + measure word is how you order.", true),
        L("stranger", "再|来|一|壶|热|茶|。", "And a pot of hot tea."),
        L("host", "好|嘞|，|马上|！", "You got it, right away!", "好嘞 is a cheerful, northern-flavoured 'OK!'"),
        L("stranger", "你|的|信封|…|上面|有|我|的|名字|。", "Your envelope… my name is on it."),
        L("hero", "什么|？|不|可能|。", "What? Impossible."),
        L("stranger", "你|看|。|写|着|：|陈宇|。", "Look. It says: Chen Yu.", "写着 = 'is written' (着 marks an ongoing state)."),
      ],
    },
    {
      setting: "cafe-night",
      title: "窗边",
      lines: [
        L("host", "那个|穿|灰|大衣|的|男人|，|盯|着|你们|一个|小时|了|。", "That man in the grey coat has been staring at you for an hour.", "Time + 了 at the end = it's been going on for that long."),
        L("hero", "陈宇|，|我们|得|走|了|。|马上|。", "Chen Yu, we have to go. Right now.", "得 (děi) = must, have to."),
        L("hero", "一|条|短信|…|“|别|打开|信封|。|”", "A text… 'Don't open the envelope.'", "别 + verb = don't!"),
        L("stranger", "林晓|…|你|到底|是|谁|？", "Lin Xiao… who are you, really?", "到底 adds 'on earth / really' to a question."),
      ],
    },
  ],
};

export const MORE_STUDIO_EPISODES: EpisodeScript[] = [
  lastTrainEp1De1,
  lastTrainEp1It1,
  lastTrainEp1PtBr1,
  lastTrainEp1EsMx1,
  lastTrainEp1Ko1,
  lastTrainEp1Zh1,
];
