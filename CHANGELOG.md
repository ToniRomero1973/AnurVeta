# AnurVeta · CHANGELOG del prototip

Versions 0.X.Y, com la resta de la família ANUR. Cada versió té la seva etiqueta a git (`v0.X.Y`).

## 0.15.6 · 13 de desembre de 2026
Petició d'en Toni: «Passa-ho a tots els jocs», sobre la seguretat per a l'epilèpsia fotosensible. Veta segueix la norma comuna de la família (Context-projecte/50-seguretat-fotosensibilitat.md).

1. **Sense flaix blanc:** a les sèries de grau màxim, la pantalla ja no es posa gairebé blanca i després taronja de cop. Ara té una resplendor càlida molt suau que puja i baixa en mig segon, i mai n'hi ha dues en menys d'un terç de segon.
2. **Tremolor del tauler més suau:** com a màxim 4 px (abans 13 px) i a menys de 3 vegades per segon (abans unes 30). Amb «reduir moviment» no tremola.
3. **El clip sempre és suau:** qui el mira no pot triar. El tauler del vídeo es balanceja com a molt 2 px i a 2,5 vegades per segon (abans fins a 12 px i 9,5 vegades per segon).
4. **Ajustos › Seguretat:** hi ha l'interruptor «Redueix flaixos i sacsejades», que fa el mateix que l'opció de reduir moviment del sistema: sense espurnes, flaixos ni tremolors, i animacions mínimes. A sota hi ha un avís curt de fotosensibilitat, en català, castellà i anglès.
- Arreglat: amb reduir moviment, l'avís «Cromo nou!» de la 0.15.5 no es veia. Ara surt fix i desapareix sol.

## 0.15.5 · 13 de desembre de 2026
Petició d'en Toni: «les de veta endavant». Hem fet els 8 retocs de la quarta revisió de disseny.

**Mentre jugues**
1. **Pista «Tipus»:** el missatge «Toca una casella i et dic de quina sèrie és» ja no desapareix al cap de 3 segons. Es queda fins que toques una casella o tornes a tocar «Tipus». Mentrestant, el tauler té una vora daurada fixa, sense parpelleig.
2. **Cromo nou sense aturar la partida:** abans, una carta gran tapava el tauler i parava el rellotge. Ara surt un avís petit sota el tauler («Cromo nou! De 6 en 6») que desapareix sol. A la targeta final hi ha la fila «Cromos nous» amb tots els que has guanyat.
3. **Tocar una sèrie que ja has trobat** en mostra el nom un moment («Dobles») i en marca les caselles.

**Targeta final**
4. **Menys botons apilats:** el botó gran del nivell següent queda sol. A sota, en una fila, «Repta PLUS» i «Clip», i en una altra, «Torna-hi» i «Menú».
5. **«Repta PLUS»** té el mateix estil que els altres botons. Només l'etiqueta PLUS és daurada.

**Àlbum**
6. **Els cromos que encara no tens són petits**, de quatre en quatre, i van sota els que ja tens. Es veu de cop quants en falten i cal desplaçar-se menys.

**Altres pantalles**
7. **Mòbil apaïsat:** el tauler va a l'esquerra i la resta (punts, vides, pistes) a la dreta. Ara tot hi cap sense desplaçar-se (780×360: tauler de 334 px).
8. **Tauleta:** el tauler creix fins a 600 px (abans 480), i els números es fan més grans.

## 0.15.4 · 13 de desembre de 2026
Petició d'en Toni: «Copia el format de lligues de blocks (el podium) per tots els jocs de la familia». Les lligues de Veta tenen el mateix format que les de Blocks.

- **Podi:** els tres primers surten en un podi de blocs: or al mig (el més alt, amb corona), plata a l'esquerra i bronze a la dreta. Sobre cada bloc hi ha l'avatar, amb la vora del color del bloc, el nom i els punts.
- **La resta, en una llista ratllada** sota el podi. La teva fila està marcada amb una vora daurada.
- **Empats:** qui té els mateixos punts comparteix lloc (1, 2, 2, 4).
- **Lliga d'exemple:** ara té cinc persones, amb un empat al quart lloc, perquè s'hi vegi el podi i la llista.
- Si en una lliga encara només hi ets tu, surts sol a dalt del podi.

## 0.15.3 · 13 de desembre de 2026
Petició d'en Toni: «segueix revisant el disseny». Hem fet els 9 retocs de la tercera revisió.

