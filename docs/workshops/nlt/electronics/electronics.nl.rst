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
 
Dit laat zien dat elektrische schakelingen een krachtig middel zijn om allerlei taken te vervullen. In dit hoofdstuk gaan we kijken naar een aantal onderdelen die je nodig kan hebben om een robot te maken, en hoe deze onderdelen werken. De belangrijkste les die je in dit hoofdstuk leert is de volgende: elk elektrisch apparaat is in de kern gemaakt met vele simpele onderdelen die op de juiste manier aan elkaar zijn aangesloten. 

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
Je hebt misschien al eens gehoord dat computers werken met binaire getallen (of bits en bytes). Dat betekent dat ze elk getal opslaan als een combinatie van eenen en nullen. Door meerdere van deze cijfers naast elkaar te zetten kunnen ze grote getallen opslaan! Aangezien robots vaak computerchips hebben, gaan we in dit hoofdstuk ook kijken naar binaire getallen. Ze lijken op onze gebruikelijke manier van getallen schrijven, behalve dat wij naast de 1 en 0 ook de cijfers van 2 tot en met 9 gebruiken. Dit heet talstelsel 10. Wanneer je enkel de cijfers 0 en 1 gebruikt heet het talstelsel 2 (ook wel binaire getallen of base 2 genoemd). 

Een binair cijfer wordt een bit genoemd, en 8 bits worden samen een byte genoemd. Een bit is dus 1 of 0, en een byte zou bijvoorbeeld 10110100 kunnen zijn. Computers slaan bits op met behulp van transistors. Wanneer een transistor contact maakt tussen de twee aansluitingen wordt het beschouwt als een 1, en als de transistor geen contact maakt een 0. Meerdere transistoren bij elkaar kunnen een getal bestaande uit meerdere bits opslaan.

In het blok hieronder zie je dat een bepaalde hoeveelheid geschreven kan worden op meerdere manieren. Het talstelsel bepaalt alleen maar hoe je een bepaalde hoeveelheid opschrijft, niet hoeveel je van iets hebt. Wij gebruiken dus talstelsel (base) 10, maar je kan ook talstelsel 2 of bijvoorbeeld Romeinse cijfers gebruiken om een hoeveelheid te beschrijven.

|

.. diagram:: BitCounter

|

In het blok hierboven zie je dat elk cijfer in de talstelsels een geel bolletje in de linkerbovenhoek heeft. Dit hebben we erbij gezet om het makkelijk te maken om te zien hoeveel elk cijfer waard is. De base kan je ook aangeven door het in de rechteronderhoek van een getal te zetten, zoals :math:`43_{10}` en :math:`101_{2}`. Dit hoeft niet met elk getal, maar is soms handig om aan te geven in welk stelsel je werkt. We noemen in het vervolg het minst significante cijfer (het meest rechtse cijfer) het nulde cijfer, het cijfer links daarvan het eerste cijfer, enzovoort. Bij base 10 is het nulde vak 1 waard en elk vak daar links van steeds 10 keer meer. 

Kijk bijvoorbeeld naar :math:`342_{10}`. Het nulde cijfer voegt :math:`2 \cdot 10^0 = 2 \cdot 1 = 2_{10}` aan het totaal toe. Het eerste cijfer (de 4) voegt :math:`4 \cdot 10^1 = 40_{10}` toe aan het totaal. Op dezelfde manier voegt het tweede cijfer :math:`3 \cdot 10^2 = 300_{10}` aan het totaal toe. Merk op dat we het nulde vak het nulde heet omdat de waarde gelijk is aan 10 tot de macht nul. De waarde van het eerste vak komt overeen met tien tot de macht één, enzovoort. In het vervolg schrijven we in de gele bolletjes niet meer de machten, maar schrijven we het getal gewoon uit. Dit leest wat makkelijker. :math:`2^3` wordt dus bijvoorbeeld :math:`8`.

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

We kunnen een formule bedenken voor de hoogste waarde die we kunnen opslaan met een bepaald aantal bits. Deze formule kunnen we krijgen met een wiskundig bewijs. De hoogste waarde die je met een getal met 1 bit kan opslaan is :math:`2^{0} = 1`. Met 2 bits wordt dat :math:`2^{1} + 2^{0}= 3`. Dit patroon blijft standhouden, dus kunnen we schrijven dat voor een x aantal bits het maximum M gelijk is aan: 

.. math::

    M = 2^{x-1} + 2^{x-2} + 2^{x-3} + ... + 2^{0}  

Dit kan veel rekenwerk zijn. We kunnen een simpelere formule maken. Eerst vermenigvuldigen we beide kanten met 2:

.. math::
    
    2 \cdot M= 2^{x} + 2^{x-1} + 2^{x-2} + ... + 2^{1} 

Vervolgens tellen we 1 bij elke kant op:


.. math::
    
    2 \cdot M + 1 = 2^{x} + 2^{x-1} + 2^{x-2} + ... + 2^{1} + 1 \\
    2 \cdot M + 1 = 2^{x} + 2^{x-1} + 2^{x-2} + ... + 2^{1} + 2^{0}  

