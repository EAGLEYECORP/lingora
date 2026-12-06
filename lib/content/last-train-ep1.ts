import type { CastMember, EpisodeScript } from "../types";
import { L, lex } from "./helpers";
import { MORE_STUDIO_EPISODES } from "./last-train-ep1-more";

const castEs: CastMember[] = [
  { id: "hero", name: "Lucía", voice: "f", color: "#e0475b" },
  { id: "stranger", name: "Diego", voice: "m", color: "#5bc0eb" },
  { id: "host", name: "Paco", voice: "m", color: "#f5c26b" },
  { id: "coat", name: "El hombre del abrigo gris", voice: "m", color: "#9aa5b1" },
];

const lexEs = lex(`
no|no|no|1
espera|esperar|wait!|1
ya|ya|already / now|1
está|estar|it is (state)|1
era|ser|it was|1
el|el|the (m.)|1
último|último|last|1
tren|tren|train|1
de|de|of / from|1
verdad|verdad|truth (¿de verdad? = really?)|1
sí|sí|yes|1
próximo|próximo|next|2
sale|salir|leaves / departs|1
a|a|at / to|1
las|las|the (f. pl.)|1
seis|seis|six|1
la|la|the (f.)|1
mañana|mañana|morning / tomorrow|1
puede|poder|can|1
ser|ser|to be|1
me|me|me / myself|1
llamo|llamarse|I'm called (me llamo = my name is)|1
y|y|and|1
tú|tú|you (informal)|1
tengo|tener|I have|1
frío|frío|cold (tengo frío = I'm cold)|1
hambre|hambre|hunger (tengo hambre = I'm hungry)|1
hay|haber|there is / there are|1
un|un|a / one (m.)|1
una|una|a / one (f.)|1
bar|bar|bar|1
cerca|cerca|near / nearby|1
abierto|abierto|open|2
toda|todo|all / the whole|1
noche|noche|night|1
noches|noche|nights (buenas noches = good evening)|1
vale|vale|OK (Spain)|1
pero|pero|but|1
solo|solo|only / just|1
café|café|coffee|1
qué|qué|what|1
llevas|llevar|you carry / you have on you|2
en|en|in / on|1
ese|ese|that (m.)|1
sobre|sobre|envelope (also: on / about)|2
nada|nada|nothing|1
papeles|papel|papers|2
del|de + el|of the|1
trabajo|trabajo|work / job|1
buenas|bueno|good (buenas = hi! / good evening)|1
os|os|you all (Spain, informal plural)|2
pongo|poner|I put (¿qué os pongo? = what can I get you?)|2
con|con|with|1
leche|leche|milk|1
por|por|for / by|1
favor|favor|favor (por favor = please)|1
para|para|for|1
mí|mí|me (after preposition)|1
otro|otro|another (one)|1
unos|uno|some|1
churros|churro|churros (fried dough)|3
ahora|ahora|now|1
mismo|mismo|same / right (ahora mismo = right away)|1
tu|tu|your (informal)|1
tiene|tener|it has|1
mi|mi|my|1
nombre|nombre|name|1
es|ser|is|1
posible|posible|possible|2
mira|mirar|look! / he looks at|1
dice|decir|it says|1
diego|Diego|Diego (name)|1
herrera|Herrera|Herrera (surname)|1
lucía|Lucía|Lucía (name)|1
hombre|hombre|man|1
abrigo|abrigo|coat|3
gris|gris|grey|2
desde|desde|since|2
hace|hacer|ago (desde hace = for [time])|2
hora|hora|hour|1
tenemos|tener|we have (tenemos que = we have to)|1
que|que|that / than|1
irnos|irse|to leave (ourselves)|2
mensaje|mensaje|message|2
abras|abrir|(that) you open — subjunctive|3
quién|quién|who|1
eres|ser|you are|1
olvídalo|olvidar|forget it|2
se|se|(reflexive)|1
ha|haber|has|1
ido|ir|gone|2
estás|estar|you are|1
tomando|tomar|taking|2
pelo|pelo|hair (tomar el pelo = to pull someone's leg)|3
va|ir|goes (qué va = no way)|1
hasta|hasta|until|1
pasa|pasar|passes / comes by|1
ni|ni|not even / nor|2
uno|uno|one|1
genial|genial|great (here: sarcastic)|2
lo|lo|it / the thing|1
faltaba|faltar|was missing (lo que me faltaba = just what I needed)|3
soy|ser|I am|1
cierto|cierto|certain (por cierto = by the way)|2
vamos|ir|we're going / let's go|1
pasar|pasar|to spend (time)|1
juntos|junto|together|2
conste|constar|be on record (que conste = just so you know)|4
estoy|estar|I am|1
helada|helado|frozen|3
muerta|muerto|dead (muerta de hambre = starving)|2
aquí|aquí|here|1
al|a + el|to the|1
lado|lado|side (al lado = next door)|2
cierra|cerrar|closes|2
nunca|nunca|never|1
si|si|if|1
te|te|you / yourself|1
animas|animarse|you feel like it|3
venga|venir|come on (Spain)|2
piro|pirarse|I'm out of here (slang)|4
oye|oír|hey (lit. hear)|1
sueltas|soltar|you let go of|3
tiros|tiro|shots (ni a tiros = no way, not for anything)|4
cosas|cosa|things|1
curro|curro|work (slang, Spain)|4
interesante|interesante|interesting|2
chavales|chaval|kids / guys (Spain, colloquial)|3
porfa|por favor|please (casual)|3
sean|ser|let it be (que sean dos = make it two)|3
dos|dos|two|1
ración|ración|portion / serving|3
hoy|hoy|today|1
invito|invitar|I'm treating / I'm paying|2
yo|yo|I|1
marchando|marchar|coming right up! (bar slang)|4
momento|momento|moment|1
lleva|llevar|carries / has (written on it)|2
dices|decir|you say|1
anda|andar|come off it (anda ya = get out of here)|2
míralo|mirar|look at it|2
misma|mismo|yourself (tú misma)|2
todas|todo|all|1
sus|su|its / his / her|1
letras|letra|letters (con todas sus letras = spelled out in full)|2
ojo|ojo|eye (ojo = watch out)|2
sin|sin|without|1
quitaros|quitar|take off you (sin quitaros el ojo = without taking his eyes off you)|3
encima|encima|on top|2
nos|nos|us / ourselves|1
llegado|llegar|arrived|1
ocurra|ocurrir|(that it) occur (ni se te ocurra = don't you dare)|3
abrir|abrir|to open|1
ver|ver|to see (a ver = let's see)|1
realidad|realidad|reality (en realidad = really, actually)|2
`);

