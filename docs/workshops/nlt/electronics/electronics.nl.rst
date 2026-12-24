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

In het diagram hieronder zie je dat een bepaalde hoeveelheid geschreven kan worden op meerdere manieren. Het talstelsel bepaalt alleen maar hoe je een bepaalde hoeveelheid opschrijft, niet hoeveel je van iets hebt. Wij gebruiken dus talstelsel (base) 10, maar je kan ook talstelsel 2 of bijvoorbeeld Romeinse cijfers gebruiken om een hoeveelheid te beschrijven.

|

.. diagram:: BitCounter

|

In het diagram hierboven zie je dat elk cijfer in de talstelsels een geel bolletje in de linkerbovenhoek heeft. Dit hebben we erbij gezet om het makkelijk te maken om te zien hoeveel elk cijfer waard is. We noemen in het vervolg het minst significante cijfer (het meest rechtse cijfer) het nulde cijfer, het cijfer links daarvan het eerste cijfer, enzovoort. Bij base 10 is het nulde vak 1 waard en elk vak daar links van steeds 10 keer meer.  

Kijk bijvoorbeeld naar :math:`342`. Het nulde cijfer voegt :math:`2 \cdot 10^0 = 2 \cdot 1 = 2` aan het totaal toe. Het eerste cijfer (de 4) voegt :math:`4 \cdot 10^1 = 40` toe aan het totaal. Op dezelfde manier voegt het tweede cijfer :math:`3 \cdot 10^2 = 300` aan het totaal toe. Merk op dat we het nulde vak het nulde heet omdat de waarde gelijk is aan 10 tot de macht nul. De waarde van het eerste vak komt overeen met tien tot de macht één, enzovoort. In het vervolg schrijven we in de gele bolletjes niet meer de machten, maar schrijven we het getal gewoon uit. Dit leest wat makkelijker. :math:`2^3` wordt dus bijvoorbeeld :math:`8`.


We gaan in het vervolg het talstelsel (de base) waarin een getal is geschreven in de rechteronderhoek van een getal zetten waar nodig, zoals :math:`43_{10}` en :math:`101_{2}`. Dit hoeft niet met elk getal, maar is soms handig om aan te geven in welk stelsel je werkt. 

Bij binaire getallen is het nulde cijfer ook 1 waard. Elk cijfer links daarvan is echter steeds 2 keer zoveel waard in plaats van 10 keer zoveel. Kijk bijvoorbeeld naar :math:`1101_{2}`: het nulde cijfer voegt :math:`1 \cdot 2^0 = 1 \cdot 1 = 1` toe aan het totaal. Het eerste cijfer links daarvan voegt :math:`1 \cdot 2^1 = 2` toe aan het totaal. Het tweede cijfer voegt :math:`0 \cdot 2^2 = 0` toe aan het totaal. Het derde cijfer voegt :math:`1 \cdot 2^3 = 8` toe aan het totaal. 1 + 2 + 0 + 8 = 11 dus :math:`1101_{2}` in base 10 is 11.

Bij Romeinse getallen heb je geen gele bolletjes, want het is helemaal geen plaatsgebonden stelsel. De positie van een "X" of "I" betekent alleen iets relatief aan de andere cijfertjes in het getal. Een "X" voor een "I" betekent bijvoorbeeld dat je 10 en 1 optelt, terwijl een "X" achter een "I" betekent dat je de 1 van de 10 aftrekt. Romeinse getallen hebben ook geen 0. Dit is immers alleen nodig bij ons om een bepaalde plek leeg te laten, maar bij Romeinse getallen is dat dus helemaal niet nodig. Je hoeft dus niet per se een stelsel zoals base 10 of 2 te gebruiken, maar het maakt de integratie met elektronica wel een stuk makkelijker. Elke transistor komt simpelweg overeen met 1 bit.

In het diagram hieronder kan je zelf een binair getal maken door op de bits te klikken. Probeer eens om het binaire getal :math:`0101_{2}` te maken. Welke hoeveelheid is dat in base 10? Je kan ook proberen om het binaire getal :math:`1111_{2}` te maken, dat is het grootste getal dat je met 4 bits kan krijgen.

|

.. diagram:: BitFlipper

|

.. admonition:: Opdracht 1
    :class: tip

    Probeer de getallen 0 tot en met 15 in het diagram hierboven te maken.

.. admonition:: Opdracht 2
    :class: tip

    Schrijf de volgende getallen met de hand uit in base 2: 0, 1, 2, 3, 5, 6, 11 en 16.



Als je een binair getal opschrijft met een bepaald aantal bits, kan je je afvragen wat de grootste hoeveelheid is die je dan kan opschrijven. Een binair getal met 2 bits kan bijvoorbeeld maximaal :math:`11_2 = 2^{1}_{10} \cdot 1  + 2^{0}_{10} \cdot 1 = 3_{10}` zijn.

.. admonition:: Extra verdieping
   :class: margin

   Wil je weten hoe je deze formule wiskundig kan afleiden? Lees dan dit korte stukje:  :doc:`Wiskundige afleiding van M. <BitFormuleAfleiding>`
  
Er is een simpele formule die we kunnen gebruiken om de maximale waarde van een getal bestaande uit een n aantal bits te berekenen.

.. math::
    
    M = 2^{n}-1

Met 2 bits kan je dus inderdaad maximaal :math:`M = 2^{2} - 1 = 3` hebben. Met 8 bits wordt dat  :math:`M = 2^{8} - 1 = 255`.



.. admonition:: Opdracht 3
    :class: tip

    Met 4 bits kan je 16 verschillende getallen representeren (:math:`2^{4}`). Hoezo heeft het getal 16 in base 2 dan 5 bits nodig (:math:`16_{10} = 10000_{2}`)? 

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

Computers slaan niet alleen getallen op, maar maken ook berekeningen (vandaar de naam 'computer': letterlijk vertaald betekent het rekenaar). In deze paragraaf gaan we kijken naar hoe je zelf binaire getallen kan optellen. Vervolgens gaan we later kijken hoe we een computer hetzelfde kunnen laten doen.

Binaire getallen optellen is niet moeilijker dan getallen in base 10. We gaan kort kijken naar de manier die je op de basisschool geleerd hebt om getallen op te tellen, en passen die dan toe op binaire getallen. Onthoud voor het volgende deel dat het meest rechtse cijfer het nulde cijfer genoemd wordt, het cijfer links daarvan het eerste, enzovoort.

Wanneer je bijvoorbeeld de getallen :math:`17_{10}` en :math:`29_{10}` wil optellen (in base 10) kan je eerst met de nulde getallen berekenen dat :math:`7 + 9` gelijk is aan 16. Je schrijft de 6 op als nulde cijfer van het antwoord en onthoudt de 1. Om het eerste cijfer uit te rekenen doe je :math:`1 + 2` (van 17 en 29) :math:`+ 1` (die je onthield) :math:`= 4`. Je schrijft de 4 op als eerste cijfer en je hebt het antwoord: 46. Dit herken je waarschijnlijk wel. In het diagram hieronder kan je nog een keer kijken hoe de stappen eruit zien voor bijvoorbeeld :math:`517_{10} + 845_{10}`. Hierbij zijn de getallen geschreven in de groene en rode rijen en wordt een 1 die moet worden onthouden in de grijze rij gezet.


|

.. diagram:: BitAdditionStepsBase10Copy

|