Nu kunnen we aan beide kanten M eraf halen. Onthoud dat :math:`M = 2^{x-1} + 2^{x-2} + 2^{x-3} + ... + 2^{0}`.

.. math::

    M + 1 = 2^{x}
    M = 2^{x}-1

Nu hebben we een formule voor het hoogste getal die we met een x aantal bits kunnen opschrijven!  


.. admonition:: Opdracht 3
    :class: tip

    Met 4 bits kan je 16 verschillende getallen representeren (:math:`2^{4}`). Hoezo heeft het getal 16 in base 2 dan 5 bits nodig? (:math:`16_{10} = 10000_{2}`)

.. admonition:: Opdracht 3.5 
    :class: tip

    In de onderstaande tabel staat hoeveel combinaties van eenen en nullen je kan maken met een bepaald aantal bits, en wat de hoogste waarde is die je in base 2 kan opslaan met dat aantal bits.

    =================== =================== ===================
    Aantal bits         Aantal combinaties  Hoogste waarde
    =================== =================== ===================
    1                   2                   :math:`1_{10}` 
    2                   4                   :math:`3_{10}`
    3                   8                   :math:`7_{10}`
    4                   ?                   ?
    5                   ?                   ?
    6                   ?                   ?
    7                   ?                   ?
    8                   ?                   ?
    =================== =================== ===================


.. admonition:: Opdracht 4
    :class: tip

    Hoeveel bits heb je nodig om het getal :math:`72_{10}` in base 2 op te schrijven?
   

Binair optellen
-------------------------

Computers slaan niet alleen getallen op, maar maken ook berekeningen (vandaar de naam 'computer': letterlijk vertaald betekent het rekenaar). In deze paragraaf gaan we kijken naar hoe je binaire getallen kan optellen. Vervolgens gaan we later kijken hoe we een computer hetzelfde kunnen laten doen.

Binaire getallen optellen is niet moeilijker dan getallen in base 10. We gaan kort kijken naar de manier die je op de basisschool geleerd hebt om getallen op te tellen, en passen die dan toe op binaire getallen. Onthoud voor het volgende deel dat het meest rechtse cijfer het nulde cijfer genoemd wordt, het cijfer links daarvan het eerste, enzovoort.

Wanneer je bijvoorbeeld de getallen :math:`17_{10}` en :math:`29_{10}` wil optellen (in base 10) kan je eerst met de nulde getallen berekenen dat :math:`7 + 9` gelijk is aan 16. Je schrijft de 6 op als nulde cijfer van het antwoord en onthoudt de 1. Om het eerste cijfer uit te rekenen doe je :math:`1 + 2 \text{(van 17 en 29)} + 1 \text{(die je onthield)} = 4`. Je schrijft de 4 op als eerste cijfer en je hebt het antwoord: 46. Dit herken je waarschijnlijk wel. In het blok hieronder kan je nog een keer kijken hoe de stappen eruit zien voor bijvoorbeeld :math:`517_{10} + 845_{10}`. Hierbij zijn de getallen geschreven in de groene en rode rijen en wordt een 1 die moet worden onthouden in de grijze rij gezet.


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


Je weet nu wat binaire getallen zijn en hoe je ze zelf kan optellen, maar het is nog een raadsel hoe je een computer kan bouwen die dat ook kan. Om te snappen hoe dat in zijn werk gaat, moeten we eerst kijken naar een belangrijk concept dat erg veel in computers wordt gebruikt. Dit zijn logische poorten (*logic gates*). Dat zijn componenten die een simpele logische denkstap kunnen uitvoeren. We gaan eerst kijken naar wat een logische poort precies doet, en later kijken hoe we ze kunnen bouwen als elektrische schakeling. Elke logische poort die je kan bedenken is een mogelijk onderdeel voor een robot. Door verschillende simpele logische poorten te combineren kan je complexe problemen oplossen.

Logische poorten werken niet direct met getallen, maar met beweringen. Deze beweringen kunnen "waar" of "onwaar" zijn. Een poort krijgt meestal 1 of 2 waardes van beweringen binnen en geeft een waarde terug als antwoord. Zo'n poort kan je bijvoorbeeld vertellen of de bewering "Bewering A is niet waar" klopt. Deze poorten worden vaak gebruikt om denkstappen uit te voeren met binaire cijfers. Dan is 1 gelijk aan "waar" en 0 gelijk aan "onwaar".

|

**De NOT-poort en waarheidstabellen**

De poort die deze bewering ("Bewering A is niet waar") beoordeelt heet de NOT-poort. Deze poort krijgt een waarde van een bewering "A" binnen ("waar" of "onwaar") en geeft het tegenovergestelde terug. Je noteert het gebruik van een NOT-poort met het Engelse woord voor "niet" als B = NOT A. Je leest het dus als "B is waar als A niet waar is, en andersom". Hieronder zie je het gebruikelijke icoon van een NOT-poort. Probeer maar eens op de input bit aan de linkerkant te klikken en kijk wat er gebeurt met de output.

.. logic::
   :mode: Full
   :height: 500