const cultureEs = [
  { title: "Tú vs. usted", body: "Young strangers in Spain usually go straight to the informal tú. Using usted with someone your own age can sound cold, or comically formal." },
  { title: "Spain's late-night bars", body: "Plenty of bars near Spanish stations stay open very late. Ordering is fast and direct: '¿Qué os pongo?' ('What can I get you all?') is how a bartender in Spain greets a group. 'Os' is the vosotros form, used in Spain but not in Latin America." },
  { title: "Churros at midnight", body: "Churros are usually a breakfast or after-party food in Spain, often dipped in thick hot chocolate at 6 a.m. after a night out." },
];

export const lastTrainEp1Es1: EpisodeScript = {
  seriesId: "the-last-train",
  ep: 1,
  lang: "es",
  tier: 1,
  title: "El último tren",
  city: "Madrid",
  source: "studio",
  cast: castEs,
  lexicon: lexEs,
  culture: cultureEs,
  scenes: [
    {
      setting: "platform-night",
      title: "Atocha, andén 4 · 00:41",
      lines: [
        L("hero", "¡No! ¡Espera!", "No! Wait!"),
        L("stranger", "Ya está. Era el último tren.", "That's it. That was the last train."),
        L("hero", "¿El último? ¿De verdad?", "The last one? Really?", "¿De verdad? literally means 'of truth?', the everyday way to say 'Really?'"),
        L("stranger", "Sí. El próximo tren sale a las seis.", "Yes. The next train leaves at six."),
        L("hero", "¿A las seis de la mañana? No puede ser.", "At six in the morning? That can't be."),
        L("stranger", "Me llamo Diego. ¿Y tú?", "My name is Diego. And you?", "Me llamo = 'I call myself'. That's how Spanish says 'my name is'."),
        L("hero", "Lucía. Tengo frío y tengo hambre.", "Lucía. I'm cold and I'm hungry.", "Spanish says you HAVE cold and hunger (tener frío, tener hambre) rather than being cold or hungry."),
      ],
    },
    {
      setting: "street-rain",
      title: "Calle de Atocha",
      lines: [
        L("stranger", "Hay un bar cerca. Está abierto toda la noche.", "There's a bar nearby. It's open all night.", "Está abierto: estar is used for states (open, closed, tired)."),
        L("hero", "Vale. Pero solo un café.", "OK. But just one coffee.", "Vale is the most Spanish word there is: OK, fine, sure. In Latin America you'd hear 'está bien' or 'dale'."),
        L("stranger", "¿Qué llevas en ese sobre?", "What have you got in that envelope?"),
        L("hero", "Nada. Papeles del trabajo.", "Nothing. Work papers."),
      ],
    },
    {
      setting: "cafe-night",
      title: "Bar Paco",
      lines: [
        L("host", "Buenas noches. ¿Qué os pongo?", "Good evening. What can I get you?", "¿Qué os pongo? (lit. 'What do I put for you all?') is the classic bartender greeting in Spain."),
        L("hero", "Un café con leche, por favor.", "A coffee with milk, please.", "Café con leche is half coffee, half hot milk: the default coffee in Spain.", true),
        L("stranger", "Para mí, otro. Y unos churros.", "Another one for me. And some churros."),
        L("host", "Ahora mismo.", "Right away."),
        L("stranger", "Tu sobre tiene mi nombre.", "Your envelope has my name on it."),
        L("hero", "¿Qué? No es posible.", "What? That's not possible."),
        L("stranger", "Mira. Dice: Diego Herrera.", "Look. It says: Diego Herrera."),
      ],
    },
    {
      setting: "cafe-night",
      title: "La ventana",
      lines: [
        L("host", "Ese hombre del abrigo gris os mira desde hace una hora.", "That man in the grey coat has been watching you for an hour.", "Desde hace + time = 'for' a period that is still going on. Spanish uses the present tense here."),
        L("hero", "Diego, tenemos que irnos. Ahora.", "Diego, we have to go. Now.", "Tener que + infinitive = to have to."),
        L("hero", "Un mensaje… «No abras el sobre».", "A message… 'Don't open the envelope.'", "Negative commands use the subjunctive: abrir → no abras."),
        L("stranger", "¿Quién eres tú, Lucía?", "Who are you, Lucía?"),
      ],
    },
  ],
};