Zoals hierboven gezegd, kan optellen bij binaire getallen met exact dezelfde stappen gedaan worden. Kijk bevoorbeeld naar :math:`2_{10}` + :math:`3_{10}` in base 2. De getallen schrijf je respectievelijk als :math:`10_{2}` en :math:`11_{2}` in base 2.  Eerst tellen we de nulde cijfers op: :math:`0 + 1 = 1_{2}`. We schrijven de 1 op als nulde cijfer van het antwoord. Vervolgens tellen we de eerste cijfers op: :math:`1 + 1 = 10_{2}`. We schrijven de 0 op als eerste cijfer van het antwoord en onthouden de 1. Omdat er geen tweede cijfers zijn, schrijven we de 1 die we onthouden hebben op als tweede cijfer van het antwoord. Het antwoord is dus :math:`101_{2}`, wat gelijk is aan :math:`5_{10}`. In het diagram hieronder kan je nog een keer kijken hoe de stappen eruit zien voor bijvoorbeeld :math:`110_{2} + 111_{2}`.

|

.. diagram:: BitAdditionSteps

|


In de komende opdrachten gaan we oefenen met het omschrijven van getallen tussen base 2 en base 10, en het optellen van binaire getallen.

.. admonition:: Opdracht 5
    :class: tip

    Reken de som van :math:`10_{2}` en :math:`111_{2}` uit in base 2. Volg voor deze vraag dezelfde stappen als in het diagram hierboven.
   
.. admonition:: Opdracht 6
    :class: tip

    Zet de getallen :math:`10_{2}` en :math:`111_{2}` om naar base 10.


.. admonition:: Opdracht 7
    :class: tip

    Tel de getallen van je antwoord bij opdracht 6 bij elkaar op en zet het antwoord weer om naar base 2. Is het antwoord hetzelfde als bij opdracht 5?

.. admonition:: Opdracht 8
    :class: tip

    Reken de som van :math:`1011_{2}` en :math:`1001_{2}` uit in base 2 en zet het om antwoord om naar base 10.

.. admonition:: Opdracht 9
    :class: tip

    Zet nu weer eerst :math:`1011_{2}` en :math:`1001_{2}` om naar base 10 en tel ze op. Komt dit overeen met je antwoord bij opdracht 8?



Logische poorten en waarheidstabellen
-----------------------------------------


.. logic::
   :mode: Full
   :height: 500

|

Je weet nu wat binaire getallen zijn en hoe je ze zelf kan optellen, maar het is nog een raadsel hoe je een computer kan bouwen die dat ook kan. Om te snappen hoe dat in zijn werk gaat, moeten we eerst kijken naar een belangrijk concept dat erg veel in computers wordt gebruikt. Dit zijn logische poorten (*logic gates*). Dat zijn componenten die een simpele logische denkstap kunnen uitvoeren. We gaan eerst kijken naar wat een logische poort precies doet, en later kijken hoe we ze kunnen bouwen als elektrische schakeling. Door verschillende simpele logische poorten te combineren kan je complexe problemen oplossen.

Logische poorten werken niet direct met getallen, maar met beweringen. Een bewering is een stelling die "waar" of "onwaar" kan zijn. De "waarheid" van een bewering heet de *truth value* of kan aangeduid worden als de "waarde" van een bewering. Een bewering kan bijvoorbeeld zijn: "Het is vandaag maandag". De waarde hiervan is "waar" op maandag, en "onwaar" op alle andere dagen. Een logische poort kan aan de hand van de waarde van een invoerbewering de waarde van een uitvoerbewering beredeneren. Zo heb je een poort die altijd de tegenovergestelde waarde teruggeeft: wanneer je de waarde van de bewering "Het is vandaag maandag" als invoer aan deze poort geeft, krijg je terug wat de waarde is van de bewering "Het is vandaag NIET maandag". Deze poort heet een NOT-poort. Logische poorten worden vaak gebruikt om denkstappen uit te voeren met binaire cijfers. Dan is "waar" gelijk aan 1 en "onwaar" gelijk aan 0.

|

**De NOT-poort**

De poort die de waarde van "De invoerbewering is niet waar" kan beredeneren heet dus de NOT-poort. Deze poort krijgt als invoer een waarde van een bewering "A" ("waar" of "onwaar") en geeft het tegenovergestelde terug. Je noteert het gebruik van een NOT-poort met het Engelse woord voor "niet" als B = NOT A. Je kan het dus lezen als "B is waar als A niet waar is, en andersom". Hieronder zie je het gebruikelijke icoon van een NOT-poort. Probeer maar eens op de invoer-bit aan de linkerkant te klikken en kijk wat er gebeurt met de uitvoer. Onthoud dat 1 en 0 respectievelijk overeenkomen met "waar" en "onwaar".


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


Om het gedrag van een logische poort te beschrijven, worden waarheidstabellen gebruikt. Dit zijn tabellen die voor elke mogelijke invoer van de poort de resulterende uitvoer laten zien. Per regel staat 1 combinatie van een mogelijke invoer en de bijbehorende uitvoer. In een waarheidstabel staan op elke regel dus waardes die allemaal tegelijk kunnen voorkomen. Je komt dus nooit een regel tegen waar een invoerbewering genaamd A "waar" is en "NOT A" ook waar is, aangezien deze nooit tegelijk waar kunnen zijn! De waarheidstabel van de NOT-poort is als volgt:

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

Deze 2 regels lees je dus als volgt:

| Als "A" onwaar is, dan is "B" waar.
| Als "A" waar is, dan is "B" onwaar.

In het vervolg gaan we binaire cijfers gebruiken in plaats van waar en onwaar in de tabellen. Hier is bijvoorbeeld de NOT-poort in de binaire representatie:

============== ==============
NOT-poort: B = NOT A
-----------------------------
A (in)         B (uit)
============== ==============
0              1      
1              0
============== ==============

Bij waarheidstabellen maakt de volgorde van de regels niet uit. Je kan de tabel van de NOT-poort ook schrijven met op de eerste rij een 1 als waarde voor A zoals hieronder. Het gaat erom dat alle mogelijke invoercombinaties in de tabel staan, en dat elke regel de bijbehorende uitvoer ernaast heeft staan.

================= =================
NOT-poort (alternatieve volgorde)
-----------------------------------
A (in)            B (uit)
================= =================
1                 0      
0                 1
================= =================

|

**De AND-poort**

De AND-poort krijgt twee beweringen als invoer (A en B), en vertelt je dan de waarde van de bewering "Beweringen A en B zijn waar". Die uitvoerbewering noemen we hier C. Het geeft dus de waarde "waar" terug als beweringen A en B "waar" zijn, en geeft "onwaar" terug als een of beide van de invoerbeweringen gelijk zijn aan "onwaar". Je kan een AND-poort noteren met het Engelse woord voor "en" als C = A AND B.  Je leest het dus als "C is alleen waar als A en B waar zijn". Hieronder zie je het icoon die bij de AND-poort hoort. Probeer weer te klikken op de invoer-bits aan de linkerkant en kijk wat er gebeurt met de uitvoer aan de rechterkant.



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

Eerder heb je al gelezen dat de volgorde van de regels niet uitmaakt, maar er is wel een afspraak over de volgorde van de regels die handig is om te volgen: de waarde van de bits op volgorde van klein naar groot zetten. Hiervoor lees je de invoerbits als 1 binair getal. Als A gelijk is aan 1 en B gelijk is aan 0 is dat getal bijvoorbeeld :math:`10_2 = 2`. In de bovenstaande tabel is dit ook gedaan: Eerst 00, dan 01, dan 10, en ten slotte 11. Ook als je meer of minder dan 2 invoerbits hebt blijft dit handig.

|

**De OR-poort**

Deze poort vertelt je of de waarde van "Bewering A en/of B is waar.". Deze geeft enkel "waar" terug als ten minste 1 van de 2 gegeven beweringen waar is en ook als beide beweringen waar zijn. Je noteert dit met het Engelse woord voor "of" als C = A OR B. Je leest dit dus als "C is waar als A en/of B waar zijn". Hieronder zie je het icoon van de OR-poort. Probeer weer de invoer te veranderen en kijk wat er gebeurt met de uitvoer.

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