.. logic::
   :mode: tryout
   :showonly: in out and or xor not
   :height: 150

   {
        v: 8,
        opts: {showOnly: ['in', 'out', 'and', 'or', 'xor', 'not'], showGateTypes: true, animateWires: true},
        components: {
            in0: {type: 'in', pos: [160, 75], id: 0, val: 0, name: 'Klik: A'},
            not0: {type: 'not', pos: [320, 75], in: 1, out: 2},
            out0: {type: 'out', pos: [485, 75], id: 3, name: 'B'},
        },
        wires: [[0, 1], [2, 3]]
    }


Om het gedrag van zo'n poort weer te geven, worden waarheidstabellen gebruikt. Dit zijn tabellen die voor elke mogelijke input van de poort de resulterende output laten zien. Deze waardes staan dan samen op een rij (horizontaal). In een waarheidstabel staan op elke rij dus waardes die allemaal tegelijk kunnen voorkomen. Je komt dus nooit een rij tegen waar een bewering genaamd A "waar" is en de bewering "A is niet waar" ook waar is, aangezien deze nooit tegelijk waar kunnen zijn! De waarheidstabel van de NOT-poort is als volgt:

| A is de originele bewering.
| B is de bewering "A is niet waar".

============= =================
NOT-poort: B = NOT A
-------------------------------
A (in)        B (uit)
============= =================
Onwaar        Waar      
Waar          Onwaar
============= =================

In het vervolg gaan we binaire cijfers gebruiken in plaats van waar en onwaar in de tabellen. Hier is bijvoorbeeld de NOT-poort in de binaire representatie:

============== ==============
NOT-poort: B = NOT A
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

**De AND-poort**

De AND-poort krijgt twee waardes van beweringen gegeven (A en B), en vertelt je dan of de bewering "Beweringen A en B zijn waar." waar is. Die bewering noemen we hier "C". Het geeft dus de waarde "waar" terug als beweringen A en B "waar" zijn, en geeft "onwaar" terug als een of beide van de beweringen A en B gelijk zijn aan "onwaar". Je kan een AND-poort noteren met het Engelse woord voor "en" als C = A AND B.  Je leest het dus als "C is alleen waar als A en B waar zijn". Hieronder zie je het icoon die bij de AND-poort hoort. Probeer weer te klikken op de input bits aan de linkerkant en kijk wat er gebeurt met de output aan de rechterkant.



.. logic::
   :mode: tryout
   :showonly: in out and or xor not
   :height: 150

   {
        v: 8,
        opts: {showOnly: ['in', 'out', 'and', 'or', 'xor', 'not'], showGateTypes: true, animateWires: true},
        components: {
            in0: {type: 'in', pos: [150, 45], id: 1, name: 'A'},
            in1: {type: 'in', pos: [150, 105], id: 2, name: 'B'},
            and0: {type: 'and', pos: [285, 75], in: [3, 4], out: 5},
            out0: {type: 'out', pos: [425, 75], id: 6, name: 'C'},
        },
        wires: [[1, 3], [2, 4], [5, 6]]
   }

De waarheidstabel van deze poort is als volgt:       

=========== =========== ===========
AND-poort: C = A AND B                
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

**De OR-poort**

Deze poort vertelt je of de bewering "Bewering A of bewering B is waar." waar is. Deze geeft enkel "waar" terug als ten minste 1 van de 2 gegeven beweringen waar is en dus ook als beide beweringen waar zijn. Je noteert dit met het Engelse woord voor "of" als C = A OR B. Je leest dit dus als "C is waar als A of B of beide waar zijn". Hieronder zie je het icoon van de OR-poort. Probeer weer de input te veranderen en kijk wat er gebeurt met de output.

.. logic::
   :mode: tryout
   :showonly: in out and or xor not
   :height: 150

   {
        v: 8,
        opts: {showOnly: ['in', 'out', 'and', 'or', 'xor', 'not'], showGateTypes: true, animateWires: true},
        components: {
            in0: {type: 'in', pos: [150, 45], id: 1, name: 'A'},
            in1: {type: 'in', pos: [150, 105], id: 2, name: 'B'},
            out0: {type: 'out', pos: [425, 75], id: 6},
            or0: {type: 'or', pos: [285, 75], in: [7, 8], out: 9, name: 'C'},
        },
        wires: [[1, 7], [2, 8], [9, 6]]
    }


.. admonition:: Opdracht 8.5 TODO fix nummering
    :class: tip

    Gebruik het bovenstaande diagram om de kolom van C in te vullen in de onderstaande waarheidstabel.
    
    =========== =========== ===========
    OR-poort: C = A OR B                  
    -----------------------------------
    A (in)      B (in)      C (uit)   
    =========== =========== ===========
    0           0           ?      
    0           1           ?      
    1           0           ?       
    1           1           ?      
    =========== =========== ===========


|

.. admonition:: Opdracht 9
    :class: tip

    Schrijf voor de waarheidstabel van de OR-poort op hoe je elke regel moet lezen, net zoals onder de andere twee waarheidstabellen stond.


Het aantal rijen dat een waarheidstabel heeft is gelijk aan het aantal combinaties van waardes van de input beweringen die je kan hebben. Als er maar één bewering aan de poort wordt gegeven, zijn er maar 2 mogelijkheden van de input waarde: waar en onwaar. Deze tabel heeft dan dus 2 rijen. Als er 2 beweringen worden gegeven heb je 4 rijen nodig aangezien er 4 situaties zijn: bewering A kan twee dingen zijn (waar en onwaar) en bewering B kan twee dingen zijn. Samen geeft dat 4 mogelijke situaties.