export const lastTrainEp1Es3: EpisodeScript = {
  ...lastTrainEp1Es1,
  tier: 3,
  scenes: [
    {
      setting: "platform-night",
      title: "Atocha, andén 4 · 00:41",
      lines: [
        L("hero", "¡No, no, no! ¡Espera, espera!", "No, no, no! Wait, wait!"),
        L("stranger", "Olvídalo. Era el último y ya se ha ido.", "Forget it. That was the last one and it's gone."),
        L("hero", "¿Me estás tomando el pelo? ¿El último, ya?", "Are you kidding me? The last one, already?", "Tomar el pelo (lit. 'to take someone's hair') = to pull someone's leg."),
        L("stranger", "Qué va. Hasta las seis no pasa ni uno.", "No way. Not a single one comes until six.", "¡Qué va! is a very Spanish 'no way / not at all'."),
        L("hero", "¿A las seis? Genial. Lo que me faltaba.", "At six? Great. Just what I needed.", "Lo que me faltaba (lit. 'what I was missing') is the go-to sarcastic 'just what I needed'."),
        L("stranger", "Soy Diego, por cierto. Ya que vamos a pasar la noche juntos…", "I'm Diego, by the way. Seeing as we're going to spend the night together…"),
        L("hero", "Lucía. Y que conste que estoy helada y muerta de hambre.", "Lucía. And just so you know, I'm freezing and starving.", "Que conste = 'let it be on record'. Muerta de hambre = 'dead of hunger', i.e. starving."),
      ],
    },
    {
      setting: "street-rain",
      title: "Calle de Atocha",
      lines: [
        L("stranger", "Aquí al lado hay un bar que no cierra nunca. Si te animas…", "There's a bar right next door that never closes. If you're up for it…", "Animarse = to feel up for something."),
        L("hero", "Venga, vale. Pero un café y me piro.", "Come on then, fine. But one coffee and I'm out of here.", "Pirarse is Spanish slang for leaving."),
        L("stranger", "Oye, ¿y ese sobre que no sueltas ni a tiros?", "Hey, and that envelope you won't let go of for anything?", "Ni a tiros (lit. 'not even with gunshots') = no way, not for anything."),
        L("hero", "Cosas del curro. Nada interesante.", "Work stuff. Nothing interesting.", "Curro is colloquial Spain-Spanish for work."),
      ],
    },
    {
      setting: "cafe-night",
      title: "Bar Paco",
      lines: [
        L("host", "¡Buenas! ¿Qué os pongo, chavales?", "Evening! What can I get you, guys?", "Chavales = kids/guys. Friendly bartender register in Spain."),
        L("hero", "Un café con leche, porfa.", "A coffee with milk, please.", "Porfa is the casual clipped form of por favor.", true),
        L("stranger", "Que sean dos. Y una ración de churros, que hoy invito yo.", "Make it two. And a plate of churros, it's on me tonight.", "Invitar = to treat someone; 'invito yo' = I'm paying."),
        L("host", "¡Marchando!", "Coming right up!", "Marchando is what Spanish bartenders shout when they take an order."),
        L("stranger", "Espera un momento… Ese sobre lleva mi nombre.", "Wait a second… That envelope has my name on it."),
        L("hero", "¿Qué dices? Anda ya.", "What are you talking about? Get out of here."),
        L("stranger", "Míralo tú misma: «Diego Herrera». Con todas sus letras.", "See for yourself: 'Diego Herrera'. Spelled out in full."),
      ],
    },
    {
      setting: "cafe-night",
      title: "La ventana",
      lines: [
        L("host", "Ojo, que el del abrigo gris lleva una hora sin quitaros el ojo de encima.", "Careful: the guy in the grey coat hasn't taken his eyes off you for an hour.", "Llevar + time + sin = to have gone [time] without doing something."),
        L("hero", "Diego, nos vamos. Ya.", "Diego, we're leaving. Now."),
        L("hero", "Me ha llegado un mensaje… «Ni se te ocurra abrir el sobre».", "I just got a message… 'Don't you dare open the envelope.'", "Ni se te ocurra = don't even think about it."),
        L("stranger", "A ver, Lucía… ¿tú quién eres en realidad?", "OK, Lucía… who are you really?"),
      ],
    },
  ],
};

