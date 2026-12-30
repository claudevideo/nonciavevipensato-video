from r3 import *
V=V3('cintura-di-sicurezza','cintura',[
("Tira la cintura piano, e scorre. Tirala di scatto, e si blocca.","tira la cintura|piano|e scorre|tirala di scatto|*e si blocca"),
("Il segreto è questo rocchetto, nascosto nell'auto.","il segreto|*è questo rocchetto|nascosto nell'auto"),
("Se lo strappo è forte, un braccetto si apre e si incastra nei denti.","se lo strappo è forte|*un braccetto si apre|e si incastra|*nei denti"),
("Ma c'è un secondo sistema. Una pallina d'acciaio.","ma c'è|un secondo sistema|*una pallina d'acciaio"),
("L'auto frena di colpo, la pallina rotola e alza una levetta.","l'auto|frena di colpo|*la pallina rotola|e alza|una levetta"),
("La levetta blocca la ruota, e la cintura ti tiene.","la levetta|*blocca la ruota|e la cintura|*ti tiene"),
("Tutto in un attimo, e senza corrente.","tutto in un attimo|*e senza corrente"),
("Tu la metti sempre, anche dietro?","tu la metti|sempre|*anche dietro?")],seed=0,bpm=126)
if __name__=='__main__': V.main(lambda s:[(s.T[0][0]+.78*s.T[0][1],'boom'),(s.T[2][0]+.62*s.T[2][1],'boom'),(s.T[4][0]+.45*s.T[4][1],'ding'),(s.T[5][0]+.35*s.T[5][1],'boom')])
