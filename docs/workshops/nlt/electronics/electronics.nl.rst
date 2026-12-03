Elektronica
########################

Inleiding
-----------------

.. admonition:: Voorkennis
   :class: margin

   Vind je het concept elektriciteit nog vaag? Lees dit dan even door:   :doc:`Elektrische schakelingen, hoe zat het ook alweer? <HoeZatHetOokalweer>`

Om een robot te maken hoef je niet per se een slimme chip in de robot te stoppen. Door enkel de juiste onderdelen samen te voegen kan je al een robot maken die rond kan rijden. Kijk bijvoorbeeld naar een Braitenbergvoertuig. Een voorbeeld van zo'n voertuig is hieronder te zien.

.. figure:: _media/BraitenbergMIRTE.png
    :alt: Mirte lite
    :width: 300
    :align: center

    Een Braitenbergvoertuig genaamd MIRTE Lite met twee lichtsensoren

Bij deze robot zitten twee lichtsensoren op de voorkant die een signaal naar de motoren sturen als ze een zwarte lijn onder zich detecteren. Dit doen ze door een klein infraroodlampje naar beneden te richten en te meten hoeveel licht er vanaf de vloer naar de sensor wordt teruggekaatst. Een zwarte lijn weerkaatst veel minder licht dan een normale vloer. De motoren van de wielen gaan aan de hand van deze signalen aan of uit. Als de lijn bij de linkersensor van de robot zit, zal de linkermotor stoppen met draaien. En andersom, als de lijn bij de rechtersensor zit, zal de rechtermotor stoppen met draaien. Het andere wiel blijft doorrijden tot de lijn weer onder de sensor weg is en midden onder de robot zit. De robot zal hierdoor op de lijn blijven. Als de lijn in het midden zit rijden beide wielen gewoon. Zo kan de robot dus een lijn volgen, en dat zonder computer of programmeercode! 
 
Dit laat zien dat elektrische schakelingen een krachtig middel zijn om allerlei taken te vervullen. In dit hoofdstuk gaan we kijken naar de onderdelen die je nodig hebt om een robot te maken, en hoe deze onderdelen werken. De belangrijkste les die je in dit hoofdstuk leert is de volgende: elk elektrisch apparaat is in de kern gemaakt van veel simpele bouwstenen die op de juiste manier zijn samengevoegd. Zodra je onderdelen zoals een stroomdraad, een schakelaar, een batterij, een weerstandje en een transistor kent kan je al een gigantisch deel van een elektronisch apparaat snappen!

In de komende paragrafen gaan we kijken naar veelvoorkomende onderdelen. Voor dit hoofdstuk is het erg handig wat voorkennis te hebben van elektriciteit. Komen de termen spanning (V), stroomsterkte (A), lading, schakelaars en weerstanden je niet helemaal bekend voor? Of kan je wel een opfrisser gebruiken? Lees dan vooral deze pagina: :doc:`Elektrische schakelingen, hoe zat het ook alweer? <HoeZatHetOokalweer>`! 

Transistors
-------------------

Bij natuurkunde heb je geleerd over allerlei elektrische onderdelen, waaronder de schakelaar. Uiteraard is het heel handig om een schakelaar te hebben die de stroom kan afkappen. In het voorbeeld van de inleiding met het Braitenbergvoertuig moest de stroom naar de motoren soms uitgeschakeld worden door een signaal van de lichtsensoren. Het is niet handig als een mens dat signaal in de gaten moet houden en handmatig de stroom aan en uit moet schakelen voor de motoren. Gelukkig is er een manier gevonden om de schakelaar te bedienen met een elektrisch signaal! Dit wordt namelijk met een transistor gedaan. Transistors staan bekend als een van de beste uitvindingen van de afgelopen 100 jaar. En niet voor niets: het is een van de meest gebruikte onderdelen in het hedendaagse leven. Jouw smartphone alleen al heeft tientallen miljarden transistors! 

Een transistor heeft drie aansluitingen. De eerste is het bedieningssignaal. Dit signaal neemt de taak over van de mens bij een schakelaar. Het bepaalt of er stroom mag lopen tussen de twee andere aansluitingen. Deze twee zijn de draad die stroom levert en de uitgangsdraad. In de figuur hieronder is een transistor te zien. Hier komt vanaf boven het bedieningssignaal. Wanneer er een spanning of stroming op deze draad staat komt er een verbinding tussen de stroomdraad en de uitgang (linkerdraad en rechterdraad in de figuur) en kan de stroom gaan lopen. Dit kan dus gebruikt worden om de stroming door deze draad aan of uit te zetten. Dit is dus hoe het Braitenbergvoertuig in de inleiding werkt: de lichtsensoren sturen een signaal naar transistors die dan de stroom naar de motoren aan of uit zetten.


.. figure:: _media/Transistor.png
    :alt: Een transistor
    :width: 400
    :align: center

    Een transistor

Je hebt twee belangrijke types transistors: een bipolaire transistor (BJT) en een veldeffecttransistor (FET). Het verschil tussen deze twee is wat voor bedieningssignaal ze nodig hebben. Een BJT werkt met een stroomsignaal, terwijl een FET werkt met een spanningssignaal. In dit hoofdstuk gaan we vooral werken met FETs. Dit betekent dat als er spanning wordt gezet op de bedieningsdraad, de stroom door de transistor kan gaan lopen. Als er geen spanning op de bedieningsdraad staat, kan er geen stroom door de transistor lopen.