Het aantal rijen dat een waarheidstabel heeft is gelijk aan het aantal combinaties van waardes van de invoerbeweringen die je kan hebben. Als er maar één bewering aan de poort wordt gegeven, zijn er maar 2 mogelijkheden van de invoerwaarde: waar en onwaar. Deze tabel heeft dan dus 2 rijen. Als er 2 beweringen worden gegeven heb je 4 rijen nodig aangezien er 4 situaties zijn: bewering A kan twee dingen zijn (waar en onwaar) en bewering B kan twee dingen zijn. Samen geeft dat 4 mogelijke situaties.

.. admonition:: Opdracht 12
    :class: tip

    Hoeveel rijen heeft een waarheidstabel als er 3 beweringen als invoer worden gegeven? En wat als er 4 worden gegeven?

.. admonition:: Opdracht 1
    :class: tip 

    Kan je een formule bedenken die je kan vertellen hoeveel rijen je nodig hebt gegeven dat je een hoeveelheid n aan invoerbeweringen hebt? Je kan ter inspiratie kijken naar de formule voor de maximale waarde van een bepaald aantal bits op deze pagina: :doc:`Een wiskundige afleiding van de maximale waarde van een binair getal <BitFormuleAfleiding>`.
|


Logische poorten samenvoegen
------------------------------------------

Nu weet je wat logische poorten zijn: simpele wiskundige "machines" die een eenvoudige denkstap kunnen maken. Zo'n onderdeeltje komt echter nog lang niet bij de denkcapaciteit van een computer in de buurt. Om te begrijpen hoe een computer aan zijn rekenkracht komt, moeten we teruggaan naar een zin uit de inleiding van dit hoofdstuk: "Elk elektrisch apparaat is in de kern gemaakt met vele simpele onderdelen die op de juiste manier aan elkaar zijn aangesloten.". Bij een computer zijn veel van deze onderdelen varianten op de logische poorten die jij nu kent! Er zitten miljarden logische poorten in een standaard computer, maar met slechts enkele poorten kan je al interessante denkstappen maken. In de komende paragrafen gaan we hier dieper op in.

|

**XOR-poort**

Door poorten aan elkaar te koppelen kunnen we steeds complexere denkstappen maken. Door de AND-, NOT- en OR-poorten te combineren kunnen we bijvoorbeeld de XOR-poort krijgen. XOR staat voor *exclusive or*. De XOR-poort  lijkt erg op de OR-poort, behalve dat het geen "waar" teruggeeft als beide invoerbeweringen waar zijn. Deze poort beoordeelt de bewering "Precies een van deze twee beweringen is waar". Je noteert een XOR-poort als "C = A XOR B". Je leest dit als "C is waar als A of B waar is, maar niet beide". Hieronder zie je het icoontje die bij de XOR-poort hoort. Er werd net geschreven dat de XOR-poort gemaakt kan worden door andere poorten te combineren, maar we kijken nu eerst hoe een XOR-poort zich gedraagt. Hierna gaan we kijken hoe we de poort daadwerkelijk kunnen maken met behulp van de andere poorten. Probeer hieronder weer de invoer te veranderen en kijk wat er met de uitvoer gebeurt.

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



.. admonition:: Opdracht 10
    :class: tip

    Maak de waarheidstabel van een XOR-poort. Je kan hiervoor het diagram van hierboven gebruiken.
    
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


.. admonition:: Opdracht 10.5 (uitdagend)
    :class: tip

    Een XOR-poort kan worden gemaakt met 1 OR-, 2 NOT- en 2 AND-poorten. Hieronder staan deze poorten en de invoer en uitvoer al, maar de verbindingen ontbreken nog. Maak de juiste verbindingen zodat je het gedrag van een XOR-poort hebt. Leg ook uit waarom deze poorten het gedrag van een XOR-poort creeëren.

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


Door steeds complexere poorten op deze manier te definiëren kunnen we steeds complexere denkstappen uitvoeren zonder dat we steeds elke denkstap hoeven te beschrijven met AND-, OR- en NOT-poorten. Als we de XOR-poort bijvoorbeeld niet zouden hebben gedefinieerd, zou je dus niet A XOR B schrijven, maar (A AND (NOT B)) OR ((NOT A) AND B). Je ziet dat het dus heel nuttig is om verschillende poorten aan elkaar te koppelen en ze tot nieuw onderdeel te benoemen.

|

**Een eenvoudige denkende machine**

We gaan nu een combinatie van poorten bedenken dat ons kan vertellen of we buiten nat zouden worden. Het beredeneert de waarde van de bewering "Ik zou buiten nat worden". Dit moeten de poorten in dit voorbeeld doen aan de hand van twee beweringen: "Het is buiten droog" en "Ik heb een paraplu bij me". We blijven droog als het droog is buiten of als we een paraplu bij ons hebben (of als beide het geval zijn). Als tenminste een van de twee beweringen waar zijn is de bewering "Ik zou buiten droog blijven." dus ook waar. Misschien zie je al welke poort we kunnen gebruiken om deze denkstap uit te voeren, kijk maar naar de waarheidstabel hieronder. let op: de regels zijn heir expres op een volgorde gezet die niet onze eerdere afspraak naleeft om het je wat moeilijker te maken.

| A = Het is buiten droog.
| B = Ik heb een paraplu bij me.
| C = Ik zou buiten droog blijven.

=============== =============== ===============
C = A ? B                   
-----------------------------------------------
A (in)          B (in)          C (uit) 
=============== =============== ===============
0               1               1      
1               0               1      
1               1               1      
0               0               0      
=============== =============== ===============

Kijk of je de combinatie van rijen uit de bovenstaande waarheidstabel herkent. Welke poort kunnen we gebruiken voor deze denkstap? 

| A) NOT-poort
| B) AND-poort
| C) OR-poort
| D) XOR-poort

.. dropdown:: Antwoord
    :color: info
    :icon: light-bulb

    Het juiste antwoord is C. Deze waarheidstabel hoort bij een OR-poort! Elke regel die in onderstaande tabel staat staat ook in de tabel die ons gewenste gedrag weerspiegelt.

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

We weten nu echter nog niet direct of onze bewering "Ik zou buiten nat worden." klopt. Daarvoor moeten we de bewering die uit onze poort komt ook nog eens door een NOT-poort halen. Immers, de bewering dat je nat wordt is gelijk aan het tegenovergestelde van de bewering dat je droog blijft. In de volgende opdracht ga je de waarheidstabel maken om te ontdekken wanneer de bewering dat je nat wordt klopt en wanneer niet.

We noemen de bewering "Ik zou buiten nat worden." bewering D. Om D te kunnen berekenen kunnen we 2 formules gebruiken:

| C = A OR B
| D = NOT C

We kunnen dit ook korter opschrijven in één regel door de formule voor C tussen haakjes te zetten en in de formule voor D te stoppen:

| D = NOT (A OR B)

.. admonition:: Opdracht 11
    :class: tip

    Maak een waarheidstabel die als invoer onze twee originele beweringen heeft en als uitvoer onze bewering "Ik zou buiten nat worden" heeft. De derde kolom met C is niet per se nodig, maar kan handig zijn als tussenstap voor het invullen van de tabel. Vul de tabel in met eenen en nullen.
        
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

    Ontwerp de samenstelling van logische poorten die D kan berekenen aan de hand van A en B. De invoer- en uitvoer-bits staan er al, je hoeft alleen de juiste poorten in het gebied te slepen en de juiste connecties te maken tussen de poorten en de bits.
    
    | A = Het is buiten droog.
    | B = Ik heb een paraplu bij me.
    | D = Ik zou buiten nat worden.

    | D = NOT (A OR B)

    .. logic::
        :mode: Design
        :showonly: in out and or xor not
        :height: 400

        {
            v: 8,
            opts: {showOnly: ['in', 'out', 'and', 'or', 'xor', 'not'], showGateTypes: true, animateWires: true},

            components: {
                in0: {type: 'in', pos: [65, 100], id: 0, name:'A'},
                in1: {type: 'in', pos: [65, 300], id: 1, name:'B'},
                out0: {type: 'out', pos: [550, 200], id: 2, name:'D'},
            }
        }