.. admonition:: Opdracht 12
    :class: tip

    Hoeveel rijen heeft een waarheidstabel als er 3 beweringen als input worden gegeven? En wat als er 4 worden gegeven?


|


Logische poorten samenvoegen
------------------------------------------

Nu weet je wat logische poorten zijn: simpele wiskundige "machines" die een eenvoudige denkstap kunnen maken. Dit komt echter nog lang niet bij de denkcapaciteit van een computer in de buurt. Om te begrijpen hoe een computer aan zijn rekenkracht komt, moeten we teruggaan naar een zin uit de inleiding van dit hoofdstuk: "Elk elektrisch apparaat is in de kern gemaakt met vele simpele onderdelen die op de juiste manier aan elkaar zijn aangesloten.". Bij een computer zijn veel van deze onderdelen varianten op de logische poorten die jij nu kent! Er zitten miljarden logische poorten in een standaard computer, maar met slechts enkele poorten kan je al interessante denkstappen maken. In de komende paragrafen gaan we hier dieper op in.



**EXCLUSIVE-OR-poort**


Door poorten aan elkaar te koppelen kunnen we steeds complexere denkstappen maken. Door de AND-, NOT- en OR-poorten te combineren kunnen we bijvoorbeeld de EXCLUSIVE-OR-poort krijgen. De EXCLUSIVE-OR-poort (ook wel XOR-poort) lijkt erg op de OR-poort, behalve dat het geen "waar" teruggeeft als beide input beweringen waar zijn. Deze poort beoordeelt de bewering "Precies 1 van deze 2 beweringen is waar". Je noteert een XOR-poort als "C = A XOR B". Je leest dit als "C is waar als A of B waar is, maar niet beide". Hieronder zie je het icoontje die bij de XOR-poort hoort.

.. logic::
   :mode: tryout
   :showonly: in out and or xor not
   :height: 150

   {
        v: 8,
        opts: {showOnly: ['in', 'out', 'and', 'or', 'xor', 'not'], showGateTypes: true, animateWires: true},
        components: {
            in0: {type: 'in', pos: [150, 45], id: 1, name: 'A'},
            in1: {type: 'in', pos: [150, 105], id: 2, name: 'B'},
            xor0: {type: 'xor', pos: [285, 75], in: [3, 4], out: 5},
            out0: {type: 'out', pos: [425, 75], id: 6, name: 'C'},
        },
        wires: [[1, 3], [2, 4], [5, 6]]
    }

 Door steeds complexere poorten op deze manier te definiëren kunnen we steeds complexere denkstappen uitvoeren zonder dat we steeds elke denkstap hoeven te beschrijven met AND-, OR- en NOT-poorten. Als we de XOR poort bijvoorbeeld niet zouden hebben gedefinieerd, zou je dus niet A XOR B schrijven, maar (A AND (NOT B)) OR ((NOT A) AND B). Je ziet dat het dus heel nuttig is om verschillende poorten aan elkaar te koppelen en ze tot nieuw onderdeel te benoemen.


.. admonition:: Opdracht 10
    :class: tip

    Maak de waarheidstabel van een XOR-poort. Je kan hiervoor de XOR-poort van hierboven gebruiken. Je mag de tabel invullen met eenen en nullen of met "waar" en "onwaar".
    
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


.. admonition:: Opdracht 10.5 (TODO fix nummering)
    :class: tip

    **Uitdagend**

    Een XOR-poort kan worden gemaakt met 1 OR-, 2 NOT- en 2 AND-poorten. Hieronder staan deze poorten en de input en output al, maar de verbindingen ontbreken nog. Maak de juiste verbindingen om het gedrag van een XOR-poort te maken. Leg ook uit waarom deze poorten het gedrag van een XOR-poort creeëren.

    .. logic::
        :mode: Connect
        :showonly: in out and or xor not
        :height: 200

        {
            v: 8,
            opts: {showOnly: ['in', 'out', 'and', 'or', 'xor', 'not'], showGateTypes: true, animateWires: true},
            components: {
                and0: {type: 'and', pos: [335, 75], in: [0, 1], out: 2},
                and1: {type: 'and', pos: [335, 135], in: [3, 4], out: 5},
                not0: {type: 'not', pos: [205, 45], in: 6, out: 7},
                not1: {type: 'not', pos: [205, 165], in: 8, out: 9},
                in0: {type: 'in', pos: [65, 85], id: 10, name:'A'},
                in1: {type: 'in', pos: [65, 125], id: 11, name:'B'},
                out0: {type: 'out', pos: [550, 105], id: 12, name:'C'},
                or0: {type: 'or', pos: [445, 105], in: [13, 14], out: 15},
            }
        }
    
**Toets "w" om connecties te kunnen maken**