Binaire getallen
-------------------------
Je hebt misschien al eens gehoord dat computers werken met binaire getallen (of bits en bytes). Dat betekent dat ze elk getal opslaan als een combinatie van eenen en nullen. Door meerdere van deze cijfers naast elkaar te zetten kunnen we grote getallen opschrijven! Het lijkt eigenlijk best wel op onze gebruikelijke manier van getallen schrijven, behalve dat wij naast de 1 en 0 ook de cijfers van 2 tot en met 9 gebruiken. Dit heet talstelsel 10. Wanneer je enkel de cijfers 0 en 1 gebruikt heet het talstelsel 2 (ook wel binaire getallen of base 2 genoemd). Een binair cijfer wordt een bit genoemd. 8 bits samen worden een byte genoemd. Een bit is dus 1 of 0, en een byte zou bijvoorbeeld 10110100 kunnen zijn.

Computers slaan bits op met behulp van transistors. Wanneer er een stroom door de transistor kan lopen noemen we dat een 1, en wanneer er geen stroom kan lopen noemen we dat een 0. Meerdere transistoren bij elkaar kunnen een getal bestaande uit meerdere bits opslaan.

In het blok hieronder zie je hoe een bepaalde hoeveelheid geschreven kan worden op meerdere manieren. Wij gebruiken dus talstelsel (base) 10, maar je kan ook talstelsel 2 of bijvoorbeeld Romeinse cijfers gebruiken. Je hebt dus meerdere manieren om hetzelfde getal te schrijven. Het talstelsel bepaalt alleen maar hoe je een bepaalde hoeveelheid opschrijft, niet hoeveel je van iets hebt.

|

.. diagram:: BitCounter

|

In het blok hierboven zie je dat elk cijfer in de talstelsels een geel bolletje in de linkerbovenhoek heeft. Dit hebben we erbij gezet om het makkelijk te maken om te zien hoeveel elk cijfer waard is. De base kan je ook aangeven door het in de rechteronderhoek van een getal te zetten, zoals :math:`43_{10}` en :math:`101_{2}`. Dit hoeft niet met elk getal, maar is soms handig om aan te geven in welk stelsel je werkt. We noemen in het vervolg het minst significante cijfer (het meest rechtse cijfer) het nulde cijfer, het cijfer links daarvan het eerste cijfer, enzovoort. Bij base 10 is het nulde vak 1 waard en elk vak daar links van steeds 10 keer meer. 

Kijk bijvoorbeeld naar :math:`342_{10}`. Het nulde cijfer voegt :math:`2 \cdot 10^0 = 2 \cdot 1 = 2_{10}` aan het totaal toe. Het eerste cijfer (de 4) voegt :math:`4 \cdot 10^1 = 4_{10}` toe aan het totaal. Op dezelfde manier voegt het tweede cijfer :math:`3 \cdot 10^2 = 300_{10}` aan het totaal toe. Merk op dat we het nulde vak het nulde heet omdat de waarde gelijk is aan 10 tot de macht nul. De waarde van het eerste vak komt overeen met tien tot de macht één, enzovoort. In het vervolg schrijven we in de gele bolletjes niet meer de machten, maar schrijven we het getal gewoon uit. Dit leest wat makkelijker. :math:`2^3` wordt dus bijvoorbeeld :math:`8`.

Bij binaire getallen is het nulde cijfer ook 1 waard. Elk cijfer links daarvan is echter steeds 2 keer zoveel waard in plaats van 10. Kijk bijvoorbeeld naar :math:`1101_{2}`: het nulde cijfer voegt :math:`1 \cdot 2^0 = 1 \cdot 1 = 1` toe aan het totaal. Het eerste cijfer links daarvan voegt :math:`1 \cdot 2^1 = 2` toe aan het totaal. Het tweede cijfer voegt :math:`0 \cdot 2^2 = 0` toe aan het totaal. Het derde cijfer voegt :math:`1 \cdot 2^3 = 8` toe aan het totaal. 1 + 2 + 0 + 8 = 11 dus :math:`1101_{2}` in base 10 is 11.

Bij Romeinse getallen heb je geen gele bolletjes, want het is helemaal geen plaatsgebonden stelsel. De positie van een "X" of "I" betekent alleen iets relatief aan de andere cijfertjes in het getal. Een "X" voor een "I" betekent bijvoorbeeld dat je 10 en 1 optelt, terwijl een "X" achter een "I" betekent dat je de 1 van de 10 aftrekt. Romeinse getallen hebben ook geen 0. Dit is immers alleen nodig bij ons om een bepaalde plek leeg te laten, maar bij Romeinse getallen is dat dus helemaal niet nodig. Je hoeft dus niet een stelsel zoals base 10 of 2 te gebruiken, maar het maakt de integratie met elektronica wel een stuk makkelijker. Elke transistor komt simpelweg overeen met 1 bit.

In het blok hieronder kan je zelf een binair getal maken door op de bits te klikken. Probeer eens om het binaire getal :math:`0101_{2}` te maken. Welke hoeveelheid is dat in base 10? Je kan ook proberen om het binaire getal :math:`1111_{2}` te maken, dat is het grootste getal dat je met 4 bits kan krijgen.