De uitdrukking uit opdracht 11 "D = NOT (A OR B)" is redelijk lang. Hier is een betere term voor gedefinieerd: de NOR-poort. Deze gedraagt zich precies het zelfde als het resultaat van een OR-poort door een NOT-poort te halen. Op een vergelijkbare manier is de NAND-poort gedefinieerd: "D = NOT (A AND B)". In de praktijk worden NOR- en NAND-poorten meer gebruikt dan OR- en AND-poorten in computers. Dat komt doordat ze met minder transistors te maken zijn: een AND-poort is in praktijk vaak een NAND-poort met nog een NOT-poort erachter. 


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



.. admonition:: Opdracht 15 (uitdagend)
    :class: tip


    We gaan een nieuwe poort bedenken. Deze poort geven we 3 beweringen als invoer, en geeft de waarde van "Bewering A en/of B zijn waar en bewering C is waar" terug. Deze bewering noemen we "D".

    Schrijf de formule op van bewering D.
    
    | A,B,C zijn de invoerbeweringen
    | D = "Bewering A en/of B zijn waar en bewering C is waar"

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
            opts: {showOnly: ['in', 'out', 'and', 'or', 'xor', 'not'], showGateTypes: true, animateWires: true},

            components: {
                in0: {type: 'in', pos: [65, 90], id: 0, name:'A'},
                in1: {type: 'in', pos: [65, 180], id: 1, name:'B'},
                in2: {type: 'in', pos: [65, 270], id: 2, name:'C'},
                out0: {type: 'out', pos: [550, 180], id: 3, name:'D'},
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



Het ontwerpen van een optelmachine
--------------------------------------

In het diagram hieronder zie je een optelmachine. Deze machine krijgt twee binaire getallen gegeven, een rode en een groene, en telt ze samen op. Aan het einde van deze paragraaf zal je de innerlijke werking van een simpele versie van deze machine zelf hebben ontworpen!

.. TODO REMOVE the base switcher in the svg underneath
|

.. diagram:: BitAddition

|

We hebben in een eerdere paragraaf gezien hoe we zelf binaire getallen kunnen optellen. Deze zelfde manier kunnen we ook gebruiken in een computer. Laten we eerst kijken naar hoe we ookalweer handmatig binaire getallen kunnen optellen:

|

.. diagram:: BitAdditionSteps

|


Als je naar de stappen hierboven kijkt is er eigenlijk maar 1 echte denkstap die telkens gedaan wordt: per kolom wordt 1 bit van het groene en 1 bit van het rode getal opgeteld, eventueel samen met een onthouden 1 in het bovenste grijze vak. Kijk bijvoorbeeld naar stap 5. Hier zijn de groene 1, rode 1 en grijze 0 (leeg vak = 0 in dit geval) opgeteld. Daar komt een binair getal van twee bits uit: in dit geval :math:`10_2`. De nulde bit (de 0) blijft staan, en de eerste bit (de 1) wordt in stap 6 verplaatst naar het grijze vak van de volgende kolom. Dit is namelijk de onthouden bit. In deze paragraaf willen we een machine maken die deze 2 bits kan berekenen. We gaan de nulde uitvoerbit :math:`U_0` noemen, en de eerste uitvoerbit :math:`U_1`.

Voordat we een machine gaan maken die 3 bits kan optellen, gaan we een machine maken die enkel een bit van het groene en een bit van het rode getal kan optellen. We negeren de onthouden invoerbit even.

Deze machine krijgt dus 2 invoerbits: een bit van het groene getal (A) en een bit van het rode getal (B). Onze machine geeft vervolgens de twee uitvoerbits (:math:`U_1` en :math:`U_0`). Als je een binair getal maakt met als eerste bit de U1 en als nulde bit de :math:`U_0` krijg je de som van A en B.  Voor beide uitvoerbits geldt dat ze beredeneert kunnen worden door de bits A en B door een enkele logische poort te halen. Nu moeten we enkel nog uitzoeken welke dan precies. Dit ga je in de komende opdracht doen!

.. admonition:: Opdracht 1
    :class: tip
    
    Wat zijn alle mogelijke resultaten wanneer je 2 bits (A en B) optelt? 

.. admonition:: Opdracht 2
    :class: tip

    Invoer:

    | A = een bit van het groene getal
    | B = een bit van het rode getal
    
    Uitvoer:

    | :math:`U_1` = de eerste bit van het resultaat van de optelsom met A en B
    | :math:`U_0`= de nulde bit van het resultaat van de optelsom met A en B

    Stel dat A gelijk is aan 1 en B gelijk is aan 0.
    A + B is dan ook gelijk aan 1. Als je dit getal opschrijft met 2 bits krijg je :math:`1_2 = 01_2`. :math:`U_1` is dan dus gelijk aan 0. :math:`U_0` is gelijk aan 1.

    Vul de onderstaande waarheidstabel verder in:
    
    =============== =============== =============== ===============
    A               B               :math:`U_1`     :math:`U_0`      
    =============== =============== =============== ===============
    0               0               ?               ?              
    0               1               ?               ?              
    1               0               0               1              
    1               1               ?               ?              
    =============== =============== =============== ===============

.. admonition:: Opdracht 3
    :class: tip

    Invoer:

    | A = een bit van het groene getal
    | B = een bit van het rode getal
    
    Uitvoer:

    | :math:`U_1` = de eerste bit van het resultaat van de optelsom met A en B
    | :math:`U_0`= de nulde bit van het resultaat van de optelsom met A en B

    We willen voor zowel de nulde als de eerste uitvoerbit een logische poort vinden die ze kan beredeneren aan de hand van A en B.
    Vul de volgende twee waarheidstabellen in aan de hand van de tabel in opdracht 3:
    
    |

    Voor de nulde uitvoerbit :math:`U_0`
    :

    =============== =============== ===============
    A               B               :math:`U_0`     
    =============== =============== ===============
    0               0               ?              
    0               1               ?              
    1               0               1              
    1               1               ?              
    =============== =============== ===============
    |

    Voor de eerste uitvoerbit :math:`U_1`
    :

    =============== =============== ===============
    A               B               :math:`U_1`     
    =============== =============== ===============
    0               0               ?              
    0               1               ?              
    1               0               1              
    1               1               ?              
    =============== =============== ===============

    |

    Met welke poort komt de waarheidstabel van de nulde uitvoerbit :math:`U_0` overeen? En met welke poort komt de waarheidstabel van de eerste uitvoerbit :math:`U_1` overeen?

.. admonition:: Opdracht 4
    :class: tip

    Maak het circuit voor onze machine hieronder:

    Invoer:
    | A = een bit van het groene getal
    | B = een bit van het rode getal
    
    Uitvoer:
    | :math:`U_1` = de eerste bit van het resultaat van de optelsom met A en B
    | :math:`U_0`= de nulde bit van het resultaat van de optelsom met A en B

    .. logic::
        :mode: Design
        :showonly: and or xor not
        :height: 400

        {
            v: 8,
            opts: {showOnly: ['in', 'out', 'and', 'or', 'xor', 'not'], showGateTypes: true, animateWires: true},
            components: {
                in0: {type: 'in', pos: [65, 100], id: 0, name:'A'},
                in1: {type: 'in', pos: [65, 300], id: 1, name:'B'},
                out1: {type: 'out', pos: [550, 100], id: 3, name:'U1'},
                out0: {type: 'out', pos: [550, 300], id: 2, name:'U0'},

            }
        }

    Kijk of je met de invoer uit de regels van de tabel in opdracht 2 inderdaad ook de bijbehorende uitvoer krijgt van die regel. Krijg je met A = 1 en B = 0 inderdaad :math:`U_1` = 0 en :math:`U_0` = 1?

We hebben nu met slechts 2 poorten een optelmachine gemaakt! Als je de elektrische AND-poort gebruikt en een elektronische XOR-poort bouwt door OR-, AND- en NOT-poorten te combineren, kan je dus ook een elektrische optelmachine maken voor 2 bits! Dit zou echter wel heel groot en lastig te lezen zijn, dus laten we het voor nu weg (TODO wel maken om te showen?).

Dit is echter nog niet genoeg om het rode en groene getal op te tellen. Daarvoor moeten we een versie van deze machine maken die ook nog eens een onthouden bit kan meenemen. Net zoals bij onze vorige machine, gaat deze machine twee takken hebben: Een tak om de nulde en een tak om de eerste antwoordbit te berekenen. 

.. admonition:: Opdracht 6
    :class: tip

    Laten we eerst kijken naar hoe onze machine zich precies moet gaan gedragen. Vul de volgende waarheidstabel in:

    Invoer:
    | A = een bit van het groene getal
    | B = een bit van het rode getal
    | C = een bit die eventueel onthouden is van een vorige stap
    
    Uitvoer:
    | :math:`U_1` = de eerste bit van het resultaat van de optelsom met A, B en C
    | :math:`U_0`= de nulde bit van het resultaat van de optelsom met A. B en C


    =============== =============== =============== =============== ===============
    A               B               C               :math:`U_1`     :math:`U_0`                
    =============== =============== =============== =============== ===============
    ...             ...             ...             ...             ... 
    =============== =============== =============== =============== ===============

.. admonition:: Opdracht 7
    :class: tip
    
    Hieronder staan 3 logische schakelingen die :math:`U_0` proberen te berekenen. Welke is de juiste?
    
    | A)

    .. logic::
        :mode: tryout
        :showonly: and or xor not
        :height: 400

        {
            v: 8,
            opts: {showOnly: ['in', 'out', 'and', 'or', 'xor', 'not'], showGateTypes: true, animateWires: true},

            components: {
                in0: {type: 'in', pos: [65, 100], id: 9, name:'A'},
                in1: {type: 'in', pos: [65, 200], id: 10, name:'B'},
                in2: {type: 'in', pos: [65, 300], id: 13, name:'C'},
                out1: {type: 'out', pos: [550, 200], id: 12, name:'U0'},
                and0: {type: 'and', pos: [226, 150], in: [14, 15], out: 16},
                and1: {type: 'and', pos: [388, 225], in: [17, 18], out: 19},
            },
            wires: [[19, 12], [16, 17], [10, 15], [9, 14], [13, 18]]
        }

    | B)

    .. logic::
        :mode: tryout
        :showonly: and or xor not
        :height: 400

        {
            v: 8,
            opts: {showOnly: ['in', 'out', 'and', 'or', 'xor', 'not'], showGateTypes: true, animateWires: true},
            components: {
                in0: {type: 'in', pos: [65, 100], id: 9, name:'A'},
                in1: {type: 'in', pos: [65, 200], id: 10, name:'B'},
                in2: {type: 'in', pos: [65, 300], id: 13, name:'C'},
                out1: {type: 'out', pos: [550, 200], id: 12, name:'U0'},
                xor0: {type: 'xor', pos: [226, 150], in: [14, 15], out: 16},
                xor1: {type: 'xor', pos: [388, 225], in: [17, 18], out: 19},
            },
            wires: [[19, 12], [16, 17], [10, 15], [9, 14], [13, 18]]
        }

    | C)

    .. logic::
        :mode: tryout
        :showonly: and or xor not
        :height: 400

        {
            v: 8,
            opts: {showOnly: ['in', 'out', 'and', 'or', 'xor', 'not'], showGateTypes: true, animateWires: true},
            components: {
                in0: {type: 'in', pos: [65, 100], id: 9, name:'A'},
                in1: {type: 'in', pos: [65, 200], id: 10, name:'B'},
                in2: {type: 'in', pos: [65, 300], id: 13, name:'C'},
                out1: {type: 'out', pos: [550, 200], id: 12, name:'U0'},
                xor0: {type: 'or', pos: [226, 150], in: [14, 15], out: 16},
                xor1: {type: 'or', pos: [388, 225], in: [17, 18], out: 19},
            },
            wires: [[19, 12], [16, 17], [10, 15], [9, 14], [13, 18]]
        }

