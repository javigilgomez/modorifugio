---
title: "Power station per blackout: come dimensionarla, pannelli solari e UPS"
description: "Come scegliere e dimensionare una power station portatile e i pannelli solari per un blackout: calcolo dei Wh, quali apparecchi puoi tenere accesi e per quanto, e alternative come UPS o generatore."
categoria: energia-e-luce
nivel: avanzado
resumen: "Calcola i tuoi consumi in wattora, scegli una power station LiFePO4 su misura (da 250 Wh per le comunicazioni a 1 kWh per frigo o apparecchi medici) e aggiungi un pannello solare per ricaricarla."
checklist:
  - { item: "Elenco degli apparecchi critici con potenza (W) e ore d'uso" }
  - { item: "Power station portatile LiFePO4", cantidad: "250–1.000 Wh", nota: "In base al tuo calcolo dei consumi." }
  - { item: "Pannello solare pieghevole compatibile", cantidad: "100–200 W" }
  - { item: "UPS per router e ONT della fibra", nota: "Tiene in piedi internet finché la rete esterna funziona." }
  - { item: "Cavi e adattatori: XT60/MC4, USB-C PD, presa accendisigari" }
  - { item: "Lampade LED ricaricabili per ogni stanza" }
  - { item: "Piano di ricarica: riportare la power station all'80–100 % ogni 3 mesi" }
productos: [ecoflow-river-2, bluetti-eb3a, jackery-explorer-300-plus, ecoflow-river-2-pro, anker-solix-c1000]
comparativas: [power-station-portatili, power-bank]
playbooks: [blackout, ondata-di-calore, ondata-di-freddo, internet-down-globale]
faq:
  - q: "Una power station può tenere acceso il frigo?"
    a: "Sì, se ha capacità e potenza sufficienti. Guarda l'etichetta energetica del frigo (kWh/anno) e dividi per 365 per conoscere il consumo giornaliero approssimativo. Molti frigoriferi moderni consumano circa 0,5–1,5 kWh al giorno. Serve una power station da almeno 1 kWh per un giorno intero, oppure collegarlo a intervalli. Se il frigo resta spento, la guida <a href=\"/preparati/cibo/frigorifero-congelatore-blackout/\">frigo e congelatore durante un blackout</a> ti dice cosa salvare."
  - q: "Power station o generatore a benzina?"
    a: "La power station si usa in casa, non fa rumore né fumi e si ricarica col sole. Il generatore dà più energia, ma si può usare solo all'aperto, lontano dalle finestre, per il rischio di monossido di carbonio, e non va mai collegato all'impianto di casa senza un commutatore installato da un elettricista."
  - q: "Perché LiFePO4?"
    a: "Le batterie al litio-ferro-fosfato reggono molti più cicli di ricarica e sono termicamente più stabili di altre chimiche al litio. Per questo sono diventate lo standard delle power station."
fuentes:
  - { nombre: "EcoFlow: specifiche serie RIVER 2", url: "https://www.ecoflow.com/it/river-2-portable-power-station" }
  - { nombre: "WattLong: specifiche di 30 power station", url: "https://wattlong.com/models/" }
actualizado: 2026-12-10
---

## Passo 1: calcola i consumi

La formula è semplice: **watt dell'apparecchio × ore d'uso = wattora (Wh)**. Somma tutto e aggiungi un 15–20 % di margine per le perdite dell'inverter.

| Apparecchio | Potenza tipica | Uso in 24 h | Energia |
|---|---|---|---|
| Router + ONT fibra | 10–20 W | 24 h | 240–480 Wh |
| Telefono (ricarica completa) | — | 2 ricariche | ≈ 40 Wh |
| Portatile | 40–60 W | 4 h | 160–240 Wh |
| Luci LED | 5 W ciascuna | 3 × 5 h | 75 Wh |
| Ventilatore | 30–50 W | 6 h | 180–300 Wh |
| CPAP (senza umidificatore) | variabile | 8 h | vedi il manuale |

*Potenze indicative: guarda l'etichetta dell'apparecchio o usa un misuratore di consumo da presa.*

Prova il nostro [calcolatore batteria](/strumenti/calcolatore-batteria/) per farlo in un minuto.

## Passo 2: scegli la fascia

- **250–300 Wh** (RIVER 2, EB3A, Explorer 300 Plus): comunicazioni, luce e telefoni per un giorno. Pesano 3,5–4,6 kg.
- **700–800 Wh** (RIVER 2 Pro): aggiungi portatile, ventilatore o frigo a intervalli.
- **1 kWh o più** (SOLIX C1000 Gen 2): frigo, apparecchi medici o lavoro da remoto durante un blackout lungo.

Guarda due numeri: la **capacità** (Wh, per quanto tempo) e la **potenza in uscita** (W, quali apparecchi può alimentare). Un bollitore da 2.000 W non funzionerà con una power station da 300 W anche se la batteria è carica.

## Passo 3: aggiungi il sole

Un pannello pieghevole da 100–200 W permette di ricaricare durante il giorno. La produzione reale è inferiore a quella nominale: dipende da orientamento, stagione e nuvole. Come riferimento, un pannello da 100 W ben orientato in una giornata di sole può dare qualche centinaio di Wh. Mettilo all'aperto, perpendicolare al sole, e spostalo ogni poche ore.

## Passo 4: l'UPS per internet

Un piccolo UPS (gruppo di continuità) per router e ONT mantiene la connessione durante un'interruzione di corrente locale, purché la rete dell'operatore continui a funzionare. È il miglioramento più economico per chi lavora da casa.

Per scegliere la capacità in base a router, CPAP, frigo e caldaia, con le autonomie realistiche per fascia, leggi anche la guida [power station per blackout in casa: quanti Wh servono](/preparati/energia-e-luce/powerstation-blackout-casa/).

## Sicurezza

- Non collegare mai una power station o un generatore a una presa di casa per «alimentare l'impianto».
- Generatori a combustione solo all'aperto.
- Conserva le power station a temperatura moderata e con carica parziale se non le usi per mesi.
