De maximale waarde van een binair getal met een bepaald aantal bits.
#################################################################################

We willen een formule vinden die ons verteld wat de maximale waarde is van een binair getal. Dit kunnen we doen door een zelfde berekening te maken die in het blok hieronder gedaan wordt, waarbij elke individuele bit vermenigvuldigt wordt met hoeveel zijn positie waard is. De nulde bit is :math:`2^{0} = 1` waard, de eerste  :math:`2^{1} = 2`, enzovoorts.

|

.. diagram:: BitFlipper

|

Een binair getal met n aantal bits heeft zijn maximale waarde wanneer elke bit gelijk is aan 1. Probeer maar in het blok hierboven. De hoogste waarde krijg je door elke bit op 1 te zetten. We kunnen een formule maken voor deze maximale waarde door simpelweg de toegevoegde waarde van elke bit op te tellen. De hoogste waarde die je met een getal met 1 bit kan opslaan is :math:`2^{0} \cdot 1 = 1`. Met 2 bits wordt dat :math:`2^{1} \cdot 1  + 2^{0} \cdot 1 = 3`. Dit patroon blijft standhouden, dus kunnen we schrijven dat voor een n aantal bits de maximum waarde M gelijk is aan: 

.. math::

    M = 2^{n-1} + 2^{n-2} + 2^{n-3} + ... + 2^{0}  

Dit kan veel rekenwerk zijn. We kunnen een simpelere formule maken. Eerst vermenigvuldigen we beide kanten met 2:

.. math::
    
    2 \cdot M= 2^{n} + 2^{n-1} + 2^{n-2} + ... + 2^{1} 

Vervolgens tellen we 1 bij elke kant op:


.. math::
    
    2 \cdot M + 1 = 2^{n} + 2^{n-1} + 2^{n-2} + ... + 2^{1} + 1 \\
    2 \cdot M + 1 = 2^{n} + 2^{n-1} + 2^{n-2} + ... + 2^{1} + 2^{0}  

Nu kunnen we aan beide kanten M eraf halen. Onthoud dat :math:`M = 2^{n-1} + 2^{n-2} + 2^{n-3} + ... + 2^{0}`.

.. math::

    M + 1 = 2^{n}
    M = 2^{n}-1

Nu hebben we een eenvoudige formule voor het hoogste getal die we met een n aantal bits kunnen opschrijven!