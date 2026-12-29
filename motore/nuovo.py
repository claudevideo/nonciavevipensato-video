# contenuti nuovo stile: tag, titolo a due righe (la seconda nel riquadro), testo
S={};TAG={};TIT={};MOD={}
def V(n,mod,tag,tit,L,fx): S[n]=(L,fx);TAG[n]=tag;TIT[n]=tit;MOD[n]=mod
V('grattacielo','pendolo','GRATTACIELO',"Seicento tonnellate|appese in cima?",[
([(0,0,1)],"In cima a questo grattacielo|*è appesa una palla|da [seicentosessanta~660] tonnellate."),
([(1,0,1)],"Siamo a Taipei.|La torre è alta|*[cinquecentotto~508] metri."),
([(2,0,1)],"La palla è larga|cinque metri e mezzo.|*Come una casa di due piani."),
([(3,0,1)],"Pende tra il piano [ottantasette~87]|*e il [novantadue~92].|In mezzo alla gente."),
([(4,0,1)],"Perché metterla lassù?|*Perché la torre|si muove."),
([(5,0,1)],"Quando arriva un tifone,|*il vento|la piega da una parte."),
([(6,0,1)],"La palla è pesantissima,|e resta indietro.|*Così la tira|dall'altra."),
([(7,0,1)],"Risultato?|La torre oscilla|*fino al [quaranta per cento~40%]|in meno."),
([(8,0,1)],"Nel [duemilaquindici~2015],|con un tifone violentissimo,|*si è spostata|di un metro intero."),
([(0,0,1)],"Mandalo a chi|*soffre di vertigini.")],
[(0,.55,'boom'),(2,.6,'ding'),(5,.4,'boom'),(6,.6,'boom'),(7,.6,'ding'),(8,.75,'boom'),(9,.6,'ding')])

V('pozzo','pozzo','IL BUCO',"Sotto questo tappo|c'è un abisso?",[
([(0,0,1)],"Sotto questo tappo|*c'è il buco più profondo|mai scavato dall'uomo."),
([(1,0,1)],"È largo solo|*[ventitré~23] centimetri.|Come un piatto."),
([(2,0,1)],"Ma va giù|*per più di dodici chilometri."),
([(3,0,1)],"Mettici dentro l'Everest:|*ne avanzano ancora tre."),
([(4,0,1)],"Lo hanno scavato i sovietici,|al freddo dell'Artico.|*Ci hanno messo|quasi vent'anni."),
([(5,0,1)],"Volevano arrivare|a quindici chilometri.|*Poi è successa una cosa."),
([(6,0,1)],"Si aspettavano cento gradi.|*Ne hanno trovati|[centottanta~180]."),
([(7,0,1)],"La roccia laggiù|si comportava come plastica.|*E il buco si richiudeva."),
([(8,0,1)],"Eppure è solo un graffio.|Per il centro della Terra|*mancano più di|[seimilatrecento~6.300] chilometri."),
([(0,0,1)],"Mandalo a chi|*vuole sempre andare|a fondo.")],
[(0,.55,'boom'),(2,.7,'boom'),(3,.7,'ding'),(5,.75,'boom'),(6,.6,'boom'),(7,.7,'boom'),(9,.6,'ding')])
V('venezia','venezia','VENEZIA',"Una foresta sotto|l'acqua di Venezia?",[
([(0,0,1)],"Togli l'acqua a Venezia.|*Sotto trovi una foresta|al contrario."),
([(1,0,1)],"Sono milioni di tronchi,|*piantati nel fango|con la punta in giù."),
([(2,0,1)],"Sopra i tronchi, le assi.|Poi la pietra.|*E sopra, i palazzi."),
([(3,0,1)],"E sono pure corti:|*al massimo tre metri e mezzo."),
([(4,0,1)],"Li battevano a mano,|*uno attaccato all'altro."),
([(5,0,1)],"Sono lì da secoli,|sott'acqua e nel fango.|*Perché non sono marciti?"),
([(6,0,1)],"Perché nel fango|l'aria non arriva.|*E senza aria, i funghi|che mangiano il legno muoiono."),
([(7,0,1)],"Restano i batteri.|Loro il legno lo consumano,|*ma lentissimi."),
([(8,0,1)],"E intanto il fango|stringe i tronchi|*e tiene su la città."),
([(0,0,1)],"Mandalo a chi|c'è stato|*e non lo sapeva.")],
[(0,.6,'boom'),(2,.35,'boom'),(2,.6,'boom'),(2,.85,'boom'),(4,.3,'boom'),(4,.6,'boom'),(6,.6,'ding'),(8,.6,'boom'),(9,.6,'ding')])

V('citta','citta','ASTEROIDE',"E se cadesse sulla|tua città?",[
([(0,.05,1)],"Hai scritto la tua città.|*Adesso le cade addosso|un asteroide."),
([(1,0,1)],"È quello dei dinosauri.|Il cratere è largo|*[centottanta chilometri~180 km]."),
([(2,0,1)],"Se cade su Napoli,|si prende Caserta,|Salerno,|*e Avellino."),
([(3,0,1)],"Su Milano?|Bergamo, Pavia,|*e Como."),
([(4,0,1)],"Se tocca a Torino,|addio Asti|*e Cuneo."),
([(5,0,1)],"Da Bari|arriva fino a Matera|*e a Taranto."),
([(6,0,1)],"E da Palermo|*fino a Trapani."),
([(7,0,1)],"Sei fuori dal cerchio?|*Il cielo diventa nero|anche da te."),
([(8,0,1)],"Tranquillo.|Uno così arriva|*ogni cento milioni di anni."),
([(0,.05,1)],"Mandalo a chi|*vive nella città|che salveresti.")],
[(0,.75,'boom'),(1,.3,'boom'),(2,.28,'boom'),(3,.28,'boom'),(4,.28,'boom'),(5,.28,'boom'),(6,.28,'boom'),(7,.5,'boom'),(9,.7,'ding')])

# --- dal 31/12 al 3/1: stesse storie, nuova grafica
import finale as _f
_T={
'fuochi':("CAPODANNO","Sopra di te sta|esplodendo metallo?"),'bollicine':("BRINDISI","Il tuo bicchiere|è sporco?"),'tappo':("SPUMANTE","50 all'ora|verso l'occhio"),'orologio':("MEZZANOTTE","C'è un sasso|nel tuo orologio?"),
'iss':("SPAZIO","Perché lassù|ti cuoci?"),'microonde':("MICROONDE","Lo metti sempre|nel posto sbagliato?"),'lago':("LAGO GHIACCIATO","Sotto il ghiaccio|fa meno freddo?"),'eclissi':("ECLISSI","Il Sole si spegne|a mezzogiorno?"),
'frigo':("FRIGORIFERO","La luce del frigo|è ancora accesa?"),'lampi':("LUNA","Chi ha colpito|la Luna?"),'termos':("TERMOS","Come fa a scottare|dopo ore?"),'zip':("CERNIERA","Si è bloccata?|Non tirare."),
'sifone':("BAGNO","Da dove arriva|quella puzza?"),'neve':("NEVE","Perché quando nevica|tutto tace?"),'aereo':("AEREO","Un buco|nel finestrino?"),'quadrantidi':("STASERA","Polvere in fiamme|sopra casa tua?")}
for _n,(_g,_t) in _T.items(): S[_n]=_f.S[_n]; TAG[_n]=_g; TIT[_n]=_t; MOD[_n]=_f.MOD.get(_n,_n)
