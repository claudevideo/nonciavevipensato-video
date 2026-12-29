# versione 29/12: titolo grande nel primo istante, meta' video ~25s e meta' ~40s, frase finale da condividere
import copy,re
import storie; BASE=copy.deepcopy(storie.S)
import lunghe; S0=lunghe.S; MOD=storie.MOD
LUNGHI={'ascensore','cintura-di-sicurezza','voyager','sale','fuochi','orologio','microonde','lago','frigo','zip','neve','aereo'}
TIT={
'ascensore':"SE IL CAVO|SI SPEZZA?",'pompa-di-benzina':"DOPO IL CLAC|NON FARLO",'serratura':"PERCHÉ|NON SI APRE?",'cintura-di-sicurezza':"UN ATTIMO|PRIMA DELL'URTO",
'razzo':"TI STA CADENDO|ADDOSSO",'voyager':"26 MILIARDI|DI KM DA TE",'sale':"NON SI|FERMA PIÙ",'carta':"HAI UN COMPUTER|IN TASCA",
'fuochi':"METALLO|SOPRA LA TESTA",'bollicine':"CONTROLLA IL|TUO BICCHIERE",'tappo':"50 ALL'ORA|VERSO L'OCCHIO",'orologio':"C'È UN SASSO|NEL TUO OROLOGIO",
'iss':"SI CUOCE|NELLO SPAZIO",'microonde':"LO METTI|NEL POSTO SBAGLIATO",'lago':"SOTTO IL GHIACCIO|FA MENO FREDDO",'eclissi':"2 AGOSTO 2027|SEGNATELO",
'frigo':"E SE RESTASSE|ACCESA?",'lampi':"COLPITA|TRE VOLTE",'termos':"SCOTTA ANCORA|DOPO ORE",'zip':"FERMO|NON TIRARE",
'sifone':"NON È|SPORCIZIA",'neve':"PERCHÉ|TUTTO TACE?",'aereo':"UN BUCO|A 10.000 METRI",'quadrantidi':"STANOTTE|GUARDA SU"}
FIN={
'ascensore':"ha paura dell'ascensore",'pompa-di-benzina':"vuole sempre|arrivare alla cifra tonda",'serratura':"perde sempre|le chiavi di casa",'cintura-di-sicurezza':"dietro|non se la mette mai",
'razzo':"non riesce|a parcheggiare",'voyager':"ci mette due giorni|a risponderti",'sale':"guida anche|con la neve",'carta':"paga con la carta|anche il caffè",
'fuochi':"guarda i fuochi|insieme a te",'bollicine':"stasera|lava i bicchieri",'tappo':"stasera|stappa la bottiglia",'orologio':"arriva sempre|in ritardo",
'iss':"ha sempre caldo,|anche a gennaio",'microonde':"si scotta sempre|la lingua",'lago':"dimentica le bottiglie|nel freezer",'eclissi':"vuoi avere accanto|quel giorno",
'frigo':"apre il frigo|ogni dieci minuti",'lampi':"guarda sempre|la Luna",'termos':"senza caffè|non parla con nessuno",'zip':"rompe|tutte le zip",
'sifone':"ha una casa|chiusa da mesi",'neve':"aspetta la neve|da tutto l'anno",'aereo':"vuole sempre|il finestrino",'quadrantidi':"stanotte|resta sveglio con te"}
# riga da cambiare: NOME -> [(inizio del vecchio testo, testo nuovo o None per togliere)]
CAMBI={
'pompa-di-benzina':[("Clac.|*La pompa ha","Clac.|Tu ne metti|ancora un po'?|*Non farlo."),("Ma chi gliel'ha","La pompa ha capito|che è pieno.|Eppure lì dentro|*non c'è nessun sensore.")],
'voyager':[("Era viva","Hai un messaggio.|*Arriva da quasi [ventisei~26] miliardi|di chilometri."),("Si chiama","Te lo manda [Voiager~Voyager] uno.|È partita|*nel [millenovecentosettantasette~1977]."),("Adesso è|a quasi","È la cosa più lontana|*che abbiamo mai costruito."),("Niente di costruito",None),("Per salvarla","Poi, il silenzio.|Per salvarla|*hanno riaperto|un manuale del [millenovecentottantuno~1981].")],
'carta':[("La tua carta|non ha","In tasca hai un computer|senza batteria.|*E si è appena acceso.")],
'fuochi':[("Quello che ti","Sopra la tua testa|*sta esplodendo|del metallo.")],
'frigo':[("Chiudi il frigo.|*E","La luce del tuo frigo|*potrebbe essere accesa|anche adesso.")],
'cintura-di-sicurezza':[("Un attimo prima|era",None)],
}
S={}
for n in BASE:
    L,fx=copy.deepcopy((S0 if n in LUNGHI else BASE)[n]); keep=[]
    for i,(sh,t) in enumerate(L):
        for a,b in CAMBI.get(n,[]):
            if t.startswith(a): t=b; break
        keep.append((sh,t))
    for a,b in CAMBI.get(n,[]): assert any(t.startswith(a) for _,t in L),(n,a)
    mp={};N=[]
    for i,(sh,t) in enumerate(keep):
        if t is not None: mp[i]=len(N); N.append((sh,t))
    fx=[(mp[k],u,q) for k,u,q in fx if k in mp]
    p=FIN[n].split('|'); N.append((N[0][0],"Mandalo a chi|"+'|'.join(('*' if j==len(p)-1 else '')+x for j,x in enumerate(p))+'.')); fx.append((len(N)-1,.7,'ding'))
    S[n]=(N,fx)

# seguito dell'asteroide
S['citta']=([
([(0,.05,1)],"Hai scritto la tua città.|*Adesso le cade addosso|un asteroide."),
([(1,.0,1)],"È quello dei dinosauri.|Il cratere è largo|*centottanta chilometri."),
([(2,.0,1)],"Se cade su Napoli,|si prende Caserta,|Salerno,|*e Avellino."),
([(3,.0,1)],"Su Milano?|Bergamo, Pavia,|*e Como."),
([(4,.0,1)],"Se tocca a Torino,|addio Asti|*e Cuneo."),
([(5,.0,1)],"Da Bari|arriva fino a Matera|*e a Taranto."),
([(6,.0,1)],"E da Palermo|*fino a Trapani."),
([(7,.0,1)],"Sei fuori dal cerchio?|*Il cielo diventa nero|anche da te."),
([(8,.0,1)],"Tranquillo.|Uno così arriva|*ogni cento milioni di anni."),
([(0,.05,1)],"Mandalo a chi|*vive nella città|che salveresti.")],
[(0,.75,'boom'),(1,.3,'boom'),(2,.28,'boom'),(3,.28,'boom'),(4,.28,'boom'),(5,.28,'boom'),(6,.28,'boom'),(7,.5,'boom'),(9,.7,'ding')])
TIT['citta']="E SE CADESSE|SULLA TUA CITTÀ?"