/* ---------------- French ---------------- */

const lexFr = lex(`
non|non|no|1
attendez|attendre|wait! (formal)|1
c'est|ce + être|it is / that's|1
fini|finir|finished / over|1
c'était|ce + être|it was|1
le|le|the (m.)|1
dernier|dernier|last|1
train|train|train|1
vraiment|vraiment|really|1
oui|oui|yes|1
prochain|prochain|next|2
part|partir|leaves|1
à|à|at / to|1
six|six|six|1
heures|heure|hours / o'clock|1
heure|heure|hour|1
du|de + le|of the|1
matin|matin|morning|1
ce|ce|it / this|1
n'est|ne + être|is not|1
pas|pas|not|1
possible|possible|possible|2
je|je|I|1
m'appelle|s'appeler|I'm called (je m'appelle = my name is)|1
julien|Julien|Julien (name)|1
camille|Camille|Camille (name)|1
et|et|and|1
vous|vous|you (formal / plural)|1
j'ai|avoir|I have|1
froid|froid|cold (j'ai froid = I'm cold)|1
faim|faim|hunger (j'ai faim = I'm hungry)|1
il|il|it / he|1
y|y|there (il y a = there is)|1
a|avoir|has (il y a = there is)|1
une|une|a / one (f.)|1
un|un|a / one (m.)|1
brasserie|brasserie|brasserie (café-restaurant)|3
près|près|near|2
d'ici|de + ici|from here|1
elle|elle|she / it|1
est|être|is|1
ouverte|ouvrir|open|2
toute|tout|all / the whole|1
la|la|the (f.)|1
nuit|nuit|night|1
d'accord|d'accord|OK / agreed|1
mais|mais|but|1
juste|juste|just / only|1
café|café|coffee|1
qu'est-ce|qu'est-ce que|what (question)|1
que|que|that / what|1
avez|avoir|you have|1
dans|dans|in|1
cette|cette|this / that (f.)|1
enveloppe|enveloppe|envelope|2
l'enveloppe|enveloppe|the envelope|2
rien|rien|nothing|1
des|des|some|1
papiers|papier|papers|2
pour|pour|for|1
travail|travail|work|1
bonsoir|bonsoir|good evening|1
sers|servir|I serve|2
crème|crème|cream (café crème = coffee with milk)|2
s'il|si + il|if it (s'il vous plaît = please)|1
plaît|plaire|pleases (s'il vous plaît = please)|1
même|même|same|1
chose|chose|thing|1
moi|moi|me|1
soupe|soupe|soup|2
l'oignon|oignon|onion|3
tout|tout|all (tout de suite = right away)|1
de|de|of / from|1
suite|suite|following (tout de suite = right away)|2
votre|votre|your (formal)|1
mon|mon|my|1
nom|nom|name|1
dessus|dessus|on it|2
quoi|quoi|what|1
regardez|regarder|look! (formal)|1
écrit|écrire|written|2
moreau|Moreau|Moreau (surname)|1
l'homme|homme|the man|1
au|à + le|with the / at the|1
manteau|manteau|coat|3
gris|gris|grey|2
regarde|regarder|is watching|1
depuis|depuis|since / for|2
on|on|we (informal) / one|1
doit|devoir|must|1
partir|partir|to leave|1
maintenant|maintenant|now|1
message|message|message|2
n'ouvre|ne + ouvrir|don't open (informal)|2
qui|qui|who|1
êtes-vous|être|are you (formal)|1
`);