.. admonition:: Opdracht 8
    :class: tip
    
    Hieronder staan 3 logische schakelingen die :math:`U_1` proberen te berekenen. Welke is de juiste?
    | A)

    .. logic::
        :mode: tryout
        :showonly: and or xor not
        :height: 400

        {
            v: 8,
            opts: {showOnly: ['in', 'out', 'and', 'or', 'xor', 'not'], showGateTypes: true, animateWires: true},
            components: {
                in0: {type: 'in', pos: [65, 100], id: 0, name:'A'},
                in1: {type: 'in', pos: [65, 200], id: 1, name:'B'},
                in2: {type: 'in', pos: [65, 300], id: 2, name:'C'},
                out0: {type: 'out', pos: [560, 200], id: 3, name:'U1'},
                and0: {type: 'xor', pos: [260, 110], in: [16, 17], out: 18},
                and1: {type: 'and', pos: [375, 250], in: [19, 20], out: 21},
                or1: {type: 'xor', pos: [485, 200], in: [22, 23], out: 24},
                or0: {type: 'or', pos: [260, 190], in: [25, 26], out: 27},
            },
            wires: [[0, 16], [1, 17], [2, 20], [18, 22], [21, 23], [24, 3], [27, 19], [0, 25], [1, 26]]
        }
    
    | B)

    .. logic::
        :mode: tryout
        :showonly: and or xor not
        :height: 400

        {
            v: 8,
            opts: {showOnly: ['in', 'out', 'and', 'or', 'xor', 'not'], showGateTypes: true, animateWires: true},
            components: {
                in0: {type: 'in', pos: [65, 100], id: 0, name:'A'},
                in1: {type: 'in', pos: [65, 200], id: 1, name:'B'},
                in2: {type: 'in', pos: [65, 300], id: 2, name:'C'},
                out0: {type: 'out', pos: [560, 200], id: 3, name:'U1'},
                and0: {type: 'and', pos: [260, 110], in: [16, 17], out: 18},
                and1: {type: 'and', pos: [375, 250], in: [19, 20], out: 21},
                or1: {type: 'or', pos: [485, 200], in: [22, 23], out: 24},
                or0: {type: 'and', pos: [260, 190], in: [25, 26], out: 27},
            },
            wires: [[0, 16], [1, 17], [2, 20], [18, 22], [21, 23], [24, 3], [27, 19], [0, 25], [1, 26]]
        }
    | C)

    .. logic::
        :mode: tryout
        :showonly: and or xor not
        :height: 400

        {
            v: 8,
            opts: {showOnly: ['in', 'out', 'and', 'or', 'xor', 'not'], showGateTypes: true, animateWires: true},
            components: {
                in0: {type: 'in', pos: [65, 100], id: 0, name:'A'},
                in1: {type: 'in', pos: [65, 200], id: 1, name:'B'},
                in2: {type: 'in', pos: [65, 300], id: 2, name:'C'},
                out0: {type: 'out', pos: [560, 200], id: 3, name:'U1'},
                and0: {type: 'and', pos: [260, 110], in: [16, 17], out: 18},
                and1: {type: 'and', pos: [375, 250], in: [19, 20], out: 21},
                or1: {type: 'or', pos: [485, 200], in: [22, 23], out: 24},
                or0: {type: 'or', pos: [260, 190], in: [25, 26], out: 27},
            },
            wires: [[0, 16], [1, 17], [2, 20], [18, 22], [21, 23], [24, 3], [27, 19], [0, 25], [1, 26]]
        }
    