.. circuitJS::
    :height: 500
    :editable: 

    https://www.falstad.com/circuit/circuitjs.html?ctz=DwYwlgTgBAZgvAIgIwKgFwM6IAwDpsEECsqYIiSuRBALAEw0DsRAHE0XUSVCAEaLVUAB34JBUAG4QBqALaYBAUwC0SFAD4AUFCjAAMlAAeiGiyhIAbNijXL2VPAR0EAei079Rk2boMbUXxoHRGc3bV0AWS8xJDpzAE44oisE51gQ13ddAElotTj4i3NGIsLghHsoDAAbHCpUAAswGTCPXONkWICWMyQS7pZyypq67iaWrOAAQQA7ABNohlsaGigAZjWipBWhzPDp+cWaayX1zYDj3dbdAHloDs3exKgaC1WkRKvJw2jlc8siso6LYLPFdlVmk4guhFIgpnsPD8On8fGskFAgXE6BYUOkKqgMJCGKg0LCEAAhAA6MwRuiRAn6H3iUCI8TWAToYLxwyJ0NJiAAwtS9sAXOAIFogA


**Een eenvoudige denkende machine**

We gaan nu een combinatie van poorten bedenken dat ons vertelt of de bewering "Ik zou buiten nat worden." klopt. Dit moeten de poorten berekeken aan de hand van twee beweringen: "Het is buiten droog" en "Ik heb een paraplu bij me". We blijven droog als het droog is buiten of als we een paraplu bij ons hebben (of als beide het geval zijn). Als tenminste een van de twee beweringen waar zijn is de bewering "Ik zou buiten droog blijven." dus ook waar. Misschien zie je al welke poort we kunnen gebruiken om deze denkstap uit te voeren, kijk maar naar de waarheidstabel:

| A = Het is buiten droog.
| B = Ik heb een paraplu bij me.
| C = Ik zou buiten droog blijven.

=============== =============== ===============
C = A ? B                   
-----------------------------------------------
A (in)          B (in)          C (uit) 
=============== =============== ===============
1               1               1      
1               0               1      
0               1               1      
0               0               0      
=============== =============== ===============

Let op, de 4 rijen staan hier in een andere volgorde dan bij de tabel van de poort die eerder is gegeven, maar het beschrijft exact hetzelfde gedrag. De volgorde van de rijen in een waarheidstabel maakt niet uit. Het gaat er immers om dat een bepaalde input dezelfde output geeft in beide tabellen.

Kijk of je de combinatie van rijen uit de bovenstaande waarheidstabel herkent. Welke poort kunnen we gebruiken voor deze denkstap? 

| A) NOT-poort
| B) AND-poort
| C) OR-poort
| D) XOR-poort

.. dropdown:: Antwoord
    :color: info
    :icon: light-bulb

    Het juiste antwoord is C. Deze waarheidstabel hoort bij een OR-poort! Elke rij die in onderstaande tabel staat staat ook in de bovenstaande tabel van ons vraagstuk.

    =============== =============== ===============
    C = A OR B                    
    -----------------------------------------------
    A (in)          B (in)          C (uit) 
    =============== =============== ===============
    0               0               0      
    0               1               1      
    1               0               1      
    1               1               1      
    =============== =============== ===============

We weten nu echter nog niet direct of onze bewering "Ik zou buiten nat worden." klopt. Daarvoor moeten we de bewering die uit onze poort komt ook nog eens door een NOT-poort halen. Immers, de bewering over of je nat wordt is gelijk aan het tegenovergestelde van de bewering dat je droog blijft. In de volgende opdracht ga je de waarheidstabel maken om te ontdekken wanneer deze bewering klopt en wanneer niet.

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

.. admonition:: Opdracht 11.5
    :class: tip

    Ontwerp de samenstelling van logische poorten die D kan berekeken aan de hand van A en B.
    
    | A = Het is buiten droog.
    | B = Ik heb een paraplu bij me.
    | D = Ik zou buiten nat worden.

    | D = NOT (A OR B)

    .. logic::
        :mode: Design
        :showonly: and or xor not
        :height: 400

        {
            v: 8,
            opts: {showOnly: ['in', 'out', 'and', 'or', 'xor', 'not']},
            components: {
                in0: {type: 'in', pos: [65, 100], id: 0, name:'A'},
                in1: {type: 'in', pos: [65, 300], id: 1, name:'B'},
                out0: {type: 'out', pos: [550, 200], id: 3, name:'D'},
            }
        }



De uitdrukking uit opdracht 11 "D = NOT (A OR B)" is redelijk lang. Hier is een betere term voor gedefinieerd: de NOR-poort. Deze gedraagt zich precies het zelfde als het resultaat van een OR-poort door een NOT-poort te halen. Op een vergelijkbare manier is de NAND-poort gedefinieerd: "D = NOT (A AND B)". In de praktijk worden NOR- en NAND-poorten meer gebruikt dan OR- en AND-poorten in computers. Dat komt doordat ze met minder transistors te maken zijn: een AND-poort is eigenlijk een NAND-poort met nog een NOT-poort erachter.