const castFr: CastMember[] = [
  { id: "hero", name: "Camille", voice: "f", color: "#e0475b" },
  { id: "stranger", name: "Julien", voice: "m", color: "#5bc0eb" },
  { id: "host", name: "Mme Roux", voice: "f", color: "#f5c26b" },
  { id: "coat", name: "L'homme au manteau gris", voice: "m", color: "#9aa5b1" },
];

export const lastTrainEp1Fr1: EpisodeScript = {
  seriesId: "the-last-train",
  ep: 1,
  lang: "fr",
  tier: 1,
  title: "Le dernier train",
  city: "Paris",
  source: "studio",
  cast: castFr,
  lexicon: lexFr,
  culture: [
    { title: "Vous → tu", body: "French strangers start with vous. Pay attention to the moment someone switches to tu: in a story it's a big signal of closeness. Camille's message uses tu ('N'ouvre pas'). Whoever sent it knows her well." },
    { title: "The late-night brasserie", body: "Big Paris brasseries near train stations stay open late. Onion soup (soupe à l'oignon) is a classic late-night order, a tradition going back to the old Les Halles market." },
    { title: "Café crème", body: "Ask for 'un café' in France and you get an espresso. Want milk? Order 'un café crème' (or just 'un crème')." },
  ],
  scenes: [
    {
      setting: "platform-night",
      title: "Gare de Lyon, quai 3 · 00h41",
      lines: [
        L("hero", "Non ! Attendez !", "No! Wait!", "Attendez is the vous (formal/plural) command. She's shouting at the train staff."),
        L("stranger", "C'est fini. C'était le dernier train.", "It's over. That was the last train."),
        L("hero", "Le dernier ? Vraiment ?", "The last one? Really?"),
        L("stranger", "Oui. Le prochain train part à six heures.", "Yes. The next train leaves at six."),
        L("hero", "À six heures du matin ? Ce n'est pas possible.", "At six in the morning? That's not possible.", "Negation wraps the verb: ne … pas. In speech the ne often disappears."),
        L("stranger", "Je m'appelle Julien. Et vous ?", "My name is Julien. And you?", "Strangers use vous in France, even when they're the same age."),
        L("hero", "Camille. J'ai froid et j'ai faim.", "Camille. I'm cold and I'm hungry.", "French says you HAVE cold and hunger: avoir froid, avoir faim."),
      ],
    },
    {
      setting: "street-rain",
      title: "Boulevard Diderot",
      lines: [
        L("stranger", "Il y a une brasserie près d'ici. Elle est ouverte toute la nuit.", "There's a brasserie near here. It's open all night.", "Il y a = there is / there are. One of the most useful phrases in French."),
        L("hero", "D'accord. Mais juste un café.", "OK. But just a coffee."),
        L("stranger", "Qu'est-ce que vous avez dans cette enveloppe ?", "What do you have in that envelope?", "Qu'est-ce que…? is the everyday way to ask 'what…?'."),
        L("hero", "Rien. Des papiers pour le travail.", "Nothing. Papers for work."),
      ],
    },
    {
      setting: "cafe-night",
      title: "Brasserie du Quai",
      lines: [
        L("host", "Bonsoir. Qu'est-ce que je vous sers ?", "Good evening. What can I get you?", "Bonsoir is used from late afternoon onward. Always greet staff before ordering in France!"),
        L("hero", "Un café crème, s'il vous plaît.", "A coffee with milk, please.", "In France, 'un café' alone gets you an espresso.", true),
        L("stranger", "La même chose pour moi. Et une soupe à l'oignon.", "The same for me. And an onion soup."),
        L("host", "Tout de suite.", "Right away."),
        L("stranger", "Votre enveloppe… il y a mon nom dessus.", "Your envelope… my name is on it."),
        L("hero", "Quoi ? Ce n'est pas possible.", "What? That's not possible."),
        L("stranger", "Regardez. C'est écrit : Julien Moreau.", "Look. It says: Julien Moreau."),
      ],
    },
    {
      setting: "cafe-night",
      title: "La fenêtre",
      lines: [
        L("host", "L'homme au manteau gris vous regarde depuis une heure.", "The man in the grey coat has been watching you for an hour.", "Depuis + time with the present tense = has been doing something for that long."),
        L("hero", "Julien, on doit partir. Maintenant.", "Julien, we have to go. Now.", "On is informal 'we'. Devoir + infinitive = must / have to."),
        L("hero", "Un message… « N'ouvre pas l'enveloppe. »", "A message… 'Don't open the envelope.'", "N'ouvre pas uses tu. Whoever wrote this knows her well."),
        L("stranger", "Camille… qui êtes-vous ?", "Camille… who are you?"),
      ],
    },
  ],
};