Elektrische signalen interpreteren
-------------------------------------

Je hebt nu al gezien dat je door bits in te voeren bij een logische poort een denkstap kan maken. We willen nu weten hoe we logische poorten bij een computer kunnen inbouwen. We moeten dus een manier zien te vinden om een elektrische schakeling te maken die het gedrag van een logische poort nabootst! Om elektrische logische poorten te bouwen zijn er twee vereisten: we moeten definiëren wanneer de spanning op een draad overeenkomt met een 1 en wanneer met een 0, en we moeten een manier vinden om aan de hand van de invoerdraden de juiste spanning op de uitvoerdraad kunnen zetten. We gaan eerste kijken naar de definitie van een bit aan de hand van spanning, en gaan in de volgende paragraaf kijken naar hoe we de juiste spanning op de uitvoerdraad krijgen.

In de context van elektronica komen de waardes van "waar" en "onwaar" overeen met of er spanning (V) op een draad staat. Dit komt overeen met onze definitie dat een bit met waarde 1 of 0 overeenkomt met respectievelijk wel of geen spanning op een draad. We kunnen bijvoorbeeld zeggen dat "waar" overeenkomt met 5 volt en "onwaar" overeenkomt met 0 volt. In het echt fluctueert spanning echter altijd een beetje. Daarom is het handiger om te zeggen dat "waar" overeenkomt met een spanning van 2,5 volt of hoger, en "onwaar" overeenkomt met een spanning 2,5 volt of lager . In de figuur hieronder zie je een grafiek van de spanning op een bepaalde draad ten opzichte van de tijd. Als deze draad als bit geïnterpreteert zou worden zou het signaal eerst 0 zijn, vervolgens naar 1 gaan, en ten slotte weer terug naar 0.

**TODO MOOIER MAKEN, NEGEER DE STIJL UIT HET BINAIRE HOOFDSTUK**
|

.. diagram:: VoltageToBitConverter

|


Elektrische logische poorten bouwen
-------------------------------------
In deze paragraaf gaan we kijken hoe we elektrische logische poorten kunnen maken. Deze poorten krijgen meestal 1 of 2 invoerdraden binnen die overeenkomen met de invoerbeweringen, en hebben meestal 1 uitvoerdraad die overeenkomt met de uitvoerbewering. De vraag is nu hoe we aan de hand van de spanning op de invoerdraden de juiste spanning op de uitvoerdraad kunnen krijgen per type logische poort. Let op: tot nu toe heb je waarschijnlijk bij natuurkunde vooral gekeken naar hoe hoe stroom en spanning zich samen gedragen. Wij gaan ook naar stroom en spanning kijken, maar bij de invoer en uitvoer hoeft er bijna of helemaal geen stroom te lopen; er hoeft alleen maar een spanning te zijn. Hierdoor zien de circuits die je in deze paragraaf gaat tegenkomen er misschien wat anders uit.

|

**Elektrische AND-poort**

Hieronder zie je hoe je een simpele elektrische AND-poort kan maken. Deze werkt nog niet met invoerdraden en uitvoerdraden, maar werkt handmatig. Een dichte schakelaar komt hier overeen met 1, en een open schakelaar met 0. Het lampje gaat aan wanneer de AND-poort 1 als resultaat zou geven, en staat uit wanneer het 0 als resultaat zou geven. Het circuit maakt gebruik van een serieschakeling. Zoals je weet, loopt er bij een serieschakeling geen stroom als er een schakelaar open staat. Hierdoor gaat het lampje ook alleen aan als beide "waardes" 1 zijn. We kunnen nu dus aflezen wat het resultaat van deze kleine denkstap is zonder dat we het zelf hoeven te bedenken! Probeer maar eens op schakelaars A en B te klikken en kijk wat er gebeurt met het resultaat (lamp C). 

In alle onderstaande schakelingen komt een groenere lijn overeen met een draad met hogere spanning. De gele bolletjes bewegen in de richting van de stroom en bewegen sneller bij hogere stroomsterkte.

|

.. circuitJS::
    :height: 500
    
    https://www.falstad.com/circuit/circuitjs.html?ctz=DwYwlgTgBAZgvAIgIwKgFwM6IAwDpsEECsqYIiSuAnAEwBsRAHAMxE1EDs2VHVzALKhAAjREWaoADqIT8JUAG4QxqALaYxAUwC0SFAD4AUFCjBoAD0Tbm2flF117Nu9rqDYOVMoRECCAPRGJsAAMgCiACJQlgjWtlD8jE7xDqjwCNhqAPaIACaaMACGAK4ANmjapZq5Qt4oUCAA5ji4jEIymVCqwuQZ+CiBxqYK0VbO9m72idgT7ulIdKgA7umdqoXmCiqDwUujscx0SYlTCwltHhkBQaZ7MXF2J9Y0M4lpnjumGPvWR+dOL3O7yuUEkHxuwDuVn4kye0yBl0yn2A33uMMeSW0-DOb0RUnBQ0hP3hrhc8Nxq2uhPMPxojCIUBozHsNA4SEZizxUAwYEQL1QaE0iAAwlTgjT7qwZnQqE5mBwoBwaMDOjy+Z1BYgAEJi0wS6H8BUyqYCRXKrlqhD89BChAAQSpwH84AgRiAA

|

.. admonition:: Extra verdieping
    :class: margin

    Wil je iets meer weten over waarom de transitor en weerstanden zich zo gedragen? Klik dan hier: TODO maken

Dit is echter nog niet nuttig voor een computer. Daarvoor moeten we werken met invoer- en uitvoerdraden. In het begin van dit hoofdstuk heb je al gezien hoe we een schakelaar met een draad kunnen aansturen: met een transistor. In het diagram hieronder zie je ongeveer hetzelfde circuit als hierboven, maar nu met draden als invoer en uitvoer. Probeer maar eens op de bits van A en B te klikken en kijk wat er gebeurt met de bit van C.

.. circuitJS::
    :height: 500

    https://www.falstad.com/circuit/circuitjs.html?ctz=DwYwlgTgBAZgvAIgIwKgFwM6IAwDpsEECsqYIiSuAnAEwBsRAHAMxE1EDs2VHVzALKhAAjREWaoADqIT8JUAG4QxqALaYxAUwC0SFAD4AUFCjA0UAB6JddbFEZ2bd-o1TwE8yQDsKqYZooCNQB7RAATTRgAQwBXABs0VAUAIQBRHFw6GipGJH4kIn4qOi46Kiok5IBhazxmDiIqJEYqImx+GiQqbHYEAHojEzNLa2L7RzGXN0RPH2Q-AOQgqFVQhAjo+MTFNIy6Zh7GuSz+fg5GBsqahDwXFzo9XN4WDrz+wdMAdxGEXQ46KAuKC6WiA1ywHDvYxfH7aBxg4F0fhg6Y3KFDaBWX7MGgI7Q4xGCCFoqDKJZBAbQ4AAGVhSFsUCQNEYwPpdjZqJoUl8lKGtKx2jGTJZgoBHOJXKgkh5H2AAFkfvSEUqHJz0aZMdY2eNWQzhajsKgyUhCIbeRrYWN4aLGcyDUbAoR1cBvgKkXigVNiWbZa7rJ6RQSve4fVSLHTGMj6URdWK6OCQ6gMGBEDRDehFgBBABczvDAqZMfpAN02A4jLK9qgydT6bQi2SufNwHzWuRjBjYr0VZrCDTqHriCq2YAOl5nX7fnlkUDdEyUd6J4qAbOgwnU86FLCCdp3do0yKkaj6ahPomVlELAoVM3J-vsIfkfeWcHIbfYQe8V1ca+0ZTgH04AQEYQA