.. admonition:: Opdracht 13
    :class: tip

    Stel je voor dat je een poort hebt die kan berekenen of de bewering "Beweringen A en B zijn niet beide waar" klopt.
    
    | A = een willekeurige bewering
    | B = een willekeurige bewering
    | C = "beweringen A en B zijn niet beide waar."

    Welke formule voor C is correct? Let goed op op het verschil tussen "niet beide" en "beide niet"!

    | A) C = A AND (NOT B)
    | B) C = (NOT A) AND B
    | C) C = NOT (A AND B)
    | D) C = (NOT A) AND (NOT B)
    | E) C = A AND B


.. admonition:: Opdracht 14
    :class: tip

    Stel je voor dat je een poort hebt die je vertelt of de bewering "Beweringen A en B zijn beide niet waar" klopt. Let wederom goed op op het verschil tussen "niet beide" en "beide niet"!

    
    | A = een willekeurige bewering
    | B = een willekeurige bewering
    | C = "beweringen A en B zijn beide niet waar."

    Schrijf de formule op voor deze bewering.

    C = ...



.. admonition:: Opdracht 15
    :class: tip

    **UITDAGEND**

    We gaan een nieuwe poort bedenken. Deze poort geven we 3 beweringen als input, en beoordeelt de bewering "Bewering A of B of beide zijn waar en bewering C is waar.". Deze bewering noemen we "D".

    Schrijf de formule op van bewering D.
    
    | A,B,C zijn de input beweringen
    | D = "Bewering A of B of beide zijn waar en bewering C is waar"
    
    | D = ... 


.. admonition:: Opdracht 15.5
    :class: tip

    Verbind de juiste logische poorten aan elkaar die de formule voor D uit opdracht 15 uitvoeren. Je kan hieronder nieuwe poorten naar het speelveld slepen en de juiste verbindingen aanbrengen.

    
    .. logic::
        :mode: Design
        :showonly: and or xor not
        :height: 400

        {
            v: 8,
            opts: {showOnly: ['in', 'out', 'and', 'or', 'xor', 'not']},
            components: {
                in0: {type: 'in', pos: [65, 90], id: 0, name:'A'},
                in1: {type: 'in', pos: [65, 230], id: 1, name:'B'},
                in2: {type: 'in', pos: [65, 270], id: 2, name:'C'},
                out0: {type: 'out', pos: [550, 230], id: 3, name:'D'},
            }
        }

.. admonition:: Opdracht 16
    :class: tip
    
    Maak de waarheidstabel die bij de poort van opdracht 15 hoort. Schrijf hiervoor eerst alle combinaties van waardes voor A, B en C op en bedenk dan wat de waarde van D moet zijn per rij.

    =============== =============== =============== ===============
    A (in)          B (in)          C (in)          D (uit)
    =============== =============== =============== ===============
    ...             ...             ...             ...
    =============== =============== =============== ===============


Elektrische logische poorten bouwen
-------------------------------------

Je hebt nu al gezien dat een computer bits kan opslaan door spanning op een bepaalde draad te zetten (of juist niet), en dat je door bits in te voeren bij een logische poort een denkstap kan maken. We willen nu weten hoe we logische poorten bij een computer kunnen inbouwen. We moeten dus een manier zien te vinden om een elektrische schakeling te maken die het gedrag van een logische poort nabootst! 

In de komende paragraaf gaan we kijken hoe we een elektrische logische poort kunnen maken. Daarna gaan we kijken hoe we de juiste logische poorten aan elkaar kunnen schakelen om een optelmachine te maken. 

**Elektrische logicapoorten**

In de context van elektronica komen de waardes van "waar" en "onwaar" overeen met of er spanning (V) op een draad staat. Dit komt overeen met onze definitie dat een bit met waarde 1 of 0 overeenkomt met respectievelijk wel of geen spanning op een draad. We kunnen bijvoorbeeld zeggen dat "waar" overeenkomt met 5V en "onwaar" overeenkomt met 0V. In het echt fluctueert spanning echter altijd een beetje. Daarom is het handiger om te zeggen dat "waar" overeenkomt met een spanning van 2.5 volt of hoger, en "onwaar" overeenkomt met een spanning van lager dan 2,5 volt. In de figuur hieronder zie je een signaal die van 0 naar 1 gaat en weer terug. 

|

.. diagram:: VoltageToBitConverter

|

|

**Elektrische AND-poort**

Hieronder zie je hoe je een elektrische AND-poort maakt. Het circuit maakt gebruik van een serieschakeling. Zoals je weet, loopt er bij een serieschakeling geen stroom als er een schakelaar open staat. Omdat de input waardes beiden een schakelaar openzetten (transistor uitzetten) wanneer ze "onwaar" zijn, zal er alleen stroom lopen als beide inputs "waar" zijn. Door spanning te zetten op draden A en B kan je stroom laten lopen. Wanneer er spanning staat op zowel A als B, zal het lampje gaan branden en komt er spanning te staan op draad C. 

.. figure:: _media/EnPoort.jpg    
    :alt: En-poort
    :width: 500
    :align: center

    Voorbeeld van een elektrische en-poort.

|

**Elektrische OR-poort**

De of-poort lijkt erg op de en-poort, maar de transistors worden nu in parallel gezet in plaats van in serie. Dit zorgt ervoor wanneer er ook maar 1 transistor is geactiveerd, het signaal al door wordt gegeven! Als beide inputs 'waar' zijn wordt het signaal ook doorgegeven.