|

.. diagram:: BitFlipper

|

**TODO opdrachten per hoofdstuk tellen, deze dus bijv 5.1 tm 5.4 maken ofzo**

.. admonition:: Opdracht 1
    :class: tip

    Probeer de getallen 0 tot en met 15 in het blok hierboven te maken.

.. admonition:: Opdracht 2
    :class: tip

    Schrijf de volgende getallen met de hand uit in base 2: 0, 1, 2, 3, 5, 6, 11 en 16.


.. admonition:: Opdracht 3
    :class: tip

    Waarom is 15 het hoogste getal wat je kan maken met 4 bits? Wat is het hoogste getal dat je zou kunnen schrijven met 5 bits?

.. admonition:: Opdracht 4
    :class: tip

    Hoeveel bits heb je nodig om het getal :math:`72_{10}` in base 2 op te schrijven?
   

Binair optellen
-------------------------

Binaire getallen optellen is niet moeilijker dan getallen in base 10. We gaan kort kijken naar de manier die je op de basisschool geleerd hebt om getallen op te tellen, en passen die dan toe op binaire getallen. Onthoud voor het volgende deel dat het meest rechtse cijfer het nulde cijfer genoemd wordt, het cijfer links daarvan het eerste, enzovoort.

Wanneer je bijvoorbeeld de getallen :math:`17_{10}` en :math:`29_{10}` wil optellen (in base 10) kan je eerst met de nulde getallen berekenen dat :math:`7 + 9` gelijk is aan 16. Je schrijft de 6 op als nulde cijfer van het antwoord en onthoudt de 1. Om het eerste cijfer uit te rekenen doe je :math:`1 + 2 \text{(van 17 en 29)} + 1 \text{(die je onthield)} = 4`. Je schrijft de 4 op als eerste cijfer en je hebt het antwoord: 46. Dit herken je waarschijnlijk wel. In het blok hieronder kan je nog een keer kijken hoe de stappen eruit zien voor bijvoorbeeld :math:`517_{10} + 845_{10}`. Hierbij zijn de getallen geschreven in de groene en rode rijen en word een 1 die moet worden onthouden in de grijze rij gezet.


|

.. diagram:: BitAdditionStepsBase10Copy

|

Zoals hierboven gezegd, kan optellen bij binaire getallen met exact dezelfde stappen gedaan worden. Kijk bevoorbeeld naar :math:`2_{10}` + :math:`3_{10}` in base 2. De getallen schrijf je respectievelijk als :math:`10_{2}` en :math:`11_{2}` in base 2.  Eerst tellen we de nulde cijfers op: :math:`0 + 1 = 1_{2}`. We schrijven de 1 op als nulde cijfer van het antwoord. Vervolgens tellen we de eerste cijfers op: :math:`1 + 1 = 10_{2}`. We schrijven de 0 op als eerste cijfer van het antwoord en onthouden de 1. Omdat er geen tweede cijfers zijn, schrijven we de 1 die we onthouden hebben op als tweede cijfer van het antwoord. Het antwoord is dus :math:`101_{2}`, wat gelijk is aan :math:`5_{10}`. In het blok hieronder kan je nog een keer kijken hoe de stappen eruit zien voor bijvoorbeeld :math:`110_{2} + 111_{2}`.

|

.. diagram:: BitAdditionSteps

|


In de komende opdrachten gaan we oefenen met het omschrijven van getallen tussen base 2 en base 10, en het optellen van binaire getallen.

.. admonition:: Opdracht 5
    :class: tip

    Reken de som van :math:`10_{2}` en :math:`111_{2}` uit in base 2. Volg voor deze vraag dezelfde stappen als in het blok hierboven.
   
.. admonition:: Opdracht 6
    :class: tip

    Zet de getallen :math:`10_{2}` en :math:`111_{2}` om naar base 10.

.. admonition:: Opdracht 7
    :class: tip

    Tel de getallen van je antwoord bij opdracht 6 bij elkaar op en zet het antwoord weer om naar base 2. Is het antwoord hetzelfde als bij opdracht 5?

.. admonition:: Opdracht 8
    :class: tip

    Reken de som van :math:`1011_{2}` en :math:`1001_{2}` uit in base 2 en zet het om antwoord om naar base 10.



Logica
-----------------------------------------

Je snapt nu hoe je binaire getallen kan optellen en hoe een computer binaire getallen kan opslaan. Maar hoe kan een computer nu zelfstandig de denkstappen maken om twee binaire getallen op te tellen? Daarvoor gebruik je logische poorten (*logic gates*).  Dit zijn componenten die een simpele logische denkstap kunnen uitvoeren. We gaan eerst kijken naar wat een logische poort precies doet, en later kijken hoe we ze kunnen bouwen als elektrische schakeling.

Logische poorten werken niet direct met getallen, maar met beweringen. Deze beweringen kunnen "waar" of "onwaar" zijn. Een poort krijgt meestal 1 of 2 waardes van beweringen binnen en geeft een waarde terug als antwoord. Zo'n poort kan je bijvoorbeeld vertellen of de bewering "Bewering A is niet waar" klopt. Deze poorten worden vaak gebruikt om denkstappen uit te voeren met binaire cijfers. Dan is 1 gelijk aan "waar" en 0 gelijk aan "onwaar".