/* ---------------- Japanese ---------------- */

const lexJa = lex(`
あ|あ|ah!|1
待って|待つ|wait!|1
もう|もう|already / no longer|1
だめ|だめ|no good / hopeless|1
です|です|is (polite)|1
ね|ね|right? / isn't it (particle)|1
終電|終電|last train of the night|3
でした|です|was (polite)|1
本当|本当|truth / real|1
に|に|(particle: to, in; 本当に = really)|1
はい|はい|yes|1
次|次|next|1
の|の|(possessive particle: 's, of)|1
電車|電車|train|1
は|は|(topic particle)|1
朝|朝|morning|1
五時|五時|five o'clock|1
うそ|うそ|no way! (lit. a lie)|2
僕|僕|I (boku, male)|1
健太|健太|Kenta (name)|1
あなた|あなた|you|1
結衣|結衣|Yui (name)|1
寒い|寒い|cold|1
お腹|お腹|stomach|2
が|が|(subject particle)|1
空きました|空く|became empty (お腹が空きました = I'm hungry)|2
近く|近く|nearby|1
居酒屋|居酒屋|izakaya (Japanese pub)|3
あります|ある|there is (objects)|1
まで|まで|until|1
開いて|開く|open|2
います|いる|is (…-ing)|1
いい|いい|good|1
でも|でも|but / even|1
お茶|お茶|tea|1
だけ|だけ|only|1
よ|よ|(emphasis particle)|1
その|その|that|1
封筒|封筒|envelope|3
何|何|what|1
か|か|(question particle)|1
ない|ない|not|1
仕事|仕事|work / job|1
書類|書類|documents|3
いらっしゃいませ|いらっしゃいませ|welcome! (to customers)|2
します|する|do / decide (何にしますか = what will you have?)|1
温かい|温かい|warm|2
を|を|(object particle)|1
ください|ください|please give me|1
も|も|too / also|1
それから|それから|and then / also|2
ラーメン|ラーメン|ramen|2
二つ|二つ|two (things)|1
かしこまりました|かしこまる|certainly (very polite)|3
名前|名前|name|1
え|え|eh? / what?|1
そんな|そんな|such / like that|2
はず|はず|supposed to (そんなはずは… = that can't be…)|3
見て|見る|look / watching|1
山田|山田|Yamada (surname)|1
あの|あの|that (over there)|1
グレー|グレー|grey|2
コート|コート|coat|2
男|男|man|1
ずっと|ずっと|the whole time|2
さん|さん|Mr. / Ms. (polite suffix)|1
行きましょう|行く|let's go|1
今|今|now|1
すぐ|すぐ|right away|1
メッセージ|メッセージ|message|2
開けるな|開ける|don't open! (blunt command)|3
誰|誰|who|1
`);