.. figure:: _media/OrPoort.png    
    :alt: xor poort
    :width: 400px
    :align: center

    Voorbeeld van een elektrische of-poort.



.. admonition:: info
   :class: margin

   Wil je weten hoe je de niet-machine en xor-machine daadwerkelijk maakt als circuit? Lees dan dit stukje:   :doc:`Hoe maak je poorten? <LogicaPoorten>`


Het ontwerpen van een optelmachine
--------------------------------------

In het blok hieronder zie je een optelmachine. Aan het einde van deze paragraaf zal je de innerlijke werking van een simpele versie van deze machine zelf hebben ontworpen!

|

.. diagram:: BitAddition

|

Laten we eerst kijken naar hoe we ookalweer handmatig binaire getallen kunnen optellen:

|

.. diagram:: BitAdditionSteps

|

Als je naar de stappen hieronder kijkt is er eigenlijk maar 1 echte denkstap die telkens gedaan wordt: per kolom worden de 2 bits van de 2 getallen opgeteld, eventueel samen met een onthouden 1 in het bovenste grijze vak. Met deze 3 bits worden 2 bits berekend: de antwoord bit en de onthoud bit. De antwoord bit is de bit die in het antwoordvakje blijft staan. De 

Alle andere stappen gaan over welke bit vervolgens waarheen moet gaan. De machine die wij gaan ontwerpen moet deze stap kunnen maken. Eerst gaan we een machine ontwerpen die enkel de 2 bits van de 2 getallen optelt. Vervolgens gaan we een machine maken die ook de onthouden bit mee kan nemen.

Onze eerste machine krijgt 2 bits binnen: een bit van het eerste getal (A) en een bit van het tweede getal (B). Onze machine geeft vervolgens een getal van 2 bits terug, die gelijk is aan de som van A en B. Voor beide bits geldt dat ze berekend kunnen worden door A en B door een enkele logische poort te halen. 

.. figure:: _media/TweeBitsOptelMachine.jpg    
    :alt: Optelmachine voor 2 bits
    :width: 500
    :align: center

    Optelmachine voor 2 bits  **TODO de simpele versie bovenop zetten**

Hierbij zijn de twee vraagtekens logische poorten. Nu moeten we enkel nog uitzoeken welke dan precies. Dit ga je in de komende opdracht doen!

.. admonition:: Opdracht 1
    :class: tip
    
    Wat zijn alle mogelijke resultaten wanneer je 2 bits (A en B) optelt? 

.. admonition:: Opdracht 2
    :class: tip
    
    Hoeveel bits heb je nodig zodat elk mogelijke antwoord opgeslagen kan worden?
    Tip: Met 1 bit kan je alleen 0 en 1 opschrijven, terwijl je met 8 bits bijvoorbeeld al de getallen 0 tot en met 255 (:math:`2^{8}-1`) kan opslaan.


.. admonition:: Opdracht 3
    :class: tip

    | A = een bit van het eerste getal
    | B = een bit van het tweede getal
    | D-0 = de nulde bit van A + B
    | D-1 = de eerste bit van A + B

    Stel dat A gelijk is aan 1 en B gelijk is aan 0.
    A + B is dan ook gelijk aan 1. Als je dit getal opschrijft met 2 bits krijg je :math:`1_2 = 01_2`. D-1 is dan dus gelijk aan 0. D-0 is gelijk aan 1.

    Vul de onderstaande waarheidstabel verder in:
    
    =============== =============== =============== ===============
    A               B               D-1             D-0      
    =============== =============== =============== ===============
    0               0               ?               ?              
    0               1               ?               ?              
    1               0               0               1              
    1               1               ?               ?              
    =============== =============== =============== ===============

.. admonition:: Opdracht 4
    :class: tip

    We willen voor zowel de nulde als de eerste antwoordbit een logische poort vinden die ze kan uitrekenen aan de hand van A en B.
    Vul de volgende twee waarheidstabellen in aan de hand van de tabel in opdracht 3:

    
    | A = een bit van het eerste getal
    | B = een bit van het tweede getal
    | D-0 = de nulde bit van A + B
    | D-1 = de eerste bit van A + B

    Voor de nulde antwoordbit:

    =============== =============== ===============
    A               B               D-0      
    =============== =============== ===============
    0               0               ?              
    0               1               ?              
    1               0               1              
    1               1               ?              
    =============== =============== ===============

    Voor de eerste antwoordbit:

    =============== =============== ===============
    A               B               D-1      
    =============== =============== ===============
    0               0               ?              
    0               1               ?              
    1               0               1              
    1               1               ?              
    =============== =============== ===============

    |

    Met welke poort komt de waarheidstabel van de nulde antwoordbit overeen? En met welke poort komt de waarheidstabel van de eerste antwoordbit overeen?