|

**De NIET-poort en waarheidstabellen**

De poort die deze bewering ("Bewering A is niet waar") naloopt heet de NIET-poort. Deze poort krijgt een waarde van een bewering "A" binnen ("waar" of "onwaar") en geeft het tegenovergestelde terug. Je noteert het gebruik van een NIET-poort met het Engelse woord voor "niet" als B = NOT A. Je leest het dus als "B is waar als A niet waar is, en andersom".

Om het gedrag van zo'n poort weer te geven, worden waarheidstabellen gebruikt. Dit zijn tabellen die voor elke mogelijke input van de poort de resulterende output laten zien. Deze waardes staan dan samen op een rij (horizontaal). In een waarheidstabel staan op elke rij dus waardes die allemaal tegelijk kunnen voorkomen. Je komt dus nooit een rij tegen waar een bewering genaamd A "waar" is en de bewering "A is niet waar" ook waar is, aangezien deze nooit tegelijk waar kunnen zijn! De waarheidstabel van de NIET-poort is als volgt:

| A is de originele bewering.
| B is de bewering "A is niet waar".

============= =================
NIET-poort: B = NOT A
-------------------------------
A (in)        B (uit)
============= =================
Onwaar        Waar      
Waar          Onwaar
============= =================

In het vervolg gaan we binaire cijfers gebruiken in plaats van waar en onwaar in de tabellen. Hier is bijvoorbeeld de NIET-poort in de binaire representatie:

============== ==============
NIET-poort: B = NOT A
-----------------------------
A (in)         B (uit)
============== ==============
0              1      
1              0
============== ==============

Deze 2 regels lees je dus als volgt:

| Als "A" onwaar is, dan is "B" waar.
| Als "A" waar is, dan is "B" onwaar.

Stel dat bewering A "Het is buiten donker." is en je vervolgens stelt dat bewering B gelijk is aan "NOT A". Als het buiten donker is, is A "waar" en B dus "onwaar". Als het buiten licht is, is A "onwaar" en B dus "waar". Effectief is B nu dus de bewering "Het is buiten niet donker.". Als je dit soort poorten bij een computer inbouwt, kan het dus zulke simpele denkstappen zelf maken!


|

**De EN-poort**

De EN-poort krijgt twee waardes van beweringen gegeven (A en B), en vertelt je dan of de bewering "Beweringen A en B zijn waar." waar is. Die bewering noemen we hier "C". Het geeft dus de waarde "waar" terug als beweringen A en B "waar" zijn, en geeft "onwaar" terug als een of beide van de beweringen A en B gelijk zijn aan "onwaar". Je kan een EN-poort noteren met het Engelse woord voor "en" als C = A AND B.  Je leest het dus als "C is alleen waar als A en B waar zijn". De waarheidstabel van deze poort is als volgt:       

=========== =========== ===========
EN-poort: C = A AND B                
-----------------------------------
A (in)      B (in)      C (uit)      
=========== =========== ===========
0           0           0      
0           1           0      
1           0           0      
1           1           1      
=========== =========== ===========

Deze 4 regels hierboven lees je als volgt:

| Als "A" onwaar is en "B" onwaar is, dan is "C" ook onwaar.
| Als "A" onwaar is en "B" waar is, dan is "C" onwaar.
| Als "A" waar is en "B" onwaar is, dan is "C" onwaar.
| Als "A" waar is en "B" waar is, dan is "C" ook waar.

|

**De OF-poort**

Deze poort vertelt je of de bewering "Bewering A of bewering B is waar." waar is. Deze geeft enkel "waar" terug als ten minste 1 van de 2 gegeven beweringen waar is en dus ook als beide beweringen waar zijn. Je noteert dit met het Engelse woord voor "of" als C = A OR B. Je leest dit dus als "C is waar als A of B of beide waar zijn". Daar hoort de volgende waarheidstabel bij:

=========== =========== ===========
OF-poort: C = A OR B                  
-----------------------------------
A (in)      B (in)      C (uit)   
=========== =========== ===========
0           0           0      
0           1           1      
1           0           1       
1           1           1      
=========== =========== ===========



.. admonition:: Opdracht 9
    :class: tip

    Schrijf voor de waarheidstabel van de OF-poort op hoe je elke regel moet lezen, net zoals onder de andere twee tabellen stond.

**Exclusieve-of-poort**

De exclusieve-of-poort (ook wel XOR-poort) lijkt erg op de OF-poort, behalve dat het geen "waar" teruggeeft als beide input beweringen waar zijn. Deze poort vertelt of de bewering "Precies 1 van deze 2 beweringen is waar." klopt.
Deze geeft dus "waar" terug als enkel de eerste of enkel de tweede waarde "waar" is. Wanneer beide waardes "waar" zijn is het resultaat dus "onwaar". In het Engels wordt in plaats van de term "exclusieve of" de term "xor" gebruikt. Je noteert een XOR-poort als "C = A XOR B". Je leest dit als "C is waar als A of B waar is, maar niet beide".


.. admonition:: Opdracht 10
    :class: tip

    Maak de waarheidstabel van een XOR-poort. Je mag de tabel invullen met eenen en nullen of met "waar" en "onwaar".
    
    ============ ============ ============
    XOR-poort: C = A XOR B      
    --------------------------------------
    A (in)       B (in)       C (uit) 
    ============ ============ ============
    ?            ?            ?      
    ?            ?            ?      
    ?            ?            ?      
    ?            ?            ?      
    ============ ============ ============