Je ziet bij A, B en C geen spanning staan, maar een bit. Het programma zet dit bij A en B zelf automatisch om naar 5 volt of 0 volt afhankelijk van de waarde van de bit. Op draad C komt een bepaalde spanning te staan die boven C staat geschreven. Zoals in de vorige paragraaf is beschreven, wordt C geïnterpreteerd als 1 of 0 aan de hand van deze spanning. Als A en B 1 zijn, is de gemeten spanning boven de 2,5 volt en is C dus gelijk  aan 1. Wanneer A of B uit staat is de gemeten spanning heel laag en wordt C dus geïnterpreteerd als 0. Let op: de spanning staat soms geschreven in mV, μV of nV. Dit zijn hele kleine eenheden en komen dan in dit programma overeen met hele lage spanningen. Je ziet hier duidelijk waarom we niet zeggen dat de spanning 0 of 5 moet zijn, maar dat we kijken naar of de spanning hoger of lager is dan 2,5 volt: de spanning is vaak niet precies 0 of 5 volt. De transistoren kosten wat spanning als ze aan staan (stroom doorlaten), en laten nog wat spanning lekken wanneer ze uit staan. De spanning in draad C is dus nooit precies 0 of 5 volt.

Je ziet ook weerstanden tussen de transistoren en A en B. Dit is om te voorkomen dat er veel stroom gaat lopen tussen A/B en de stroomkring. Je kan voor nu aannemen dat er helemaal geen stroom lekt van A of B naar de stroomkring. Hier gaan we verder niet op in. 
**TODO wel op in gaan?**

In praktijk worden logische poorten niet als stroomkring getekend. Niet elke poort heeft namelijk zijn eigen batterij. De computer heeft 1 stroomtoevoer en verdeelt de stroom daarvan over alle onderdelen. Daarom wordt een logische poort vaak getekend zoals hieronder:

.. circuitJS::
    :height: 500

    https://www.falstad.com/circuit/circuitjs.html?ctz=DwYwlgTgBAZgvAIgIwKgFwM6IAwDpsEECsqYIiSeATAVQOx0DM2AHFQGwCcndqIARoiLZUAB0EIALI1QA3CENQBbTEICmAWiQoAfACgoUYAHcoADwo0okltezWWqeAioIA9PsMnziSfY3sknZQGoyusDjunkZmPgicjFAsRFDaiSyOEQgiUBhgiDSoaGqIAMIAXFEGMXEa3CHaISxITU6RufkuOcWIAEKVHtXAsRYIWgQhdEEabJMoWTl5Bd0lCACCA9Heo35QYcE2bdlVXqY79kjswWFHIoNe0KO2Wlcauy+3qArIhHdbj4hnix-O9gZ8oN9KIQTkYALJxJBWGypKxgrKue5GAAytXel0mVAa7CO4VEFBhwBxoze-mBBKaOWcpPJmOAAKk9mRu204WcOUh0NZACU4njEcEtJJJEdLqhjHzlABDMyyRSsgDmoou4u5VEyCtZZ189k5F2JCwpRo5IU4VzFvMirLQcWe+Lx5qZYgAduSoPxVlDlAB7RAAEzUMEVAFcADZoOS9ACiOFw7GYVCInGk7CoUroLHY5tkvVKKZsNnY2madE4bBYNd4TpdDIlaM9UFEPuQqH9FAIwbDEejcYTyeyqaotaQkiQREktro2DoSF4UGLpbGeEYdEzSBYnGEkioSE4lBIg2AbnAEH0QA

Dit circuit gedraagt zich hetzelfde als de versie met een stroomkring, maar de plus en min polen van de batterij zijn nu opgesplitst. De +5V bron komt overeen met de pluspool, en het symbool aan de onderkant komt overeen met de min-pool. Dit symbool heet de aarde. Als een stroomdraad aan de aarde vastzit, is de spanning 0 volt. Dit maakt het makkelijk om het schakeldiagram van een computer te maken: de pluspool van de stroomtoevoer van de computer kan verbonden zijn aan alle pluspolen van de poorten, en de minpool aan alle minpolen.We gaan de andere poorten ook op deze manier tekenen.

|

**Elektrische OR-poort**

De OR-poort lijkt erg op de AND-poort, maar de transistors worden nu in parallel gezet in plaats van in serie. Dit zorgt ervoor wanneer er ook maar 1 transistor is geactiveerd, het signaal al door wordt gegeven! Als beide invoerwaardes 'waar' zijn wordt het signaal ook doorgegeven.

.. circuitJS::
    :height: 500

    https://www.falstad.com/circuit/circuitjs.html?ctz=DwYwlgTgBAZgvAIgIwKgFwM6IAwDpsEECsqYIiSuAnAEwBsRAHAMxE1EDs2VHVzALKhAAjRETqoADqIT9mqAG4QxqALaYxAUwC0SFAD4AUFCjBoAD0Tbm2flF117Nu9rqDYOVMoRECCAPRGJsAAMgCiACJQlgjWtlD8jE7xDqjwCNhqAPaIACaaMACGAK4ANmjapZq5Qt4oUCAA5ji4jEIymVCqwuQZ+CiBxqYK0VbO9m72idgT7ulIElAA7umdqoXmCiqDwUujsdOzU4wziWmeO6bm+9o0jERQNMz2NBxIj4urqBhgiDSdaE0iAAwgEglcbswqI49O9rCwoHo5p4oD8-gCgQgAEJgobAa4xaxUKiPEnwxzMGjnDLfX4If6oQGIACCuN2N0OiWOMzc1Myl2Ae0Jh0m2n4XN5HhpAqFVnFSVF8oSbSl-PBgo5XK5Yspyr5bNMsoOEpcSpO+plmqSJymuvNqoNGsJ42140lX0tzviouYzEc7ou6qN1j9UB9obODs9Y1D4cc9o9QchoZt1jYUATgbxwd9jld6cjibxGA5dpmaZoGc6Xyg3l9UizwRLwt1+crhZRdaoDelRmA-nAECMQA

Hieronder staat de versie van een OR-poort met transistoren en universele plus en minpolen.

.. circuitJS::
    :height: 500

    https://www.falstad.com/circuit/circuitjs.html?ctz=DwYwlgTgBAZgvAIgIwKgFwM6IAwDpsEECsqYIiSuAnAEwBsRAHAMxE1EDs2VHVzALKhAAjRHQ6oADqIT9mqAG4REJKAFtMKgKYBaJCgB8AKChRgAdygAPRDrr8oemo0f3HSZ6ngJsCAPTGpsBW1rZIRESOTO7MHFGq3r5QGGCINEloWogAggBc-oFmITYIehHuSDFxOoxeOKgpaRlZCABC+QEmRaEIdC5cUIz98rD1yakI6aiZiADCHYUWPTrMNBVrKxtUdHU+BV3AAErLq+uOp061o8g7UOaJqGoAhlYKKvtBaMtudg6broJrjQpAA7CioYQtJAER4Ae0QABMtDAngBXAA2aEUrQAorYiPgqESifx+EQkETGPpdFcFK1ZrZ+NRicT+FQPmYviVfu46FALkhbt5gVBJGDkBCoTD1PCEEiURisVA6XjSgTuCzSeTKdSatiGaUmSzWezOkEADLLfQbH4eFy-XYiyT1M1mS3c6289zOXmOqQuxaWbkXbbnDaMJIPV1LYMbfj206rXa+aNBxAXRNbIUBg5phAhvn-HTbZMcmPptbYflrJPXFOBk41pvV0upnqZqCh2vCst5rtrUPx1uLACyPUHLlD9j90egJQ7pxLddQymQhHrBwA5u2B3zTtbhwc57YfraPADS1BV9DCGXj6VbYXPXps3srxR1-tgH5wBBjEA