**Pantalla de joc**
1. **El tauler fa servir l'espai lliure de debò.** Abans es reservava massa espai per a la resta de la pantalla. En un mòbil petit (360×640), el tauler de 8×8 passa de 260 a 296 px, i tota la pantalla hi cap sense desplaçar-se.
2. **Taulers grans:**
   - Hi ha menys separació entre caselles: 3 px al 8×8 i 4 px al 7×7.
   - Quan hi ha números de tres xifres, la lletra és una mica més petita. Així «800 52 500» ja no es toquen.
3. **El tauler va al mig de l'espai lliure** i les pistes queden a baix. Abans, en mòbils alts quedava un forat d'uns 150 px sota el tauler.
4. **Les pistes ocupen tota l'amplada.** Fan dues columnes o tres, segons si hi ha «Torna a començar».
5. **Normal ja no diu «Et diem quantes sèries hi ha.»:** el comptador «0/10 sèries» ja ho diu. A Expert segueix sortint l'avís, perquè explica que no et diem res.

**Altres pantalles**

6. **Missions:**
   - El text va alineat a l'esquerra.
   - El regal diu «🎁 0 · pistes de regal».
7. **La teva fitxa** mostra els 8 colors. Els que encara no tens surten apagats, amb un cadenat i el número del món on s'obren.
8. **Ajustos:**
   - Ja no hi ha els botons grisos «Continuar amb Apple/Google». Només queda la línia que diu que arribaran amb l'app.
   - Música i Efectes són interruptors.
9. **Nivells:**
   - El text diu «Taulers 5×5 · patrons normals», en lloc de «Mida 5×5 · patrons fins al nivell 2 de 4».
   - Les estrelles que has guanyat són daurades i brillen; les que falten, apagades.

## 0.15.2 · 13 de desembre de 2026

- **El gran tauler del diumenge és més difícil:** ara és de 8×8, té gairebé només patrons difícils i una estrella de 9 a 12 caselles. L'índex de dificultat passa de 36 a 43, per sobre de qualsevol nivell (que arriben a 39). Es genera en uns 0,3 s com a molt.
- **Correcció:** la corba de dificultat de la 0.15.0 només s'havia posat a `engine.js` i no a la còpia del motor que porta `index.html`. Ara `build.js` ha copiat el motor a la pàgina i el joc ja la fa servir.

## 0.15.1 · 13 de desembre de 2026
Petició d'en Toni: «segueix revisant el disseny». Hem fet els 9 retocs de la segona revisió.

**Retocs**
1. **Clip:** «Desa el clip» i «Tanca» ara ocupen tota l'amplada.
2. **Repte rebut:**
   - «Ara no» també ocupa tota l'amplada.
   - Ara surt el temps de qui et repta («Punts per superar · en 1:35»).
3. **Si perds, no surt «Repta algú»:** no té sentit reptar amb una partida perduda o amb 0 punts. Al Sense fi, sí que surt.
4. **Sense fi:** sense rècord, la capçalera ja no diu «0 rècord».
5. **«Totes les regles»** té tres regles noves, en tots tres idiomes:
   - el rècord i la segona oportunitat;
   - els temes i el marc daurat de la ratxa;
   - les lligues i el clip.