Op de volgende pagina zullen we kijken naar hoe de xor-poort dan precies gemaakt kan worden van OF, EN en NIET-poorten.

|

**Zelf poorten samenvoegen**

Door poorten aan elkaar te koppelen kunnen we dus steeds complexere denkstappen maken. We gaan nu een combinatie van poorten bedenken dat ons vertelt of de bewering "Ik zou buiten nat worden." klopt. Dit moeten de poorten bedenken aan de hand van twee beweringen: "Het is buiten droog" en "Ik heb een paraplu bij me". We blijven droog als het droog is buiten of als we een paraplu bij ons hebben (of als beide het geval zijn). Als tenminste een van de twee beweringen waar zijn is de bewering "Ik zou buiten droog blijven." dus ook waar. Misschien zie je al welke poort we kunnen gebruiken om deze denkstap uit te voeren: de OF-poort! Kijk maar naar de waarheidstabel:

| A = Het is buiten droog.
| B = Ik heb een paraplu bij me.
| C = Ik zou buiten droog blijven.

=============== =============== ===============
C = A OR B                    
-----------------------------------------------
A (in)          B (in)          C (uit) 
=============== =============== ===============
1               1               1      
1               0               1      
0               1               1      
0               0               0      
=============== =============== ===============

Deze combinatie van 4 rijen heeft de OF-poort ook! Let op, de 4 rijen staan hier in een andere volgorde dan bij de tabel van de OF-poort die eerder is gegeven, maar het beschrijft exact hetzelfde gedrag. De volgorde van de rijen in een waarheidstabel maakt niet uit. Het gaat erom dat een bepaalde input dezelfde output geeft in beide tabellen.

We weten nu echter nog niet direct of onze bewering "Ik zou buiten nat worden." klopt. Daarvoor moeten we de bewering die uit onze OF-poort komt ook nog eens door een NIET-poort halen. Immers, de bewering over of je nat wordt is gelijk aan het tegenovergestelde van de bewering dat je droog blijft. In de volgende opdracht ga je de waarheidstabel maken om te ontdekken wanneer deze bewering klopt en wanneer niet.

We noemen de bewering "Ik zou buiten nat worden." bewering D. Om D te kunnen berekenen kunnen we 2 formules gebruiken:

| C = A OR B
| D = NOT C

We kunnen dit echter ook korter opschrijven in één regel door de formule voor C tussen haakjes te zetten en in de formule voor D te stoppen:

| D = NOT (A OR B)

.. admonition:: Opdracht 11
    :class: tip

    Maak een waarheidstabel die als input onze twee originele beweringen heeft en als output onze bewering "Ik zou buiten nat worden" heeft. De derde kolom met C is niet per se nodig, maar kan handig zijn als tussenstap voor het invullen van de tabel. Je mag de tabel invullen met eenen en nullen of met "waar" en "onwaar".
        
    | A = Het is buiten droog.
    | B = Ik heb een paraplu bij me.
    | C = Ik zou buiten droog blijven.
    | D = Ik zou buiten nat worden.

    =============== =============== =============== ===============
    D = NOT C = NOT (A OR B)                               
    ---------------------------------------------------------------
    A (in)          B (in)          C (tussenstap)  D (uit)        
    =============== =============== =============== ===============
    ?               ?               ?               ?              
    ?               ?               ?               ?              
    ?               ?               ?               ?              
    ?               ?               ?               ?              
    =============== =============== =============== ===============

De uitdrukking uit opdracht 11 "D = NOT (A OR B)" is redelijk lang. Hier is een betere term voor gedefinieerd: de NOR-poort. Deze gedraagt zich precies het zelfde als het resultaat van een OF-poort door een NIET-poort te halen. Door steeds complexere poorten op deze manier te definiëren kunnen we steeds complexere denkstappen uitvoeren zonder dat we steeds elke denkstap hoeven te beschrijven met EN-, OF- en NIET-poorten.

Het aantal rijen dat een waarheidstabel heeft is gelijk aan het aantal combinaties van waardes van de input beweringen die je kan hebben. Als er maar één bewering aan de poort wordt gegeven, zijn er maar 2 mogelijkheden van de input waarde: waar en onwaar. Deze tabel heeft dan dus 2 rijen. 
Als er 2 beweringen worden gegeven heb je 4 rijen nodig: bewering A waar en bewering B waar, A onwaar en B waar, A waar en B onwaar en ten slotte A onwaar en B onwaar. 

.. admonition:: Opdracht 12
    :class: tip

    Hoeveel rijen heeft een waarheidstabel als er 3 beweringen als input worden gegeven? En wat als er 4 worden gegeven?


.. admonition:: Opdracht 13
    :class: tip

    Stel je voor dat je een poort hebt die je vertelt of de bewering "Beweringen A en B zijn niet beide waar" klopt. Let goed op op het verschil tussen "niet beide" en "beide niet"!

    Welke formule hoort bij deze bewering? 
    
    | A) C = A AND (NOT B)
    | B) C = (NOT A) AND B
    | C) C = NOT (A AND B)
    | D) C = (NOT A) AND (NOT B)
    | E) C = A AND B


