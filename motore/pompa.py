from r3 import *
V=V3('pompa-di-benzina','pompa',[
("Come fa la pompa di benzina a sapere che il serbatoio è pieno?","come fa|la pompa di benzina|a sapere che|*il serbatoio è pieno?"),
("Non c'è nessun sensore elettronico. C'è un buchino.","non c'è|nessun sensore|elettronico|*c'è un buchino"),
("È qui, sulla punta della pistola.","è qui|*sulla punta della pistola"),
("Mentre la benzina scorre, da quel buco viene risucchiata aria.","mentre|la benzina scorre|da quel buco|*viene risucchiata aria"),
("Quando il serbatoio è pieno, la benzina copre il buco. E l'aria non passa più.","quando il serbatoio|è pieno|la benzina|*copre il buco|e l'aria|*non passa più"),
("Dentro la pistola si crea un vuoto, che muove una membrana e fa scattare la leva.","dentro la pistola|*si crea un vuoto|che muove|una membrana|*e fa scattare la leva"),
("Clac. Benzina chiusa.","*clac!|benzina chiusa"),
("Tu quel buco l'avevi mai notato?","tu quel buco|*l'avevi mai notato?")],seed=1,bpm=122)
if __name__=='__main__': V.main(lambda s:[(s.T[1][0]+.75*s.T[1][1],'ding'),(s.T[5][0]+.85*s.T[5][1],'boom'),(s.T[6][0]+.1,'ding')])