6. **Mòbil petit (pantalles de menys de 720 px d'alçada):**
   - L'aparador de la portada és més baix i ja es veu el tauler del dia.
   - El final de partida i el «Com es juga» hi caben sencers; abans, «Menú» i «Totes les regles» quedaven tallats.
7. **«Què t'ha semblat?»:** l'etiqueta llarga ja no va en majúscules.
8. **Lligues:** el «−» es veu igual, però ara és més fàcil de tocar amb el dit (44 px).

**Canvi gran**
9. **«Què hi ha de nou»:** qui ja havia jugat veu les novetats de la 0.14 la primera vegada que torna. Són sis, cadascuna amb el seu dibuix:
   - elogis;
   - NOU RÈCORD;
   - temes i premis;
   - lligues;
   - clip;
   - segona oportunitat.

   Qui juga per primera vegada no la veu, perquè ja té el «Com es juga». També s'obre des d'Ajustos.

## 0.15.0 · 13 de desembre de 2026

La dificultat puja poc a poc, amb les propostes A, B i C de `01_Disseny/dificultat.md`. Els taulers dels nivells canvien; les estrelles guanyades es conserven.
- **Rampa d'entrada (A):** els nivells 4–6 només tenen patrons fàcils i com a molt un esquer. L'índex passa de 15 a 20 i a 24, i no de 15 a 24 de cop.
- **Pujada a poc a poc (B):** del nivell 21 al 300, l'índex puja de 30 a 36,5 en lloc de quedar-se pla.
  - Cada 30 nivells hi ha més patrons difícils i menys de fàcils.
  - El 7×7 entra a poc a poc a partir del món 16.
  - Del 301 al 1000 la pujada continua cada 100 nivells, però ja és molt suau (38–39).
- **Cap del món (C):** el nivell 10 de cada món, des del 2n, és 7×7 i sempre té el patró estrella del mineral.
- `analisi-dificultat.js` mesura els 1000 nivells i, si se li passa un altre motor, el compara.

## 0.14.1 · 13 de desembre de 2026
Petició d'en Toni: que el clip també es pugui desar a l'artifact.
- **«Desa el clip» funciona a l'artifact:** el visor de Claude no deixa baixar fitxers. Ara el joc demana permís per desar-lo i el mòbil o l'ordinador et pregunta si el vols desar. A GitHub Pages es desa com abans.
- A l'artifact no hi ha el botó «Comparteix el clip», perquè el visor no ho permet.
- Si no es pot desar, el joc ho diu: «Aquí no es pot desar: obre el joc al navegador o a l'ordinador». Si ja hi ha una pregunta oberta, diu «Espera un moment i torna-ho a provar».

## 0.14.0 · 13 de desembre de 2026
Petició d'en Toni: «Fes els 15 retocs» de la revisió per unificar Veta amb la resta de la família Anur (Blocks, Sigma, Fibonacci i Mahjong).

**Retocs**
1. **Apòstrofs ’** a tots els textos en català (per exemple, «Envia’l», «l’app», «Què t’ha semblat?»).
2. **Botons en imperatiu:**
   - en castellà: «Guarda», «Edita», «Juega», «Comparte», «Cierra», «Salta», «Copia el resultado», «Empieza de nuevo» i «Envíalo»;
   - en català: «Juga» al repte.
3. **Missions d’avui:** la icona 🎁 ja no trepitja el text de l’explicació.
4. **Totes les finestres són fosques i tenen la llum del món,** com el final, l’àlbum i el «Com es juga». Ho són Ajustos, Nivells, La teva fitxa i «Què t’ha semblat?».
5. **«Com es juga», pas 1:** les etiquetes de les sèries són més grosses i del color de la seva fila.
6. **«Anur Veta»,** com Anur Blocks i Anur Mahjong. Canvia als textos de compartir, als reptes, a l’opinió, al botó «Instal·la» i al nom de l’app.
7. **Accessibilitat:**
   - les caselles del tauler diuen el número i si ja estan trobades;
   - el tauler té una explicació;
   - les vides es diuen amb un número;
   - els botons d’icona (ajustos, àlbum, enrere, ajuda, ‹ ›) tenen nom en els tres idiomes;
   - el missatge de sota el tauler el llegeix el lector de pantalla.

**Canvis grans**

8. **Elogis:** a cada sèrie surt «Molt bé!», «Genial!», «Brutal!», «Increïble!» o «Llegendari!», cada un més gros i d’un altre color, una mica inclinat (com a Blocks). Depèn del grau de la sèrie: la rapidesa, la ratxa, la dificultat i si és la sèrie estrella.
9. **Esclats com a Sigma, segons el grau:**
   - pols i espurnes del color de la sèrie;
   - espurnes de foc i un anell;
   - esclat, pols, trossos i anell;
   - a dalt de tot, un esclat doble, un flaix i un tremolor que s’apaga a poc a poc.

   La vibració també puja amb el grau. El «+N» fa un bot que també creix amb el grau, i agafa els colors de Sigma. Amb «reduir el moviment», no hi ha esclats ni tremolor.
10. **«NOU RÈCORD!» en directe:** quan passes el teu rècord del Sense fi, o el del nivell que jugues, surt el rètol amb espurnes daurades i el marcador es posa daurat. Al Sense fi es manté daurat la resta de la partida.
11. **Temes del tauler i premis de la ratxa:**
    - a Ajustos › Aparença del tauler, quatre temes: Clàssic, Vidre, Neó i Caramel;
    - la ratxa del tauler del dia els obre: Vidre als 3 dies, Neó als 7 i Caramel als 14, i als 30 un marc daurat per a la teva fitxa, que es pot treure;
    - el final de la partida del dia anuncia el premi nou («Premi nou: Vidre!») i ofereix «Posa’l ara»;
    - la targeta del dia diu quin és el premi següent;
    - els premis no es perden si es trenca la ratxa.
12. **Sintonia de Veta:** el motiu re-fa#-la-re, curt i brillant, amb un acord de campanes al final. Sona en resoldre un tauler i en tocar la pantalla d’inici. És la icona sonora del joc; les músiques Pop, Rock i Jazz no canvien.
13. **Clip per compartir** («🎬 Fes un clip», al final de la partida). És un vídeo vertical d’uns 7 segons:
    - s’hi encenen les 6 sèries que han sumat més, amb la paraula de cada jugada;
    - els punts volen com a monedes cap al marcador, cada una amb una nota;
    - el tauler tremola i el fons batega amb la llum del món;
    - al final surten el total gegant, les estrelles i confeti, amb la sintonia;
    - a baix hi ha el teu nom amb l’avatar (i el marc daurat, si el tens) i la data.

    El fitxer es diu `anur-veta-AAAA-MM-DD`. Es pot compartir des del mòbil o desar.
14. **Lligues,** amb el disseny de Fibonacci i els gestos de Mahjong:
    - es veuen des d’una porta nova a la portada, al costat de Nivells i Sense fi;
    - sense lligues, surt «Juga amb la teva gent», «Crea una lliga» i una lliga d’exemple: «Així es veu una lliga», amb la Marta, en Jordi, tu i en Pere;
    - **toca** una lliga per triar-la;
    - **mantén-la premuda i mou-la** per canviar-ne l’ordre («Ordre desat»);
    - **mantén-la i deixa-la anar** perquè surti el «−», que demana confirmació: «Segur que vols esborrar la lliga?» › «Esborra»;
    - amb el teclat: Alt + fletxes per ordenar i Supr per treure;
    - cada lliga té les pestanyes Avui, Setmana i Sempre, i «Convida a la lliga».

    Al prototip no hi ha servidor: la lliga compta el teu tauler del dia, i les lligues amb la gent que convidis arribaran amb l’app.
15. **Segona oportunitat al Sense fi:** quan et quedes sense vides, pots continuar amb una vida més, un cop per partida. A l’app anirà amb un anunci o amb Plus; al prototip és gratis. No n’hi ha ni al tauler del dia ni als reptes.

## 0.13.0 · 13 de desembre de 2026
Petició d'en Toni: «fes el 1, 2 i 3»: provar-lo amb gent, més contingut i que funcioni com una app.
- **«Què t'ha semblat?»** (a la portada, a sota, i a Ajustos): tres preguntes.
  - T'enganxa? 😍 🙂 😐
  - Què t'agrada més? Tria entre set opcions.
  - Què canviaries? Text lliure.

  A sota es veu el que s'enviarà: la versió, el nivell, els patrons, els taulers del dia i el rècord del Sense fi. «Envia-ho» obre la finestra de compartir del mòbil (WhatsApp, correu…) o ho copia. El joc no envia res sol.
- **9 patrons nous** (31 en total):
  - de 20, de 50 i de 100 en 100 (per començar);
  - de 12 en 12, de 15 en 15 i xifres repetides 111 · 222 · 333 (salts);
  - triples 1 · 3 · 9 · 27 (que creixen);
  - factorials 1 · 2 · 6 · 24 i rectangulars 2 · 6 · 12 · 20 (especials).

  Cada un té nom, exemple i curiositat en tres idiomes.
- **Cada món té el seu patró estrella,** que hi surt com a sèrie estrella tres de cada quatre vegades: Ametista quadrats, Turquesa Fibonacci, Or potències de 2, Maragda triples, Rodocrosita primers, Lapislàtzuli triangulars, Jaspi cubs i Fluorita capicues. Es veu a la portada («Ametista · ★ Quadrats»).
- **Gran tauler del diumenge:** només surt els diumenges. És un tauler de 7×7 amb tots els patrons, que puntua el doble i dona 🎁 +2 pistes de regal la primera vegada. Es pot reptar algú amb aquest tauler.
- **Com una app:**
  - s'instal·la a la pantalla d'inici (a Android, amb el botó «Instal·la AnurVeta» d'Ajustos; a l'iPhone, Ajustos explica com fer-ho);
  - funciona sense connexió, gràcies a un treballador fora de línia (`sw.js`) que busca primer la versió nova i, si no hi ha xarxa, fa servir la desada.
- Atenció: amb els patrons nous canvien els taulers de tots els nivells i el tauler del dia d'avui. Les estrelles que ja tenies es conserven.

## 0.12.1 · 13 de desembre de 2026
Petició d'en Toni: el jazz, per defecte. Qui no havia triat cap estil també passa al jazz; qui n'havia triat un el conserva.

## 0.12.0 · 13 de desembre de 2026
Petició d'en Toni: «La música és massa tranquil·la, fes-la més alegre», i després «o millor fes tres tipus: pop, rock i jazz».
- **Tres estils per triar a Ajustos › Música i so,** tots alegres i en re major, i oberts pel motiu de Veta (re-fa#-la-re):
  - **Pop** (per defecte, 118 per minut);
  - **Rock** (136 per minut, amb guitarra distorsionada);
  - **Jazz** (swing a 140 per minut, amb contrabaix que camina i vibràfon).
- L'estil sona a tot el joc: més fluix a la portada, sencer a la partida, i al Sense fi més ràpid a cada tauler.
- Els efectes passen a la pentatònica de re major, perquè lliguin amb la música.
- Fora els tres temes de la 0.11 (Geoda, Veta i Filó).

## 0.11.0 · 13 de desembre de 2026
Petició d'en Toni: música i sons propis. Detalls a `04_Art_i_So/so.md`.
- **Tres músiques originals,** totes en re dòric i obertes pel motiu de Veta (re-fa-la-do, una sèrie que puja a salts iguals):
  - **Geoda** (portada, 76 per minut, tranquil·la);
  - **Veta** (nivells, tauler del dia i reptes, 96 per minut);
  - **Filó** (Sense fi: 112 per minut i 2 més a cada tauler, fins a 132).
- Entre pantalles, la música canvia amb una fosa. A la targeta del final baixa, i quan surts de l'app s'atura.
- **Efectes nous, de la mateixa família:**
  - vidre que puja a cada casella;
  - campanes en trobar una sèrie;
  - pedra quan t'equivoques;
  - la pedra s'esquerda quan perds una vida;
  - tres campanes que baixen quan perds.

  Tot va en la pentatònica de re menor, que sona bé a sobre de la música.
- **Ajustos:** «Música: sí/no» i «Efectes: sí/no», per separat.

## 0.10.1 · 13 de desembre de 2026
Decisió d'en Toni (D8): reptar és d'ANUR Plus, i acceptar és gratis. «Repta algú» i «Torna-li el repte» porten l'etiqueta PLUS. Com que al prototip no hi ha Plus, funcionen per a tothom per poder-ho provar. D9, D10 i D11, d'acord amb la proposta.

## 0.10.0 · 13 de desembre de 2026
Petició d'en Toni: el disseny del compte i dels reptes (`01_Disseny/compte-i-reptes.md`). Aquesta versió és la fase A, sense servidor.
- **La teva fitxa:** nom (16 lletres com a màxim) i avatar en forma de bloc del tauler, amb la inicial o un número de l'1 al 99, i el color d'un dels mons on has arribat. Es demana el primer cop que reptes algú («Ara no» posa «Jugador»). Es canvia a Ajustos › La teva fitxa.
- **Ajustos › El teu compte:** «El progrés es desa només en aquest mòbil» i els botons d'Apple i Google, apagats, fins que arribi l'app.
- **«Repta algú»** a la targeta del final (nivell, tauler del dia i Sense fi). Comparteix un text amb la puntuació i un enllaç que porta el repte a dins: el mateix tauler, el mateix mode i la puntuació a superar.
- **Rebre un repte:** en obrir l'enllaç surt la targeta «Lidia et repta», amb els punts a superar i «Jugar». Durant la partida, una línia diu «Repte de Lidia: supera 1.500» i es posa verda quan la superes. Al final, «Has guanyat el repte de Lidia!», «Lidia guanya per N punts» o «Empat exacte!», i «Torna-li el repte».
- Només compta el primer intent. Un repte de nivell no t'avança els nivells, i el tauler del dia d'un altre dia no compta per a la ratxa.
- Si obres un repte teu: «Aquest repte és teu. Envia'l a algú.» Si l'enllaç està malmès: «Aquest enllaç de repte no funciona.»

## 0.9.0 · 13 de desembre de 2026
Petició d'en Toni: fer el joc més addictiu, amb les sis idees en l'ordre proposat.
1. **Ratxa:** si trobes sèries seguides (menys de 15 s entre una i l'altra), surt la pastilla «Ratxa ×N» amb una barra que es buida, i el tauler brilla més a cada pas. Cada sèrie de la ratxa puntua un 10% més, fins a un 50%. L'acord final puja de to amb la ratxa. Una errada la trenca, i si passen els 15 s surt «Ratxa trencada».
2. **Sense fi:** botó nou a la portada, al costat de «Nivells», amb el rècord. Són taulers seguits amb les mateixes 3 vides, cada vegada una mica més difícils; cada 3 taulers recuperes una vida. Al final hi ha el nombre de taulers, el temps i el rècord, i «Torna-hi».
3. **Missions d'avui:** tres missions cada dia, triades per la data (per exemple: troba 10 sèries, fes una ratxa de ×3, acaba un tauler sense perdre cap vida). Cada missió feta dona una **pista de regal**, que no resta cap estrella, i fer-les totes en dona una més. Hi ha una targeta a la portada amb el progrés i una finestra amb la llista.
4. **Cromo nou:** la primera vegada que trobes un patró, la partida s'atura (el crono també), el cromo es gira amb un so propi i en mostra els números i el nom. Es tanca tocant-lo o sol als 4 s. Si n'hi ha més d'un, surten un darrere l'altre.
5. **«Gairebé»:** el final et diu què et faltava. Per exemple: «Només et faltava 1 sèrie!», «Et falten 120 punts per al teu rècord», «Rècord nou en aquest nivell!», «Has igualat el teu rècord!», «T'has salvat amb l'última vida!», «Et falten 2 ★ per completar el món 1». Al Sense fi diu els punts o els taulers que et falten per al rècord.
6. **Protecció de la ratxa del dia:** un cop per setmana, si un dia no jugues el tauler del dia, la ratxa no es perd. A la targeta del tauler del dia surt un 🛡 quan la tens disponible.
- «Totes les regles» explica la ratxa, les missions i la protecció.

## 0.8.0 · 13 de desembre de 2026
Petició d'en Toni: el botó «Com es juga» igual que a Blocks, i el «Com es juga» interactiu.
- **Botó «Com es juga» de la portada com el de Blocks:** una pastilla amb un cercle de «play» del color del món.
- **Cada pas és interactiu, com a Blocks:** primer es juga sol («Mira com es fa…») i després et toca a tu, amb una pastilla «Ara tu: …» sobre el títol.
  1. Arrossega el dit per qualsevol sèrie del tauler.
  2. Fes el camí 5 10 15 20 25 (diagonal i girant).
  3. Troba les dues sèries de veritat; si marques l'esquer 4 6 8 10, es posa vermell i perds una vida.
  4. Marca la sèrie estrella (surt el ×2).
  5. Troba una sèrie mentre corre el crono de debò: el multiplicador que surt és el que hauries tingut.
  6. Toca «Tipus» o «Inici» i mira com s'apaga una estrella.
- Si ho fas bé: «Molt bé! Ja pots passar al següent.», amb so, i el botó «Següent» batega. Si no: «Gairebé! Torna-ho a provar.» (o el missatge de l'esquer), i torna a la consigna.
- Si no toques res en 6 segons, un dit fantasma t'ensenya el camí sense marcar res. Tocar el tauler mentre es juga sol para la demostració i et dona el torn.
- Punts de progrés com els de Blocks, i el número de pas en un bloc al costat del tauler. Lliscar per canviar de pantalla funciona fora del tauler petit, perquè el tauler és per jugar.

## 0.7.1 · 13 de desembre de 2026
Petició d'en Toni: revisar l'àlbum, que no li agradava (era clar mentre la resta és fosca, un mur de text, i no s'hi veia cap número).
- **Àlbum fosc com la resta del joc**, amb la llum del món, el recompte en gran (9 / 22) i una barra que s'omple.
- **Cromos per dificultat:** «Per començar», «Salts», «Que creixen» i «Especials», cadascun amb el seu color i quants n'has trobat (3 de 5).
- **Cada cromo mostra la sèrie en blocs** (1 2 3 4, 2 3 5 8…) i el nom; els tapats són blocs grisos i «?». Els que acabes de trobar duen l'etiqueta «Nou».
- **Fitxa de cada patró:** en tocar un cromo, els números surten en blocs grossos, amb la dificultat, el nom i la curiositat; amb ‹ › passes al següent. Dels tapats diu a quina dificultat surten.

## 0.7.0 · 13 de desembre de 2026
Petició d'en Toni: revisar el «Com es juga» i fer-lo visual, amb pantalles que et vagin guiant.
- **Sis pantalles guiades**, cadascuna amb un tauler petit que es juga sol i un dit que arrossega:
  1. *Troba les sèries amagades:* quatre sèries s'encenen d'una en una amb el seu nom (de 3 en 3, dobles, quadrats, primers).
  2. *Arrossega el dit:* un camí que va en diagonal i gira (5 10 15 20 25).
  3. *Compte amb els esquers:* el dit marca 4 6 8 10, es posa vermell i es perd una vida; després surten les dues sèries de veritat (2 4 6 8 i 25 20 15 10).
  4. *La sèrie estrella:* 1 1 2 3 5 creua el tauler, daurada i amb un ×2.
  5. *Com més ràpid, més punts:* el crono corre i el multiplicador baixa de ×3 a ×1.
  6. *Si t'encalles, pistes:* «Tipus» i «Inici», i cada pista apaga una estrella.
- Barra de progrés a dalt, «Salta», fletxa enrere i botó gros «Següent ›»; a l'última, «A jugar!» (des de la portada, comença el nivell). També es passa lliscant el dit o amb les fletxes del teclat.
- «Totes les regles» encara mostra la llista sencera.
- **La primera vegada que s'obre el joc**, el «Com es juga» surt sol després de la pantalla d'inici.
- En català, castellà i anglès. Amb «reduir el moviment» activat, cada pantalla es mostra ja resolta, sense animació.

## 0.6.2 · 13 de desembre de 2026
Petició d'en Toni: posar la icona també a la pantalla d'inici del joc.
- A la portada, a dalt a la dreta, hi ha la icona del joc (un quadrat arrodonit com al mòbil) en lloc de l'emblema; tocar-la obre l'Àlbum, com abans.

## 0.6.1 · 13 de desembre de 2026
Petició d'en Toni: posar la icona al joc.
- **Icona del joc** (la X de la família i la veta ametista sobre negre) a la pestanya del navegador i a la pantalla d'inici del mòbil quan s'hi afegeix el joc (iPhone i Android).
- Carpeta `icona/` amb les mides 32, 180, 192 i 512, i `manifest.webmanifest`; surten de `04_Art_i_So/marca/icona/icon_1024.png`.

## 0.6.0 · 12 de desembre de 2026
Petició d'en Toni: seguir la línia visual d'Anur Blocks perquè es vegi que són de la mateixa família.
- **Un color per món** (els mateixos tons que els mons de Blocks, amb nom de mineral): ametista, turquesa, or, maragda, rodocrosita, lapislàtzuli, jaspi i fluorita, i es repeteixen. El tauler del dia és verd, com a Blocks.
- **Portada com la de Blocks:** blocs de números que suren al fons; aparador fosc amb la llum del món, on el tauler del nivell 1 es resol sol; botó «Juga» gros amb el nivell en un bloc, el món, la barra d'estrelles del món i el mode; dues targetes (Tauler del dia amb calendari i ratxa, Àlbum amb el recompte); ajustos (mode, idioma, so) darrere la roda dentada.
- **Partida sempre fosca** amb la llum del món: capçalera amb el nivell i el món, punts en gran, barra de sèries amb estrelles, vides i crono en pastilles, i les pistes en una safata a baix.
- **Caselles = blocs amb relleu**, números en Fraunces (la serif de Blocks) i el tauler emmarcat amb el color del món.
- **Final:** targeta fosca amb la llum del món, estrelles que salten d'una en una, puntuació que compta, tres rajoles (bonus, temps, vides; o sèries, temps i pistes si perds), botó gros «Nivell 15 ›» i fila Torna-hi · Menú.
- **Mapa de nivells** amb capçalera del color del món i nivells com a blocs (el que toca fa un salt, els que no has arribat són grisos); **àlbum** amb cromos i els tapats ratllats amb «?».
- Tipografia: Schibsted Grotesk per al text i Fraunces 900 per als títols i els números, com a Blocks.

## 0.5.0 · 11 de desembre de 2026
Petició d'en Toni: pantalla d'inici i joc amb el traç, la marca i un color diferent.
- **Color del joc: ametista** (`#B58CF0` sobre fosc, `#6B3FB8` sobre clar), en lloc del turquesa, que s'assemblava massa al jade de Mahjong i al blau de Delta. La pedra del fons i les caselles tenen un punt violeta.
- **Pantalla d'inici** negra com les de la família: la X, VETA en blanc, ANUR en ametista i l'emblema. Dura 2 s amb 0,8 s de fosa; tocar-la la salta.
- **Emblema, la veta:** quatre punts units per un camí que va en diagonal, recte i en diagonal, de traç fi amb extrems rodons (com el Σ de Sigma).
- **Inici:** capçalera de la família (emblema a l'esquerra, que obre l'Àlbum; VETA i ANUR al centre; ajuda a la dreta). La sèrie d'exemple va en ametista i el segell del peu és la X de veritat.
- **Joc:** el rètol, el camí que dibuixes, la selecció i els botons, en ametista; icones de traç fi. Els minerals de les sèries trobades ja no inclouen violetes.
- Marca: `04_Art_i_So/marca/marca.js` fa també l'emblema, el segell i `icona/icona.svg`.
- Correcció: començar un tauler esborra un arrossegament que hagués quedat a mitges.

## 0.4.0 · 11 de desembre de 2026
Peticions d'en Toni.
- **Marca:** VETA i ANUR amb les lletres de traç fi de la família (les de Mahjong); V, E i T noves amb la mateixa geometria. Generador a `04_Art_i_So/marca/marca.js`.
- **Crono** a la vista; només corre mentre el tauler és a la pantalla.
- **Puntuació = valor de la sèrie × rapidesa:** ×3 si trobes la sèrie en menys de 8 s des de l'anterior, fins a ×1 als 45 s. Substitueix el combo.
- **3 vides:** marcar una cosa que no és cap sèrie, o un esquer, costa una vida; els camins de menys de 4, les sèries repetides i les pistes no en costen. Sense vides, el tauler s'acaba («Torna-hi» als nivells; el diari no es pot repetir i es comparteix amb ✖).
- En acabar, +100 per vida que queda. El resultat per compartir porta el temps i les vides.
- Al tauler del dia ja no hi ha «Torna a començar».
- Correcció: els botons amagats del final de partida ara s'amaguen de veritat.

## 0.3.0 · 11 de desembre de 2026
Decisions d'en Toni.
- **Nom: AnurVeta.**
- **Mínim 4 números per sèrie.**
- **Camins lliures des del primer nivell:** de cada casella a qualsevol veïna, també en diagonal, canviant de direcció. Dues diagonals no es poden creuar en X.
- **Trossos:** marcar 4 o més seguits d'una sèrie també val i puntua només les caselles marcades. Els costats que en sobren amb 4 o més continuen amagats; els de menys de 4 s'encenen sols, apagats i sense punts.
- **Començament més interessant:** els nivells 1–3 ja tenen diagonals, girs, salts i fins a 1 esquer; des del nivell 4, 6×6 amb els patrons famosos i 1–3 esquers; tots els patrons des del món 3.
- **Segon solucionador independent** (`verify-unique.js`) i prova de solució única a `test-engine.js`: 40 nivells i 10 diaris verificats, tots amb una sola solució.
- Regles i textos nous en ca/es/en; emoji 🔸 per als trossos al resultat per compartir.

## 0.2.0 · 11 de desembre de 2026
Més difícil (en Toni: «ho trobo massa fàcil»).
- **Camins torts:** límit de sèries rectes per tauler i camins que prefereixen girar; l'estrella serpenteja i és 1–2 caselles més llarga.
- **Camuflatge:** tots els números surten d'una mateixa franja, perquè les sèries es barregin.
- **Esquers des del món 1** (1–2) fins a 4–6 al final; el diari en té 2–4.
- **Corba més curta:** només 3 nivells d'aprenentatge en 5×5; patrons de nivell 2 des del nivell 4, de nivell 3 des del món 3 i tots des del món 7; 7×7 des del món 31 i diagonals des del 51.
- **Expert** ja no diu «vas bé» ni «és un esquer».
- Correccions: «vas bé, continua» ja no trenca el combo (com diu el disseny); el número gegant d'una partida ja no reapareix en començar-ne una altra; el generador ja no falla si tots els passos possibles són desfavorables.

## 0.1.0 · 11 de desembre de 2026
Primer prototip jugable.
- **Motor** (`engine.js`): biblioteca de 22 patrons en 4 nivells; generador procedural (camí estrella d'una vora a l'altra + camins que omplen la resta); solucionador que enumera les sèries vàlides i comprova per cobertura exacta que la solució és única; comptador d'esquers; sostre de reconeixement per als patrons difícils.
- **Regles:** mínim 3 números; les sèries són senceres (dues sèries no es poden fusionar); diagonals a partir del món 61, sense creuaments.
- **Joc:** arrossegar per marcar, respostes «sèrie», «continua», «esquer» i «no és sèrie»; modes Fàcil, Normal i Expert; pistes «Tipus» i «Inici» que resten estrelles; puntuació amb combo i multiplicador de mode.
- **Efectes estil Sigma:** il·luminació en cadena amb notes, partícules, número gegant, compte en directe, tremolor i vibració per a la sèrie estrella; sons sintetitzats.
- **Retenció:** tauler del dia igual per a tothom (llavor = data, mode Normal), ratxa, resultat per compartir amb emojis sense desvelar la solució; 1000 nivells en 100 móns (tots oberts al prototip); àlbum de patrons amb curiositats.
- **Idiomes:** català, castellà i anglès.
- **Proves:** `node test-engine.js` (classificador, cobertura, validesa, determinisme). Els 1000 nivells i 60 diaris es generen sense fallades.
- Publicat com a artifact privat: https://claude.ai/artifact/HBfE5PArin51sAKLds1xtt
