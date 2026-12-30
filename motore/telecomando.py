from r3 import *
V=V3('telecomando','telecomando',[
("Il tuo telecomando lampeggia, ma tu non puoi vederlo.","il tuo telecomando|*lampeggia|ma tu non puoi|*vederlo"),
("Sulla punta ha una lucina, che fa luce infrarossa.","sulla punta|ha una lucina|*che fa|*luce infrarossa"),
("Quando premi un tasto, si accende e si spegne migliaia di volte al secondo.","quando premi|un tasto|si accende|e si spegne|*migliaia di volte|al secondo"),
("È un codice. Ogni tasto ha il suo.","*è un codice|ogni tasto|ha il suo"),
("Il televisore lo legge, e sa che cosa vuoi.","il televisore|*lo legge|e sa|che cosa vuoi"),
("Vuoi vederla? Apri la fotocamera del telefono, inquadra la punta e premi.","*vuoi vederla?|apri|la fotocamera|del telefono|inquadra la punta|*e premi"),
("Con molti telefoni appare un puntino viola.","con molti telefoni|appare|*un puntino viola"),
("Prova adesso, e dimmi se funziona.","prova adesso|*e dimmi|*se funziona")],seed=1,bpm=126)
if __name__=='__main__': V.main(lambda s:[(s.T[4][0]+.45*s.T[4][1],'ding'),(s.T[6][0]+.4*s.T[6][1],'ding')])
