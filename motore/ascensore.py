from r3 import *
V=V3('ascensore','ascensore',[
("Se il cavo dell'ascensore si spezza, non cadi.","se il cavo|dell'ascensore|si spezza|*non cadi"),
("Intanto i cavi sono più di uno, e di solito ne basta uno per reggere la cabina piena.","intanto i cavi|sono più di uno|e di solito|*ne basta uno|per reggere|la cabina piena"),
("Ma mettiamo che si spezzino tutti.","ma mettiamo|*che si spezzino tutti"),
("Questa ruota gira insieme alla cabina. Se corre troppo, scatta e si blocca.","questa ruota|gira insieme|alla cabina|se corre troppo|*scatta e si blocca"),
("E tira su due cunei d'acciaio, che si stringono sulla guida.","e tira su|*due cunei d'acciaio|che si stringono|sulla guida"),
("Più la cabina spinge verso il basso, più i cunei mordono.","più la cabina|spinge verso il basso|*più i cunei mordono"),
("E funziona anche senza corrente.","e funziona|*anche senza corrente"),
("Tu prendi l'ascensore o le scale?","tu prendi|l'ascensore|*o le scale?")],seed=0,bpm=120)
if __name__=='__main__': V.main(lambda s:[(s.T[0][0]+1.5,'boom'),(s.T[2][0]+.9,'boom'),(s.T[3][0]+.8*s.T[3][1],'ding'),(s.T[4][0]+.75*s.T[4][1],'boom')])