.. admonition:: Opdracht 14
    :class: tip

    Stel je voor dat je een poort hebt die je vertelt of de bewering "Beweringen A en B zijn beide niet waar" klopt. Let wederom goed op op het verschil tussen "niet beide" en "beide niet"!

    Schrijf de formule op voor deze bewering met de Engelse-woorden notatie. Tip: je hebt enkel twee NOT's en een AND hiervoor nodig. 

    C = ...



.. admonition:: Opdracht 15
    :class: tip

    **UITDAGEND**

    We gaan een nieuwe poort bedenken. Deze poort geven we 3 beweringen als input, en vertelt je of de bewering "Bewering A of B of beide zijn waar en bewering C is waar." klopt. Deze bewering noemen we "D".

    Schrijf de formule op van bewering D met de Engelse-woorden notatie. Doe dit door eerst een formule te maken voor "Bewering A of B of beide zijn waar." welke je E kan noemen. Vervolgens kan je met E en C een formule maken voor D ("Bewering E en C zijn waar."). Vervolgens kan je E vervangen door zijn formule (in haakjes) zodat je een formule voor D krijgt in een enkele regel.

    | E = ...
    | D = ... (functie van E en C)
    | D = ... (functie van A, B en C)



.. admonition:: Opdracht 16
    :class: tip

    **UITDAGEND**
    
    Maak de waarheidstabel die bij de poort van opdracht 15 hoort. Schrijf hiervoor eerst alle combinaties van waardes voor A, B en C op en bedenk dan wat de waarde van D moet zijn per rij.

    =============== =============== =============== ===============
    A (in)          B (in)          C (in)          D (uit)
    =============== =============== =============== ===============
    ...             ...             ...             ...
    =============== =============== =============== ===============

|

**Elektrische logicapoorten**

In de context van elektronica komen de waardes van "waar" en "onwaar" overeen met of er spanning (V) op een draad staat. Dit komt overeen met onze definitie dat een bit met waarde 1 of 0 overeenkomt met respectievelijk wel of geen spanning op een draad. We kunnen bijvoorbeeld zeggen dat "waar" overeenkomt met 5V en "onwaar" overeenkomt met 0V. In het echt fluctueert spanning echter altijd een beetje. Daarom is het handiger om te zeggen dat "waar" overeenkomt met een spanning van 2.5 volt of hoger, en "onwaar" overeenkomt met een spanning van lager dan 2,5 volt.  





**TODO misschien deze figuur gewoon weghalen? Lelijk en eigenlijk helemaal geen moeilijk concept?**

In de figuur hieronder zie je een signaal die van "waar" (1) naar "onwaar" (0) gaat en weer terug. 

.. Wil deze figuur nog opnieuw designen, vind het moeilijk om het samenhangend te maken.

|

.. diagram:: VoltageToBitConverter

|



Functieblokken
---------------------------

Je snapt nu hoe je binaire getallen kan optellen en hoe een computer binaire getallen kan opslaan. Maar hoe kan een computer nu zelfstandig optellen met deze getallen? Zouden we zelf door de juiste onderdelen aan elkaar te koppelen een optelmachine kunnen maken? Dat is zeker mogelijk! Om zo'n machine te ontwerpen ga je echter tientallen onderdeeltjes nodig hebben. Het is een flinke taak om al deze onderdelen te koppelen en te zorgen dat ze allemaal goed samenwerken. Om dit makkelijker te maken kunnen we eerst kleine bouwstenen maken die een bepaalde taak kunnen uitvoeren. Door vervolgens deze bouwstenen op de juiste manier aan elkaar te koppelen kunnen we de optelmachine ontwerpen zonder dat we alle losse onderdelen hoeven te bekijken. 


Om het denkwerk makkelijker te maken kijken we niet naar alle losse onderdeeltjes, maar gaan we gebruikmaken van functieblokken.

Functieblok is een brede term voor elke groep onderdelen die een bouwsteen kunnen zijn in een apparaat en een functie uitvoeren. 

Functieblokken zijn onderdelen die een bepaalde wiskundige bewerking uitvoeren. Er is een ingangssignaal dat de machine binnenkomt, en een uitgangssignaal dat de machine teruggeeft. Zo'n signaal kan bijvoorbeeld een bit (1 of 0) zijn. Een optelmachine zou er als volgt uit kunnen zien:



**TODO deze machine pas in het machinehoiofdstuk doen**

|
|

.. diagram:: BitAddition

|
|

Als deze machine met elektronica zou bestaan, zou het ingangssignaal een draadje zijn waar eventueel spanning op staat. Als er spanning op staat, leest de machine het als een '1', anders als een '0'. Het is echter nog maar de vraag hoe je de binnenkant zou moeten maken. Een optelmachine doet namelijk al best een complexe taak. Om dit soort complexe machines te maken gebruik je vaak een aantal kleinere machines die aan elkaar verbonden zijn. Deze gedragen zich als geheel dan zoals een optelmachine. 


Wiskundige machines bouwen
---------------------------
Om een computer te maken die kan rekenen moeten we een samenstelling van onderdeeltjes vinden die in de basis de volgende twee dingen kan: 

1. Getallen opslaan.
2. Simpele logische stappen zetten.

Met deze twee acties kunnen we al veel bereiken! Door simpele logische machines aan elkaar te koppelen kunnen we ook complexe problemen oplossen.