|

**Elektrische NOT-poort**

De NOT-poort heeft maar 1 schakelaar of transistor nodig, maar brengt een nieuwe uitdaging met zich mee: we hebben namelijk geen onderdeeltje behandeld die het tegenovergestelde van een transistor kan: een schakelaar uitzetten wanneer er spanning op een invoerdraad staat. Daarom moeten we een nieuw trucje gebruiken. Het ontwerp is gebaseerd op het feit dat een weerstand alleen spanning gebruikt als er stroom doorheen loopt. Kijk maar naar de formule:

.. math::

    R & = \frac{U}{I} \\
    U & = I \cdot R \\
    \text{Als er geen stroom loopt:} & \\
    U & = 0 \cdot R = 0

Hieronder staat een elektrische NOT-poort. De weerstand rechts is de enige weerstand in het circuit, dus deze gebruikt bijna alle beschikbare spanning als er stroom loopt, en dus is er geen spanning meer op draad B. Als A gelijk is aan 1, is B dus gelijk aan 0. Echter, als A gelijk is aan 0 loopt er geen stroom meer en gebruikt de weerstand geen spanning! Dit betekent dat er geen spanningsverschil is tussen de spanningsbron en draad B, en dus staat er dan 5 volt op B en is de waarde van B gelijk aan 1.

.. circuitJS::
    :height: 500

    https://www.falstad.com/circuit/circuitjs.html?ctz=DwYwlgTgBAZgvAIgIwKgFwM6IAwDpsEECsqYIiSuAnAEwBsRAHAMxE1EDs2VHVzALKhAAjREWaoADqIT8JUAG4QxqALaYxAUwC0SFAD4AUFCjBoAD0Tb+-GlG01+9m3f7ZU8BO6jKERAggA9EYmwApQlgjadNiu2M62UG4eFHSoAO6e3qoAhuYKKsHGpuYRVrbM9khUzthEVWmwOKgYYIg03miaiABCAFxBIabpZVH+dFBIzBPa45PTKV6DxcAjkdGx9hx2G3GL7kWha+WJDk7Wp0SNWctHoxc7Vwk72-u3w-cu9k-azFTnV0WNHewAAsvc-gCZpD7I4gSDSusiP4qox4rNmDskBwOG8oK12p1uggAIIDQ6mCxWNhY7AAmhYth43xIQgHIbAAAy9xpVTY3wZqMETQQwKgkgoILQPMFujpApeYs8YskADtJVBhMTWdkAPaIAAmmhgOQArgAbNCoBQ9ACiOFwDDozBd2AYNLoVDojGtPQAwg6rt7xFQrgI-nQ5CDjlEvtptt83Vslc0Kat7jFFd9mIxk28isBAuAIEYgA

De poort kunnen we ook weer tekenen met de universele plus en minpolen. Dat ziet er als volgt uit:

|

.. circuitJS::
    :height: 500

    https://www.falstad.com/circuit/circuitjs.html?ctz=DwYwlgTgBAZgvAIgIwKgFwM6IAwDpsEECsqYIiSuAnAEwBsRAHAMxE1EDs2VHVzALKhAAjREWaoADqIT8JUAG4QxqALaYxAUwC0SFAD4AUFCjAA7lAAeibXX5RdNRg7sOkT1PATYEAeiMmwABKVjZE7m4R2uE0bvyCsBR0qGZePlCqAIaWCir+xqbQ1gjRUXqxpRV2njioysiEfgGmFsWVLvbt2vyMNd5NBeahJTEOPWPj3b2JCDQDga028c5TEyvMczM++YEAssPdkxtrbskzczumlgf8HMxu2GNERFBIZ2moGGCINOlomogAEIALgAOgA7eYtA6jVZdN59bbNYBoGF0R6PdrpLybSTgiioYQAhrpVQAe0QABNNDBMgBXAA2aFQCkBAFExPgqNyecw6MwkIwaMKdNNWQBhJbUHm8xiMQjYFCXIZtUZvByjHqIqHAADmMIik1G1S2OuubTodGcL1sREe0w+UC+Pz+xIAgsCdUUwuioJi6DR7NjalB6kgFTqADIHANBjoYvq42r5YC+cAQIxAA

|
We hebben nu 3 logische poorten elektrisch gebouwd. Door deze poorten te combineren kunnen we elke mogelijke denkstap maken die we willen! Net zoals we de XOR-poort konden maken door deze basispoorten te combineren, kunnen we ook elk andere type poort dat je kan bedenken maken (zolang er een bijbehorende waarheidstabel van te maken is). We kunnen namelijk de draad met spanning die als uitvoer uit een poort komt invoeren bij een nieuwe poort. In de schakeling hieronder worden bijvoorbeeld twee bits, A en B, in een AND-poort ingevoerd. Hier komt een antwoord C uit, en dit wordt vervolgens in een NOT-poort ingevoerd. Ten slotte krijgen we dan een draad D die ons kan vertellen of A en B niet beide waar/1/op spanning zijn. Dit is de NAND-poort waar we het eerder over hebben gehad.

.. circuitJS::
    :height: 500

    https://www.falstad.com/circuit/circuitjs.html?ctz=DwYwlgTgBAZgvAIgIwKgFwM6IAwDpsEECsqYIiSuAnAEwBsRAHAMxE1EDs2VHVzALKhAAjREWaoADqIT8JUAG4QxqALaYxAUwC0SFAD4AUFCjAA7lAAeibXX5RdNRg7sOkT1PATYEAeiMmwABKVjZE7m60DuE0DjT8PrAUdKhmXomqAIaWCir+xqbQ1gjaMZGxpRG6-IJJ3qjKyIR+AaYWxZUVSDXRVe6MnjgtBeahJWWOztpyXR51NMOBALJj08yzUzMOVCnzi6aWq-yM9tp8DnJU24npqBhgFCTomogAIlAAFACuYGgAlAAufajDoTfq9Co7Qb1fKBNCrIh0bAORjIzoom6IBZQSQAOwoqGELyaGQA9ogACaaGCZL4AGzQqAUACEAKJiXAcXhycIJRhENgcIg6AaKZkAYRs-GoVFlcvWxDsVGB7TCVVc6O062hPlhpgA5giqusIVAkLtbnrgEUwkiMS54hidQ0KIRda1gqsOMw6HFHdpvb7tPFMchdmkhlAsjk8h7VSVA37Tong9hRZaPfCOhwTuUHCmkLRodi8QSoETXWTKdTaQymWybJQiFQeTQkNhmMxC+4kBx65KStK5cPjixsIiSFaszYc6dwQGfW45l4S-jkITie2qwgqTT6YyxezkPhulRzbRxIwz0hGBwRf3G7hm62kMwhfwiB3J3GvYvdBwgwLGpnStG0E1zXQom0FguiLOpEkaLcCGBMCAwg+cYKXdNI0Qt1gQAGVWTDIIqRhUXKYspCGK1CI6YiMPIyZKJxaif2zP89AqFNURAj1UO4tECwtHDK3dEZDXYoNzXzRdzV4kZ4wXINGLoDhSNDMTllWOw0RUhILmwhAFitQ4OjoKCPxcfgOAubFbige5HlQNBiXFT4fn+IErUUuh-T03SNOBUybFoGzHCIFFbyXOzI0c5AnhcxBmU+MBcUBILVloKYbyuaCyLcOhDMSOKkAS4kAEEUrSgEAB1cRVbT9OgtFVPU+TgF8cAICMIA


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