.. admonition:: Opdracht 5
    :class: tip

    Maak het circuit voor onze machine hieronder:

    | A = een bit van het eerste getal
    | B = een bit van het tweede getal
    | D-0 = de nulde bit van A + B
    | D-1 = de eerste bit van A + B

    .. logic::
        :mode: Design
        :showonly: and or xor not
        :height: 400

        {
            v: 8,
            opts: {showOnly: ['in', 'out', 'and', 'or', 'xor', 'not']},
            components: {
                in0: {type: 'in', pos: [65, 100], id: 0, name:'A'},
                in1: {type: 'in', pos: [65, 300], id: 1, name:'B'},
                out1: {type: 'out', pos: [550, 100], id: 3, name:'D-1'},
                out0: {type: 'out', pos: [550, 300], id: 2, name:'D-0'},

            }
        }

    Kijk of je met de input uit rijen van de tabel in opdracht 3 inderdaad ook de output krijgt uit die rij. Krijg je met A = 1 en B = 0 inderdaad D-1 = 0 en D-0 = 1?

We hebben nu met slechts 2 poorten een optelmachine gemaakt! Aangezien we ook al weten hoe we de logische poorten kunnen bouwen als elektrisch onderdeel, kunnen we nu de schakeling ontwerpen die voor ons deze som kan uitrekenen:

**TODO SCHAKELING MAKEN**

Dit is echter nog niet genoeg om twee willekeurige getallen op te tellen. Daarvoor moeten we een versie van deze machine maken die ook nog eens een derde bit meeneemt die de eventuele onthouden 1 voorstelt. We gaan deze machine ontwerpen in 2 delen: Een deel om de nulde en een deel om de eerste antwoordbit te berekenen. 

.. admonition:: Opdracht 6
    :class: tip

    Laten we eerst kijken naar hoe onze machine zich precies moet gaan gedragen. Vul de volgende waarheidstabel in:

    | A = een bit van het eerste getal
    | B = een bit van het tweede getal
    | C = een bit die eventueel onthouden is van een vorige stap

    | D-0 = de nulde bit van A + B + C
    | D-1 = de eerste bit van A + B + C

    =============== =============== =============== =============== ===============
    A               B               C               D-1             D-0                 
    =============== =============== =============== =============== ===============
    ...             ...             ...             ...             ... 
    =============== =============== =============== =============== ===============

.. admonition:: Opdracht 7
    :class: tip
    
    Hieronder staan 3 logische schakelingen die D-0 proberen te berekenen. Welke is de juiste?

    | A)

    .. logic::
        :mode: Design
        :showonly: and or xor not
        :height: 400

        {
            v: 8,
            components: {
                in0: {type: 'in', pos: [65, 100], id: 9, name:'A'},
                in1: {type: 'in', pos: [65, 200], id: 10, name:'B'},
                in2: {type: 'in', pos: [65, 300], id: 13, name:'C'},
                out1: {type: 'out', pos: [550, 200], id: 12, name:'D-0'},
                xor0: {type: 'xor', pos: [226, 150], in: [14, 15], out: 16},
                xor1: {type: 'xor', pos: [388, 225], in: [17, 18], out: 19},
            },
            wires: [[19, 12], [16, 18], [10, 15], [9, 14], [13, 17]]
        }

    | B)

    .. logic::
        :mode: Design
        :showonly: and or xor not
        :height: 400

        {
            v: 8,
            components: {
                in0: {type: 'in', pos: [65, 100], id: 9, name:'A'},
                in1: {type: 'in', pos: [65, 200], id: 10, name:'B'},
                in2: {type: 'in', pos: [65, 300], id: 13, name:'C'},
                out1: {type: 'out', pos: [550, 200], id: 12, name:'D-0'},
                xor0: {type: 'or', pos: [226, 150], in: [14, 15], out: 16},
                xor1: {type: 'or', pos: [388, 225], in: [17, 18], out: 19},
            },
            wires: [[19, 12], [16, 18], [10, 15], [9, 14], [13, 17]]
        }
    
    | C)

    .. logic::
        :mode: Design
        :showonly: and or xor not
        :height: 400

        {
            v: 8,
            components: {
                in0: {type: 'in', pos: [65, 100], id: 9, name:'A'},
                in1: {type: 'in', pos: [65, 200], id: 10, name:'B'},
                in2: {type: 'in', pos: [65, 300], id: 13, name:'C'},
                out1: {type: 'out', pos: [550, 200], id: 12, name:'D-0'},
                xor0: {type: 'and', pos: [226, 150], in: [14, 15], out: 16},
                xor1: {type: 'not', pos: [388, 225], in: [17, 18], out: 19},
            },
            wires: [[19, 12], [16, 18], [10, 15], [9, 14], [13, 17]]
        }




Modules
-----------------------------------------

Door logische poorten en losse onderdeeltjes zoals weerstanden aan elkaar te schakelen kunnen we modules maken. 
Modules zijn een brede term voor onderdelen 
die een specifieke taak kunnen uitvoeren binnen je stroomnetwerk. 
Een simpele variant hiervan is een H-brug. Dit wordt gebruikt om de stroomrichting door een draad 
om te kunnen keren. In het plaatje hieronder zie je een motor M met daaromheen de H-brug. Zoals je ziet kunnen 
we kiezen aan welke kant de stroom binnenkomt en aan welke kant de stroom weggaat: We kunnen schakelaars s1 en s4 OR schakelaars s2 en s3 tegelijk sluiten 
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