Om aan punt 1 te voldoen kunnen we een getal opslaan door een aantal bits naast elkaar te zetten. Elk bit kan 0 of 1 zijn, dus door meerdere bits naast elkaar te zetten kunnen we grote getallen opslaan. 
Zoals eerder gezegd, bestaat zo'n bit uit een draadje waar ofwel spanning op staat (1) ofwel geen spanning (0). Door meerdere van deze draadjes naast elkaar te zetten kunnen we grote getallen opslaan.

Om aan punt 2 te voldoen heeft een computer bijvoorbeeld onderdelen nodig die twee getallen kunnen optellen of vermenigvuldigen. Deze zijn vaak gemaakt door meerdere logische machines zoals hierboven aan elkaar te koppelen. Nu is de vraag echter: hoe maak je een logiche poort met elektronische onderdelen? We gaan kijken naar circuits die als wiskundige machines werken. 

Hieronder zie je hoe je bijvoorbeeld een en-poort maakt. Het circuit maakt gebruik van een serieschakeling. Zoals je weet, loopt er bij een serieschakeling geen stroom als er een schakelaar open staat. Omdat de input waardes beiden een schakelaar openzetten (transistor uitzetten) wanneer ze "onwaar" zijn, zal er alleen stroom lopen als beide inputs "waar" zijn. Door spanning te zetten op draden A en B kan je stroom laten lopen. Wanneer er spanning staat op zowel A als B, zal het lampje gaan branden en komt er spanning te staan op draad C. 

.. figure:: _media/EnPoort.jpg    
    :alt: En-poort
    :width: 500
    :align: center

    Voorbeeld van een elektronische en-poort.


De of-poort lijkt erg op de en-poort, maar de transistors worden nu in parallel gezet in plaats van in serie. Dit zorgt ervoor wanneer er ook maar 
1 transistor is geactiveerd, het signaal al door wordt gegeven! Als beide inputs 'waar' zijn wordt het signaal ook doorgegeven.

.. figure:: _media/OrPoort.png    
    :alt: xor poort
    :width: 400px
    :align: center

    Voorbeeld van een elektronische of-poort.



.. admonition:: info
   :class: margin

   Wil je weten hoe je de niet-machine en xor-machine daadwerkelijk maakt als circuit? Lees dan dit stukje:   :doc:`Hoe maak je poorten? <LogicaPoorten>`

**TODO propositielogica toevoegen?**

Stel nu dat we twee getallen hebben opgeslagen, beide met 1 bit (dus gelijk aan 0 of 1). 
Hoe kunnen we dan deze getallen optellen? Dit doen we door de juiste logische poort(en) te gebruiken op de bits. De optelmachine zou er als volgt uitzien:

.. figure:: _media/TweeBitsOptelMachine.jpg    
    :alt: Optelmachine voor 2 bits
    :width: 500
    :align: center

    Optelmachine voor 2 bits  **TODO de simpele versie bovenop zetten**

Hierbij zijn de twee vraagtekens logische poorten. Nu moeten we enkel nog uitzoeken welke dan precies. Dit ga je in de komende opdracht doen!


**Opdracht 1**
    
We willen bepalen welke poorten we nodig hebben om de som van 2 bits te berekenen. We hebben dus twee cijfers die ofwel 0 ofwel 1 gaan zijn 
en willen weten hoe we het resultaat kunnen berekenen. 

a. Wat zijn alle antwoorden die mogelijk zijn?
    Gebruik eventueel het diagram als basis. Schrijf de mogelijke antwoorden op in base 2:

.. figure:: _media/TweebitsOptelTemplate3.jpg    
    :alt: opteltemplate
    :width: 300
    :align: center

| 0 + 0 = ? (base 2) 
| 0 + 1 = ? (base 2) 
| 1 + 0 = ? (base 2) 
| 1 + 1 = ? (base 2) 

b. Hoeveel bits heb je nodig zodat elk mogelijke antwoord opgeslagen kan worden?
    Tip: Met 1 bit kan je alleen 0 en 1 opschrijven, terwijl je met 8 bits bijvoorbeeld al de getallen 0 tot en met 255 kan opslaan.

d. Vul in de eerste tabel hieronder de som in van elke combinatie van 1 en 0. Vul vervolgens de juiste waardes in in de twee waarheidstabellen die overeenkomen met de twee vraagtekens.

.. figure:: _media/TweeBitOptelTemplate2.jpg    
    :alt: opteltemplate
    :width: 400
    :align: center

    Waarheidstabellen

**TODO: IPV de tabel linksboven als tabel weer te geven meer focussen op dat het 4 optelsommen zijn, en dan grafische weergeven welke rij je waar neer moet 
zetten om de 2 waarheidstabellen te krijgen** 

e. De twee waarheidstabellen die bij de vraagtekens horen zijn als het goed is gelijk aan een van de bovenstaande tabellen van de bestaande poorten! Welke poorten zijn dat?

Als je weet hoe je de 2 poorten van hierboven moet bouwen, kan je nu dus ook een onderdeeltje bouwen die 2 bits kan optellen! Door dit 
soort systemen aan elkaar te koppelen op steeds grotere schaal kan je complexe machines maken!





Modules
-----------------------------------------

