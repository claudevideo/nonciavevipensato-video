from r3 import *
V=V3('penna','penna',[
("Nella punta della tua penna c'è una pallina che gira.","nella punta|della tua penna|*c'è una pallina|*che gira"),
("È larga un millimetro, o anche meno.","è larga|*un millimetro|o anche meno"),
("Mentre scrivi rotola: da un lato prende l'inchiostro, dall'altro lo stende sul foglio.","mentre scrivi|*rotola|da un lato|prende l'inchiostro|dall'altro|*lo stende sul foglio"),
("Quando ti fermi, la pallina fa da tappo.","quando ti fermi|la pallina|*fa da tappo"),
("E il buchino sul fianco? Fa entrare l'aria, mentre l'inchiostro scende.","*e il buchino|*sul fianco?|fa entrare l'aria|mentre|l'inchiostro scende"),
("A testa in giù, l'inchiostro non arriva più alla pallina. E smette di scrivere.","a testa in giù|l'inchiostro|non arriva più|alla pallina|*e smette di scrivere"),
("Tu quante penne hai perso, finora?","tu quante penne|*hai perso|finora?")],seed=2,bpm=122)
if __name__=='__main__': V.main(lambda s:[(s.T[0][0]+.65*s.T[0][1],'ding'),(s.T[3][0]+.6*s.T[3][1],'boom'),(s.T[5][0]+.8*s.T[5][1],'boom')])