const castJa: CastMember[] = [
  { id: "hero", name: "結衣 (Yui)", voice: "f", color: "#e0475b" },
  { id: "stranger", name: "健太 (Kenta)", voice: "m", color: "#5bc0eb" },
  { id: "host", name: "田中 (Tanaka)", voice: "m", color: "#f5c26b" },
  { id: "coat", name: "グレーのコートの男", voice: "m", color: "#9aa5b1" },
];

export const lastTrainEp1Ja1: EpisodeScript = {
  seriesId: "the-last-train",
  ep: 1,
  lang: "ja",
  tier: 1,
  title: "終電",
  city: "Tokyo",
  source: "studio",
  cast: castJa,
  lexicon: lexJa,
  culture: [
    { title: "終電 (shūden): the last train", body: "Tokyo trains stop around midnight and start again around 5 a.m. Missing the 終電 is a shared Tokyo experience. People wait it out in izakaya, karaoke boxes, manga cafés, or just walk." },
    { title: "Polite です/ます", body: "Strangers speak in polite です/ます form. Notice the man's message breaks that completely: 開けるな is a blunt, forceful command, the kind used by someone with authority or closeness." },
    { title: "いらっしゃいませ", body: "Shouted by staff when you enter almost any shop or restaurant in Japan. You don't need to reply. A small nod is enough." },
  ],
  scenes: [
    {
      setting: "platform-night",
      title: "新宿駅 4番線 · 0:41",
      lines: [
        L("hero", "あ|！|待って|！", "Ah! Wait!"),
        L("stranger", "もう|だめ|です|ね|。|終電|でした|。", "It's no use. That was the last train.", "終電 (shūden) = the last train of the night. A word every Tokyo resident knows."),
        L("hero", "終電|？|本当|に|？", "The last train? Really?"),
        L("stranger", "はい|。|次|の|電車|は|朝|の|五時|です|。", "Yes. The next train is at five in the morning.", "は marks the topic: 'As for the next train…'"),
        L("hero", "朝|の|五時|？|うそ|…", "Five in the morning? No way…", "うそ literally means 'a lie', but it's used like 'no way!'"),
        L("stranger", "僕|は|健太|です|。|あなた|は|？", "I'm Kenta. And you?", "僕 (boku) is a soft, casual 'I' used mostly by men."),
        L("hero", "結衣|です|。|寒い|です|。|お腹|が|空きました|。", "I'm Yui. I'm cold. I'm hungry.", "お腹が空きました, literally 'my stomach has become empty' = I'm hungry."),
      ],
    },
    {
      setting: "street-rain",
      title: "新宿・思い出横丁",
      lines: [
        L("stranger", "近く|に|居酒屋|が|あります|。|朝|まで|開いて|います|。", "There's an izakaya nearby. It's open until morning.", "あります = there is (for objects and places)."),
        L("hero", "いい|です|ね|。|でも|、|お茶|だけ|です|よ|。", "Sounds good. But just tea, OK?"),
        L("stranger", "その|封筒|は|何|です|か|？", "What's that envelope?", "か at the end turns a sentence into a question."),
        L("hero", "何|でも|ない|です|。|仕事|の|書類|です|。", "It's nothing. Work documents."),
      ],
    },
    {
      setting: "cafe-night",
      title: "居酒屋「田中」",
      lines: [
        L("host", "いらっしゃいませ|！|何|に|します|か|？", "Welcome! What will you have?", "何にしますか = 'What will you decide on?', the standard way to take an order."),
        L("hero", "温かい|お茶|を|ください|。", "Warm tea, please.", "〜をください = 'please give me…'. The most useful ordering phrase in Japanese.", true),
        L("stranger", "僕|も|。|それから|、|ラーメン|を|二つ|。", "Same for me. And two ramen."),
        L("host", "はい|、|かしこまりました|。", "Certainly.", "かしこまりました is a very polite 'understood', used by service staff."),
        L("stranger", "その|封筒|…|僕|の|名前|が|あります|。", "That envelope… my name is on it."),
        L("hero", "え|？|そんな|はず|は|…", "What? That can't be…"),
        L("stranger", "見て|ください|。|「|山田|健太|」|。", "Look. 'Yamada Kenta'.", "Japanese names are written family name first."),
      ],
    },
    {
      setting: "cafe-night",
      title: "窓",
      lines: [
        L("host", "あの|グレー|の|コート|の|男|、|ずっと|見て|います|よ|。", "That man in the grey coat has been watching you the whole time."),
        L("hero", "健太|さん|、|行きましょう|。|今|すぐ|。", "Kenta, let's go. Right now.", "〜ましょう = let's…"),
        L("hero", "メッセージ|…|「|封筒|を|開けるな|」|。", "A message… 'Don't open the envelope.'", "Verb + な is a blunt prohibition: 'Don't!'"),
        L("stranger", "結衣|さん|…|あなた|は|誰|です|か|？", "Yui… who are you?"),
      ],
    },
  ],
};

export const STUDIO_EPISODES: EpisodeScript[] = [lastTrainEp1Es1, lastTrainEp1Es3, lastTrainEp1Fr1, lastTrainEp1Ja1, ...MORE_STUDIO_EPISODES];

export function findStudioEpisode(seriesId: string, ep: number, lang: string, tier: number): EpisodeScript | undefined {
  const matches = STUDIO_EPISODES.filter((e) => e.seriesId === seriesId && e.ep === ep && e.lang === lang);
  if (!matches.length) return undefined;
  return matches.find((e) => e.tier === tier) ?? (tier >= 3 ? matches.find((e) => e.tier === 3) : undefined) ?? (tier <= 2 ? matches.find((e) => e.tier === 1) : undefined);
}

export function studioTiers(seriesId: string, ep: number, lang: string): number[] {
  return STUDIO_EPISODES.filter((e) => e.seriesId === seriesId && e.ep === ep && e.lang === lang).map((e) => e.tier);
}
