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
V('capodanno','capodanno','CAPODANNO',"Chi è già|nell'anno nuovo?",[
([(0,0,1)],"Mentre tu aspetti la mezzanotte,|*qualcuno è già|nell'anno nuovo."),
([(1,0,1)],"I primi sono|su un'isola minuscola.|*Da noi sono le undici|di mattina."),
([(2,0,1)],"Poi tocca a Sydney.|*In Italia|sono le due del pomeriggio."),
([(3,0,1)],"A Tokyo è mezzanotte|*quando tu|fai merenda."),
([(4,0,1)],"Poi finalmente|scocca l'ora|*anche da noi."),
([(5,0,1)],"New York brinda|*quando in Italia|sono le sei di mattina."),
([(6,0,1)],"Gli ultimi|sono alle Samoa americane.|*Da noi è già mezzogiorno."),
([(7,0,1)],"In giro per il mondo,|il Capodanno|*dura venticinque ore."),
([(8,0,1)],"E sai la cosa assurda?|I primi e gli ultimi|*stanno nello stesso oceano."),
([(0,0,1)],"Mandalo a chi|*arriva in ritardo|anche a Capodanno.")],
[(0,.5,'boom'),(1,.3,'boom'),(2,.3,'boom'),(3,.3,'boom'),(4,.33,'boom'),(5,.3,'boom'),(6,.3,'boom'),(7,.6,'ding'),(8,.4,'ding'),(9,.6,'ding')])
V('fuochi','bomba','CAPODANNO',"Cosa c'è dentro|un fuoco d'artificio?",[
([(0,0,1)],"Sopra la tua testa|*sta esplodendo|del metallo."),
([(1,0,1)],"Taglia in due|una di quelle palle.|*È piena di palline."),
([(2,0,1)],"Le chiamano stelle.|Ognuna nasconde|*un metallo diverso."),
([(3,0,1)],"Lo stronzio|*diventa rosso."),
([(4,0,1)],"Il bario|*diventa verde."),
([(5,0,1)],"E il sodio|*diventa giallo."),
([(6,0,1)],"Lo vedi anche a casa,|quando l'acqua della pasta|*cade sul fornello."),
([(7,0,1)],"Poi c'è il blu.|*L'incubo di chi li fa."),
([(8,0,1)],"Appena la fiamma|è troppo calda,|*il blu sparisce."),
([(9,0,1)],"E il cuore nel cielo?|*Era già disegnato|dentro la palla."),
([(10,0,1)],"Se la palla gira male,|*il cuore esce storto."),
([(0,0,1)],"Mandalo a chi|guarda i fuochi|*insieme a te.")],
[(0,.4,'boom'),(1,.3,'boom'),(2,.5,'ding'),(3,.45,'boom'),(4,.45,'boom'),(5,.45,'boom'),(6,.6,'ding'),(8,.5,'boom'),(9,.55,'boom'),(11,.6,'ding')])
V('bollicine','calice','CAPODANNO',"Il tuo bicchiere|è sporco?",[
([(0,0,1)],"Il tuo bicchiere|*è sporco.|Te lo dicono le bollicine."),
([(1,0,1)],"Guardale.|Partono sempre|*dagli stessi punti."),
([(2,0,1)],"Lì c'è una fibra minuscola,|*lasciata dallo strofinaccio."),
([(3,0,1)],"Dentro è rimasta|*un po' d'aria."),
([(4,0,1)],"Il gas ci entra,|si gonfia,|*e scappa una bolla."),
([(5,0,1)],"Poi un'altra.|*Anche trenta al secondo."),
([(6,0,1)],"E se il bicchiere|fosse pulitissimo?|*Quasi nessuna bolla."),
([(7,0,1)],"Per questo certi calici|*li graffiano apposta."),
([(8,0,1)],"Stasera buttaci|un chicco di uva passa.|*Non sta mai fermo."),
([(9,0,1)],"Mandalo a chi|stasera|*lava i bicchieri.")],
[(0,.4,'boom'),(1,.4,'ding'),(2,.45,'ding'),(4,.55,'boom'),(6,.35,'boom'),(7,.3,'ding'),(9,.6,'ding')])
V('tappo','bottiglia','CAPODANNO',"Quanto va veloce|un tappo?",[
([(0,0,1)],"Questo tappo|*sta volando|verso il tuo occhio."),
([(1,0,1)],"Lo spinge più pressione|*di quella nella gomma|della tua auto."),
([(2,0,1)],"È gas,|sciolto nel vino.|*E vuole uscire."),
([(3,0,1)],"Il tappo era un cilindro.|*Lo hanno schiacciato|per farlo entrare."),
([(4,0,1)],"Lo trattiene|questa gabbietta.|*Tu la stai togliendo."),
([(5,0,1)],"Può partire|*a cinquanta all'ora."),
([(6,0,1)],"Allora fermati.|Inclinala,|*lontano dai visi."),
([(7,0,1)],"Tieni il tappo.|*E gira la bottiglia."),
([(8,0,1)],"Se senti un soffio,|*hai vinto tu."),
([(9,0,1)],"Mandalo a chi|stasera|*stappa la bottiglia.")],
[(0,.5,'boom'),(1,.3,'boom'),(3,.45,'boom'),(4,.6,'ding'),(5,.3,'boom'),(6,.6,'ding'),(8,.35,'ding'),(9,.6,'ding')])
V('pisa','pisa','DA NON CREDERE',"Come l'hanno salvata,|la Torre di Pisa?",[
([(0,0,1)],"Questa torre|*stava per crollare."),
([(1,0,1)],"Pesa più di|[quattordicimila~14.000] tonnellate.|*E sotto ha terra molle."),
([(2,0,1)],"Nel [millenovecentonovanta~1990]|la chiudono.|*Può cadere da un momento all'altro."),
([(3,0,1)],"Primo tentativo:|*[seicento~600] tonnellate di piombo|dal lato opposto."),
([(4,0,1)],"Poi arriva l'idea folle.|*Scavarle sotto."),
([(5,0,1)],"Tolgono terra|dalla parte alta,|*un pezzetto alla volta."),
([(6,0,1)],"E la torre|*torna indietro|da sola."),
([(7,0,1)],"Quasi mezzo metro|*più dritta."),
([(8,0,1)],"Potevano raddrizzarla di più.|*Ma chi andrebbe a vedere|una torre dritta?"),
([(9,0,1)],"Mandalo a chi|ha fatto la foto|*con le mani così.")],
[(0,.4,'boom'),(1,.5,'boom'),(3,.35,'boom'),(4,.5,'boom'),(6,.6,'ding'),(7,.4,'ding'),(8,.45,'boom'),(9,.6,'ding')])
V('manica','manica','DA NON CREDERE',"Cosa c'è sepolto|sotto la Manica?",[
([(0,0,1)],"Sotto questo mare|c'è una talpa d'acciaio|*sepolta per sempre."),
([(1,0,1)],"Due squadre scavano.|Una dall'Inghilterra,|*una dalla Francia."),
([(2,0,1)],"Quaranta metri|sotto il fondo del mare.|*E non si vedono."),
([(3,0,1)],"Se sbagliano mira,|*i due tunnel|non si incontrano mai."),
([(4,0,1)],"Dicembre [millenovecentonovanta~1990].|L'ultimo muro|*viene giù."),
([(5,0,1)],"L'errore?|*[Trentasei~36] centimetri."),
([(6,0,1)],"Su [trentotto~38] chilometri|*sotto l'acqua."),
([(7,0,1)],"E la talpa inglese?|Non poteva tornare indietro.|*L'hanno fatta scavare di lato."),
([(8,0,1)],"Oggi i treni|*le passano vicino.|Lei è ancora lì."),
([(9,0,1)],"Mandalo a chi|si perde|*anche col navigatore.")],
[(0,.55,'boom'),(1,.4,'ding'),(3,.6,'boom'),(4,.35,'boom'),(5,.35,'ding'),(7,.5,'boom'),(8,.3,'ding'),(9,.6,'ding')])
V('colosseo','colosseo','DA NON CREDERE',"Cosa c'era sotto|il Colosseo?",[
([(0,0,1)],"Sotto questa sabbia|c'è un leone|*che sta salendo."),
([(1,0,1)],"Sotto l'arena|c'erano due piani|*di corridoi bui."),
([(2,0,1)],"E [ventotto~28] ascensori|*di legno."),
([(3,0,1)],"Per farne salire uno|*servivano otto uomini."),
([(4,0,1)],"Giravano un argano,|e la gabbia saliva|*di sette metri."),
([(5,0,1)],"In cima|*si apriva una botola."),
([(6,0,1)],"Per il pubblico,|il leone|*spuntava dal nulla."),
([(7,0,1)],"Nel [duemilaquindici~2015]|ne hanno ricostruito uno.|*E l'hanno provato con un lupo."),
([(8,0,1)],"Niente gladiatori, però.|*Ad aspettarlo|c'era un premio."),
([(9,0,1)],"Mandalo a chi|si lamenta|*dell'ascensore rotto.")],
[(0,.5,'boom'),(1,.4,'boom'),(2,.5,'ding'),(5,.45,'boom'),(6,.2,'boom'),(7,.45,'ding'),(8,.5,'ding'),(9,.6,'ding')])
V('panama','panama','DA NON CREDERE',"Come fa una nave|a salire?",[
([(0,0,1)],"Questa nave|*sta salendo|una collina."),
([(1,0,1)],"Il canale di Panama|non è piatto.|*In mezzo c'è un lago,|alto [ventisei~26] metri."),
([(2,0,1)],"Allora la nave|entra in una vasca.|*Le porte si chiudono."),
([(3,0,1)],"L'acqua scende dal lago|*e la solleva."),
([(4,0,1)],"Poi un'altra vasca.|*E un'altra ancora."),
([(5,0,1)],"Quante pompe servono?|*Nessuna."),
([(6,0,1)],"Fa tutto|*la gravità."),
([(7,0,1)],"Il prezzo?|[Duecento~200] milioni di litri|d'acqua dolce,|*a ogni passaggio."),
([(8,0,1)],"Per questo,|quando non piove,|*passano meno navi."),
([(9,0,1)],"Mandalo a chi|prende l'ascensore|*per un piano solo.")],
[(0,.4,'boom'),(1,.6,'ding'),(2,.7,'boom'),(3,.4,'ding'),(5,.45,'boom'),(7,.35,'boom'),(9,.6,'ding')])
V('patrizio','patrizio','DA NON CREDERE',"Il pozzo dove|non ci si incontra",[
([(0,0,1)],"In questo pozzo|chi scende|*non incontra mai|chi sale."),
([(1,0,1)],"Siamo a Orvieto.|*È profondo [cinquantaquattro~54] metri."),
([(2,0,1)],"Nel [millecinquecentoventisette~1527]|il Papa scappa qui da Roma.|*E ha paura di restare senz'acqua."),
([(3,0,1)],"Così fa bucare la roccia,|*fino all'acqua."),
([(4,0,1)],"Il problema?|I muli.|*Su una scala sola si bloccano."),
([(5,0,1)],"Allora ne fanno due,|*avvitate una nell'altra."),
([(6,0,1)],"Di qua si scende.|*Di là si sale."),
([(7,0,1)],"[Duecentoquarantotto~248] gradini,|*bassi e larghi,|fatti per gli zoccoli."),
([(8,0,1)],"E [settantadue~72] finestre,|*per vederci|fino in fondo."),
([(9,0,1)],"Mandalo a chi|sulle scale|*non vuole incontrare nessuno.")],
[(0,.4,'boom'),(1,.6,'boom'),(3,.7,'ding'),(4,.4,'boom'),(5,.45,'ding'),(8,.3,'ding'),(9,.6,'ding')])
V('troll','troll','DA NON CREDERE',"L'oggetto più alto|mai spostato",[
([(0,0,1)],"Questa cosa|*l'hanno spostata.|In piedi."),
([(1,0,1)],"È alta [quattrocentosettantadue~472] metri.|*Molto più della Torre Eiffel."),
([(2,0,1)],"Da fuori|ne vedi solo la cima."),
([(3,0,1)],"Il resto è sott'acqua.|Quattro gambe di cemento,|*fino a [trecento~300] metri."),
([(4,0,1)],"Nel [millenovecentonovantacinque~1995]|la trascinano|*in mezzo al mare."),
([(5,0,1)],"[Duecento~200] chilometri,|*in sette giorni."),
([(6,0,1)],"Poi la fanno scendere piano,|*e la piantano nel fondo."),
([(7,0,1)],"Dentro una gamba|c'è un ascensore.|*Ci mette nove minuti."),
([(8,0,1)],"E laggiù|*hanno fatto|anche un concerto."),
([(9,0,1)],"Mandalo a chi|non riesce a spostare|*nemmeno il divano.")],
[(0,.4,'boom'),(1,.45,'boom'),(3,.75,'boom'),(5,.4,'ding'),(6,.75,'boom'),(8,.4,'ding'),(9,.6,'ding')])
V('derin','derin','DA NON CREDERE',"Cosa c'era dietro|questa parete?",[
([(0,0,1)],"Dietro la parete|di questa cantina|*c'era una città."),
([(1,0,1)],"Turchia, [millenovecentosessantatré~1963].|Un uomo fa dei lavori in casa|*e butta giù un muro."),
([(2,0,1)],"Trova un corridoio.|Poi un altro.|*E un altro ancora."),
([(3,0,1)],"Si scende|*per [ottantacinque~85] metri."),
([(4,0,1)],"Ci potevano stare|*[ventimila~20.000] persone."),
([(5,0,1)],"E anche gli animali.|*Le stalle erano lì sotto."),
([(6,0,1)],"Se arrivava un nemico,|una ruota di pietra|*chiudeva il passaggio."),
([(7,0,1)],"E l'aria?|*Scendeva da pozzi|lunghissimi."),
([(8,0,1)],"In paese li usavano per l'acqua.|*Senza sapere|cosa c'era intorno."),
([(9,0,1)],"Mandalo a chi|*vuole buttare giù|una parete.")],
[(0,.4,'boom'),(1,.55,'boom'),(3,.7,'boom'),(4,.5,'ding'),(6,.6,'boom'),(7,.3,'ding'),(8,.5,'ding'),(9,.6,'ding')])
V('tokyo','tokyo','DA NON CREDERE',"Cosa c'è sotto|Tokyo?",[
([(0,0,1)],"Sembra un tempio.|*Invece serve|a non far allagare Tokyo."),
([(1,0,1)],"[Cinquantanove~59] colonne.|*Ognuna pesa [cinquecento~500] tonnellate."),
([(2,0,1)],"Quando piove troppo,|i fiumi salgono.|*E la terra se li beve."),
([(3,0,1)],"L'acqua cade in cinque pozzi,|*alti [settanta~70] metri."),
([(4,0,1)],"Corre in un tunnel|lungo sei chilometri,|*[cinquanta~50] metri sottoterra."),
([(5,0,1)],"E arriva qui,|*nella sala delle colonne."),
([(6,0,1)],"Poi le pompe|la sputano|*in un fiume più grande."),
([(7,0,1)],"Una piscina|*al secondo."),
([(8,0,1)],"E quando è asciutta,|*ci portano i turisti."),
([(9,0,1)],"Mandalo a chi|*dimentica sempre|l'ombrello.")],
[(0,.4,'boom'),(1,.45,'boom'),(2,.55,'boom'),(3,.4,'boom'),(6,.35,'boom'),(7,.35,'ding'),(9,.6,'ding')])
V('ferro','ferro','DA NON CREDERE',"Perché la Torre Eiffel|cambia altezza?",[
([(0,0,1)],"D'estate|la Torre Eiffel|*cresce."),
([(1,0,1)],"Il ferro si scalda|*e si allunga."),
([(2,0,1)],"Tra il gelo e l'estate|ballano|*fino a [quindici~15] centimetri."),
([(3,0,1)],"Poi il sole scalda|un lato solo.|*E lei si piega dall'altra parte."),
([(4,0,1)],"La tengono insieme|due milioni e mezzo|*di rivetti."),
([(5,0,1)],"Eppure|*è quasi tutta aria."),
([(6,0,1)],"Se la fondessi|in una lastra larga come la base,|*sarebbe alta sei centimetri."),
([(7,0,1)],"Ogni sette anni circa|la ridipingono.|*[Sessanta~60] tonnellate di vernice."),
([(8,0,1)],"A mano.|*Col pennello."),
([(9,0,1)],"Mandalo a chi|*giura di essere cresciuto|di un centimetro.")],
[(0,.4,'boom'),(1,.45,'ding'),(2,.65,'ding'),(3,.5,'boom'),(4,.4,'boom'),(6,.65,'boom'),(8,.4,'ding'),(9,.6,'ding')])
V('galleggia','galleggia','DA NON CREDERE',"Perché una nave|non affonda?",[
([(0,0,1)],"Un chiodo affonda.|*Questa nave no.|Eppure è d'acciaio anche lei."),
([(1,0,1)],"È lunga [quattrocento~400] metri.|*Più dell'altezza della Torre Eiffel."),
([(2,0,1)],"E porta fino a|*[ventiquattromila~24.000] container."),
([(3,0,1)],"Il trucco?|*Dentro è piena d'aria."),
([(4,0,1)],"Quando entra in mare|*sposta una montagna d'acqua."),
([(5,0,1)],"E quell'acqua|spinge per tornare al suo posto.|*La tiene su lei."),
([(6,0,1)],"Schiaccia la nave|in una palla d'acciaio.|*Va a fondo subito."),
([(7,0,1)],"Pesa uguale.|*Ma sposta molta meno acqua."),
([(8,0,1)],"E sotto il mare|ne nasconde un pezzo|*alto [sedici~16] metri."),
([(9,0,1)],"Mandalo a chi|fa il morto a galla|*e affonda.")],
[(0,.5,'boom'),(1,.4,'ding'),(3,.4,'ding'),(4,.45,'boom'),(5,.4,'boom'),(6,.45,'boom'),(8,.5,'ding'),(9,.6,'ding')])
V('semi','semi','DA NON CREDERE',"Cosa nascondono|sotto il ghiaccio?",[
([(0,0,1)],"In questa montagna|c'è la dispensa|*di riserva del mondo."),
([(1,0,1)],"Siamo alle Svalbard,|*vicino al Polo Nord."),
([(2,0,1)],"Un tunnel entra nella roccia|*per [centoventi~120] metri."),
([(3,0,1)],"In fondo|*fa meno diciotto gradi."),
([(4,0,1)],"Ci sono semi.|*Più di un milione|di campioni."),
([(5,0,1)],"Grano, riso, mais.|*Da tutto il pianeta."),
([(6,0,1)],"Sta a [centotrenta~130] metri sul mare.|*Così resta all'asciutto|anche se si alza."),
([(7,0,1)],"L'hanno già usata.|La guerra in Siria|*aveva bloccato una banca dei semi."),
([(8,0,1)],"I semi sono usciti da qui,|*sono ricresciuti,|e sono tornati indietro."),
([(9,0,1)],"Mandalo a chi|*ha il freezer|pieno di avanzi.")],
[(0,.5,'boom'),(1,.5,'ding'),(3,.4,'boom'),(4,.4,'ding'),(6,.5,'boom'),(8,.5,'ding'),(9,.6,'ding')])
V('stelle','stelle','STANOTTE',"Cosa cade|dal cielo stanotte?",[
([(0,0,1)],"Stanotte|*piove polvere|dallo spazio."),
([(1,0,1)],"Sono granelli.|*Grandi come la sabbia."),
([(2,0,1)],"Ma arrivano|*a [quarantuno~41] chilometri|al secondo."),
([(3,0,1)],"L'aria davanti si schiaccia|e si accende.|*Eccola, la stella cadente."),
([(4,0,1)],"Li ha persi un asteroide.|*Forse è una cometa morta."),
([(5,0,1)],"E ogni gennaio|*la Terra passa|in mezzo alla sua polvere."),
([(6,0,1)],"Al buio vero|se ne possono vedere|*anche cento in un'ora."),
([(7,0,1)],"Guarda tra le tre e le sei.|*Lontano dai lampioni."),
([(8,0,1)],"La Luna stavolta|*è sottile,|e non dà fastidio."),
([(9,0,1)],"Mandalo a chi|stanotte|*resta sveglio con te.")],
[(0,.4,'boom'),(1,.4,'ding'),(2,.4,'boom'),(3,.5,'boom'),(4,.5,'ding'),(5,.6,'ding'),(6,.45,'boom'),(7,.6,'ding'),(9,.6,'ding')])
V('ferma','ferma','E SE…',"E se la Terra|si fermasse?",[
([(0,0,1)],"La Terra si ferma.|*Tu no."),
([(1,0,1)],"Parti verso est|*a più di mille all'ora."),
([(2,0,1)],"A Palermo voli|*più veloce che a Milano."),
([(3,0,1)],"E il mare|*ti corre dietro."),
([(4,0,1)],"L'unico posto fermo|*è il Polo."),
([(5,0,1)],"Di che città sei?|*Ti dico a quanto voli.")],
[(0,.32,'boom'),(1,.3,'boom'),(2,.45,'ding'),(3,.3,'boom'),(5,.5,'ding')])
V('mare','mare','E SE…',"La tua città|finisce sott'acqua?",[
([(0,0,1)],"Se si scioglie tutto il ghiaccio,|*il mare sale di [settanta~70] metri."),
([(1,0,1)],"Venezia? Sparita.|*Anche Pisa."),
([(2,0,1)],"Il Colosseo|*finisce quasi tutto sotto."),
([(3,0,1)],"La Pianura Padana|*diventa un golfo."),
([(4,0,1)],"Milano e Torino|*restano all'asciutto."),
([(5,0,1)],"Scrivi la tua città.|*Sopra o sotto?")],
[(0,.5,'boom'),(1,.3,'boom'),(2,.55,'boom'),(4,.35,'ding'),(5,.5,'ding')])
V('uguale','uguale','LO SAPEVI?',"Napoli è più a nord|di New York?",[
([(0,0,1)],"Napoli|*è più a nord|di New York."),
([(1,0,1)],"Non ci credi?|*Segui la linea."),
([(2,0,1)],"Roma|*è alta come Chicago."),
([(3,0,1)],"Milano|*come Montréal."),
([(4,0,1)],"Dove a gennaio|*fa meno dieci."),
([(5,0,1)],"Scrivi la tua città.|*Ti dico la gemella.")],
[(0,.25,'boom'),(1,.65,'ding'),(2,.65,'ding'),(3,.65,'ding'),(4,.3,'boom'),(5,.5,'ding')])
V('sole','sole','E SE…',"E se il Sole|si spegnesse ora?",[
([(0,0,1)],"Il Sole si è appena spento.|*E tu non lo sai."),
([(1,0,1)],"Per otto minuti|*lo vedi ancora."),
([(2,0,1)],"Poi buio.|*Di colpo."),
([(3,0,1)],"Sparisce|*anche la Luna."),
([(4,0,1)],"In una settimana|*il mondo è sotto zero."),
([(5,0,1)],"Hai otto minuti.|*Chi chiami?")],
[(0,.14,'boom'),(1,.3,'ding'),(2,.28,'boom'),(3,.4,'boom'),(5,.5,'ding')])
V('valle','valle','LO SAPEVI?',"Ci stiamo tutti|in Valle d'Aosta?",[
([(0,0,1)],"Tutta la gente del mondo|*ci sta|in Valle d'Aosta."),
([(1,0,1)],"Otto miliardi di persone.|*In piedi."),
([(2,0,1)],"Due o tre|*per ogni metro quadro."),
([(3,0,1)],"E tutto il resto del pianeta?|*Vuoto."),
([(4,0,1)],"Tu vicino a chi|*ti metti?")],
[(0,.6,'boom'),(1,.35,'boom'),(2,.4,'ding'),(3,.6,'boom'),(4,.5,'ding')])
V('stelleb','stelle','STANOTTE',"Guarda il cielo|stanotte",[
([(0,0,1)],"Stanotte|*piove polvere|dallo spazio."),
([(2,0,1)],"Arriva a [quarantuno~41] chilometri|*al secondo."),
([(3,0,1)],"L'aria davanti si accende.|*Ed è una stella cadente."),
([(7,0,1)],"Guarda tra le tre e le sei.|*Lontano dai lampioni."),
([(9,0,1)],"Tu resti sveglio|*o dormi?")],
[(0,.4,'boom'),(1,.4,'boom'),(2,.45,'boom'),(3,.6,'ding'),(4,.5,'ding')])
V('ovest','ovest','LO SAPEVI?',"Trieste è più a ovest|di Napoli?",[
([(0,0,1)],"Trieste|*è più a ovest|di Napoli."),
([(1,0,1)],"Guarda la linea.|*Non mente."),
([(2,0,1)],"Venezia|*è più a ovest|di Roma."),
([(3,0,1)],"E sotto Milano|*c'è la Sardegna."),
([(4,0,1)],"L'Italia è storta.|*Molto più di quanto pensi."),
([(5,0,1)],"Tu di dove sei?|*Est o ovest?")],
[(0,.3,'boom'),(1,.4,'ding'),(2,.5,'boom'),(3,.45,'ding'),(5,.5,'ding')])
V('salto','salto','E SE…',"Se saltiamo|tutti insieme?",[
([(0,0,1)],"Tutti gli italiani|*saltano insieme."),
([(1,0,1)],"Quasi sessanta milioni.|*Nello stesso istante."),
([(2,0,1)],"La Terra si sposta|*meno di un atomo."),
([(3,0,1)],"Però il botto|*lo sentono tutti."),
([(4,0,1)],"Tu salti|*o resti fermo?")],
[(0,.35,'boom'),(2,.55,'ding'),(3,.4,'boom'),(4,.5,'ding')])
