from r3 import *
V=V3('serratura','serratura',[
("Perché solo la tua chiave apre la tua porta?","perché|*solo la tua chiave|apre|*la tua porta?"),
("Dentro la serratura c'è una fila di perni, spinti giù da piccole molle.","dentro la serratura|*c'è una fila di perni|spinti giù|da piccole molle"),
("Ogni perno è tagliato in due, a un'altezza diversa.","ogni perno|*è tagliato in due|a un'altezza|diversa"),
("Senza chiave, i perni bloccano il cilindro. Non gira.","senza chiave|i perni bloccano|il cilindro|*non gira"),
("La tua chiave li alza tutti alla misura giusta.","la tua chiave|li alza tutti|*alla misura giusta"),
("I tagli si allineano. E il cilindro è libero.","*i tagli|*si allineano|e il cilindro|è libero"),
("Con un'altra chiave, basta meno di un millimetro. E resta bloccata.","con un'altra chiave|basta|*meno di un millimetro|e resta bloccata"),
("Manda questo video a chi perde sempre le chiavi.","manda questo video|a chi perde sempre|*le chiavi")],seed=2,bpm=124)
if __name__=='__main__': V.main(lambda s:[(s.T[3][0]+.8*s.T[3][1],'boom'),(s.T[5][0]+.3*s.T[5][1],'ding'),(s.T[6][0]+.8*s.T[6][1],'boom')])