Door logische poorten en losse onderdeeltjes zoals weerstanden aan elkaar te schakelen kunnen we modules maken. 
Modules zijn een brede term voor onderdelen 
die een specifieke taak kunnen uitvoeren binnen je stroomnetwerk. 
Een simpele variant hiervan is een H-brug. Dit wordt gebruikt om de stroomrichting door een draad 
om te kunnen keren. In het plaatje hieronder zie je een motor M met daaromheen de H-brug. Zoals je ziet kunnen 
we kiezen aan welke kant de stroom binnenkomt en aan welke kant de stroom weggaat: We kunnen schakelaars s1 en s4 OF schakelaars s2 en s3 tegelijk sluiten 
om de stroomrichting te kiezen. We kunnen de draairichting van een motor hiermee omdraaien! 

.. figure:: _media/H_bridge.png
    :alt: Een H-brug
    :width: 300
    :align: center

    https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/H_bridge.svg/960px-H_bridge.svg.png
    Een H-brug (COPYRIGHT?)

Een andere module die veel voorkomt is een *analog to digital converter* (ADC). Dit is 
een onderdeel die een analoog signaal kan vertalen naar een digitale binaire waarde. Er is namelijk een probleem 
als je bijvoorbeeld een temperatuursensor wil aflezen met je computer. De sensor geeft een bepaalde spanning (V) door via de verbindingskabel, die overeenkomt met een bepaalde temperatuur aan 
de hand van een formule die bij de sensor hoort. De computer kan niet direct de spanning opslaan 
om mee te rekenen. Het moet de spanning omzetten naar een binair getal die deze spanning uitdrukt in volt. 
Het onderdeel die deze omzetting kan doen is dus de AD converter. Je hebt ook een *digital to analog converter* (DAC). Deze 
doet dezelfde taak, maar dan andersom. Dit wordt bijvoorbeeld gebruikt om de digitale muziek van je computer om te zetten naar een analoog signaal voor speakers.


.. figure:: https://www.embedded.com/wp-content/uploads/sites/2/2025/01/Figure-1.png
    :alt: Een AD en DA converter
    :width: 300
    :align: center

    Een ADC en een DAC (COPYRIGHT?)

Tegenwoordig hebben de meeste apparaten ook een module die veel geavanceerder is dan een simpel weerstandje of transistor: een rekenchip. 
Met zo'n chip kan je lastige berekeningen uitvoeren en allerlei dingen aansturen. Een voorbeeld van zo'n chip is een 
*CPU* (central processing unit). Een goeie analogie van een *CPU* is 10 professoren. Een *CPU* kan een aantal lastige 
berekeningen tegelijkertijd uitvoeren. Voor veel taken is het echter handig om veel meer mensen te hebben die wat minder goed zijn in rekenen. Denk bijvoorbeeld 
aan het creeeren van het beeld dat je op je scherm ziet. Op je scherm moeten er miljoenen pixels een kleur krijgen, en dat tientallen keren per seconde! Dit is per 
pixel geen moeilijke taak, maar het is wel een gigantische hoeveelheid werk. Daarom hebben we ook *GPU's* (graphics processing units). Deze zijn gemaakt om veel simpele taken tegelijk uit te voeren.
Omdat *CPU's* en *GPU's* zo breed toepasbaar zijn, verliezen ze wel wat snelheid. Een directe schakeling van logica poorten die precies 
de rekensom uitvoert die je nodig hebt zal altijd sneller zijn dan een *CPU* of *GPU* die een programma draait dat deze rekensom uitvoert. Daarom hebben we ook nog *FPGA's* (field programmable gate arrays). 
Deze kunnen ook geprogrammeerd worden om allerlei berekeningen te doen, maar deze creeërt een fysieke schakeling van de juiste logische poorten 
om de berekening uit te voeren. Hierdoor is het sneller dan een *CPU* of *GPU*, maar ook veel minder flexibel. Daarnaast zijn ze vaak ook erg duur.


.. figure:: https://asset.conrad.com/media10/isa/160267/c1/-/nl/1172623_BB_00_FB/image.jpg
    :alt: microcontroller
    :width: 300
    :align: center

    Een microcontroller (COPYRIGHT?)

Het is voor een robot erg belangrijk om snel te kunnen reageren op gebeurtenissen. Je wil bijvoorbeeld dat de robot meteen een bocht maakt als hij een muur ziet.
Voor deze reden wordt meestal een *microcontroller* gebruikt in een robot. Deze is minder krachtig dan een CPU, maar is wel erg snel en zuinig met energie. Daarnaast zijn ze vaak 
ook erg goedkoop. Een microcontroller is heel nauw verbonden met de hardware van een robot. Dit zorgt voor een hele lage vertraging tussen het moment dat er een sensor een signaal geeft en het moment dat de microcontroller hierop reageert.
Je kan er programmeercode op zetten om allerlei andere onderdelen aan te sturen. 
Je zou bijvoorbeeld kunnen programmeren dat wanneer er spanning (V) staat op twee aangesloten stroomdraden, er ook spanning moet 
worden gezet op een derde uitgaande stroomdraad. Je hebt dan een *en-poort* gemaakt! Een microcontroller kan nog veel complexere taken 
uitvoeren dan dat. 

**TODO CPU ENZO BETER UITLEGGEN, TABEL TOEVOEGEN**