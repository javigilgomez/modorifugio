---
title: "Energia livello Prepper: fotovoltaico a isola, LiFePO4 e generatore dual-fuel"
description: "Come realizzare un impianto fotovoltaico a isola con batterie LiFePO4, quando ha senso un generatore dual-fuel e la verità su gabbia di Faraday e impulsi elettromagnetici. Con note sulle regole in Italia."
categoria: energia-e-luce
nivel: prepper
resumen: "Per smettere di dipendere dalla rete: fotovoltaico con batterie LiFePO4 come pilastro, un generatore dual-fuel solo di supporto (e sempre fuori casa) e un po' di buon senso sul mito dell'EMP."
checklist:
  - { item: "Pannelli solari rigidi o pieghevoli da 400–800 W", nota: "Orientamento a sud, senza ombre tra le 10:00 e le 16:00." }
  - { item: "Regolatore di carica MPPT compatibile con pannelli e batterie" }
  - { item: "Batteria LiFePO4 da 12 V o 24 V con BMS", nota: "4.000+ cicli, sicure e senza manutenzione. Misura i consumi prima di comprare." }
  - { item: "Inverter a onda sinusoidale pura dimensionato per il tuo picco di potenza" }
  - { item: "Cablaggio, fusibili e protezioni della sezione corretta", nota: "È qui che nascono gli incendi. Nel dubbio, un installatore." }
  - { item: "Generatore inverter dual-fuel benzina/GPL", nota: "Solo all'aperto, a 3 m da finestre e porte." }
  - { item: "Commutatore di rete manuale installato da un elettricista", nota: "Impedisce che la corrente torni in rete e fulmini un tecnico." }
  - { item: "Taniche per carburante omologate con stabilizzante", nota: "Pochi litri, fuori dall'abitazione e lontano dal calore." }
  - { item: "Rilevatore di monossido di carbonio vicino a qualsiasi apparecchio a combustione" }
  - { item: "Borsa Faraday per radio, power bank e dispositivi di riserva", nota: "Protezione economica contro un impulso elettromagnetico; non è la priorità numero uno." }
  - { item: "Torcia ricaricabile e pile per 6 mesi d'uso", nota: "Con o senza impianto solare." }
productos: []
comparativas: [power-station-portatili, power-bank]
playbooks: [blackout, tempesta-solare, ondata-di-freddo, ondata-di-calore]
faq:
  - q: "Serve un'autorizzazione per un impianto fotovoltaico non collegato alla rete?"
    a: "Un impianto a isola non passa dalle pratiche di connessione con il distributore né dal GSE, ma deve rispettare le norme tecniche (CEI) e, se installato in modo fisso nell'abitazione, va realizzato da un installatore abilitato che rilascia la dichiarazione di conformità. In condominio o su edifici vincolati possono servire altri permessi: chiedi al tuo Comune."
  - q: "Una tempesta solare frigge il mio telefono?"
    a: "Di norma no. Le tempeste geomagnetiche colpiscono soprattutto linee elettriche lunghe e trasformatori, GPS e comunicazioni HF. Un piccolo apparecchio scollegato di solito non subisce danni."
fuentes:
  - { nombre: "GSE: Gestore dei Servizi Energetici", url: "https://www.gse.it/" }
  - { nombre: "NOAA SWPC: scale della meteorologia spaziale", url: "https://www.swpc.noaa.gov/noaa-scales-explanation" }
  - { nombre: "ESA: meteorologia spaziale e rete elettrica", url: "https://swe.ssa.esa.int/pow_pow" }
actualizado: 2026-11-22
---

## Prima di tutto, misura

L'errore più comune è comprare pannelli d'impulso. Fai un elenco di ciò che vuoi alimentare (frigo, router, luci, portatile, pompa) con la potenza in watt e le ore d'uso al giorno. Somma e avrai i **Wh giornalieri**. Una casa che vuole solo luci, router, telefoni e un frigo efficiente sta tra 1 e 2 kWh/giorno; con l'aria condizionata si impenna.

## Il pilastro: fotovoltaico + LiFePO4

Un impianto a isola ha quattro elementi: **pannelli**, **regolatore MPPT**, **batterie** e **inverter**. Le batterie al litio-ferro-fosfato (LiFePO4) hanno battuto quelle al piombo per l'uso domestico: più cicli, più sicure, nessuna manutenzione. Dimensiona con margine: un giorno senza sole non è un giorno senza consumi.

> **In Italia:** un impianto a isola, non collegato alla rete, non richiede la connessione con il distributore, ma deve rispettare le norme CEI e, se fisso, essere realizzato da un **installatore abilitato** con dichiarazione di conformità. Gli incendi degli impianti fai-da-te nascono quasi sempre da un cavo sottodimensionato.

## Generatore dual-fuel: di supporto, non pilastro

Un generatore inverter a benzina e GPL è un buon supporto per le giornate nuvolose e i carichi grandi (pompa, trapano, forno elettrico). Regole non negoziabili:

- **Sempre all'aperto**, lontano da finestre, porte e prese d'aria. Ogni anno ci sono intossicazioni da monossido di carbonio in garage e verande chiuse.
- **Non collegare mai il generatore a una presa di casa** senza un commutatore installato da un elettricista: puoi folgorare un tecnico del distributore.
- Carburante: poco, in taniche omologate, con stabilizzante e a rotazione, in un locale esterno. Lo stoccaggio domestico ha limiti di legge e rischi reali.
- Rumore: pensa ai vicini. Un inverter silenzioso è apprezzato.

## EMP e gabbia di Faraday: un po' di realismo

Un impulso elettromagnetico di origine nucleare ad alta quota è uno scenario a probabilità molto bassa. Le **tempeste solari** (vedi il playbook *Tempesta solare*) colpiscono soprattutto i **conduttori molto lunghi**: linee ad alta tensione, gasdotti, trasformatori. La tua radio tascabile scollegata non si brucia. Detto questo, una **borsa Faraday** costa poco e ti permette di tenere di riserva una radio, un power bank e un caricatore. Provala: mettici dentro un telefono acceso e chiamalo; se squilla, non funziona. E non metterci il tuo budget: prima batterie e acqua.

## Quello che salva davvero le notti

Una torcia frontale per persona, pile di ricambio, un power bank carico e una radio. L'impianto solare è il passo successivo, non il primo.
