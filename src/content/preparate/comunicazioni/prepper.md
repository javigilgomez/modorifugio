---
title: "Comunicazioni livello Prepper: radio HF, CB, LoRa e licenze in Italia"
description: "Come comunicare quando cade tutto: patente di radioamatore in Italia, HF e VHF, banda cittadina CB-27, Meshtastic su LoRa, messaggeri satellitari, Starlink e il piano PACE."
categoria: comunicazioni
nivel: prepper
resumen: "Con il PMR446 parli con la tua via. Con l'HF parli con un altro continente. Ma non si improvvisa: ci sono esame, patente e pratica. La buona notizia è che esiste una rete di radioamatori che supporta la Protezione Civile."
checklist:
  - { item: "Walkie-talkie PMR446 per tutta la famiglia", nota: "Libero uso: non serve licenza." }
  - { item: "Radio CB 27 MHz conforme con antenna", nota: "Libero uso con apparati conformi. Il canale 9 è riservato alle emergenze." }
  - { item: "Ricetrasmettitore HF per le bande radioamatoriali", nota: "Serve la patente di radioamatore e il nominativo." }
  - { item: "Antenna dipolo HF a filo e cavo coassiale", nota: "Leggera ed economica: un'antena a filo ben tesa vale più di una costosa montata male." }
  - { item: "Batteria LiFePO4 da 12 V per alimentare la stazione radio" }
  - { item: "Nodi Meshtastic LoRa con antenna", nota: "Messaggi di testo senza rete mobile: limiti di potenza e duty cycle." }
  - { item: "Ricevitore a onde corte SW di buona qualità" }
  - { item: "Ricevitore SDR per ascoltare le frequenze", nota: "Solo ascolto: non trasmettere." }
  - { item: "Messaggero satellitare tipo Garmin inReach", nota: "Funziona senza copertura mobile. Richiede abbonamento." }
  - { item: "Starlink (kit Mini o Standard) come internet satellitare di riserva", nota: "Acquisto ufficiale su starlink.com. Il Mini consuma circa 25–40 W, lo Standard spesso 75–150 W: senza corrente o batteria, niente internet. Serve cielo libero e abbonamento." }
  - { item: "Borsa Faraday per un apparato di riserva" }
  - { item: "Quaderno con frequenze, canali e piano PACE", nota: "Primario, Alternativo, Contingenza, Emergenza." }
productos: []
comparativas: [radio-di-emergenza]
playbooks: [internet-down-globale, tempesta-solare, blackout, attacco-informatico]
faq:
  - q: "Serve una licenza per il walkie-talkie?"
    a: "Non per i PMR446 (libero uso nell'UE e in Italia). Per HF e VHF/UHF radioamatoriali serve superare un esame, ottenere la patente di operatore e poi l'autorizzazione generale con il tuo nominativo."
  - q: "I radioamatori aiutano davvero nelle emergenze?"
    a: "Sì. Diverse associazioni di radioamatori sono organizzazioni di volontariato di protezione civile e hanno garantito i collegamenti in molti terremoti e alluvioni, quando le reti ordinarie erano saturate o fuori uso. Per partecipare servono patente e nominativo in regola."
  - q: "Starlink funziona durante un blackout?"
    a: "Solo se gli dai corrente. Il Mini assorbe circa 25–40 W in modo continuo e lo Standard spesso 75–150 W: non si alimenta con un power bank da telefono. Serve una power station (o un generatore) con margine di batteria, più cielo libero e abbonamento attivo. Non sostituisce la radio a pile."
fuentes:
  - { nombre: "MIMIT: Ministero delle Imprese e del Made in Italy (radioamatori)", url: "https://www.mimit.gov.it/" }
  - { nombre: "ARI: Associazione Radioamatori Italiani", url: "https://www.ari.it/" }
  - { nombre: "Meshtastic: impostazioni radio per regione", url: "https://meshtastic.org/docs/overview/radio-settings/" }
  - { nombre: "Starlink Italia", url: "https://www.starlink.com/it" }
actualizado: 2026-11-22
---

## Una scala di portata

Comunicare è una scala, e ogni gradino ha la sua regola:

| Tecnologia | Portata tipica | Licenza in Italia? |
|---|---|---|
| PMR446 | da centinaia di metri a pochi km | No |
| CB 27 MHz | da pochi a decine di km | No (apparato conforme, max 4 W) |
| LoRa / Meshtastic | km o decine di km in catena | No (868 MHz, con limiti) |
| VHF/UHF e HF radioamatoriali | da locale a intercontinentale | **Sì**: esame, patente e nominativo |
| Satellite (inReach) | tutto il pianeta | No (abbonamento) |
| Starlink (internet satellitare) | banda larga dove il cielo è libero | No (abbonamento; serve corrente) |

## Radioamatori: la rete che continua a funzionare

La banda HF rimbalza sulla ionosfera e permette di comunicare a centinaia o migliaia di chilometri con un'antenna a filo e una batteria. È il sistema usato dai radioamatori nelle catastrofi. **In Italia** bisogna superare l'esame per la patente di radioamatore (elettronica, radiotecnica e normativa) presso gli uffici territoriali del Ministero e poi chiedere l'autorizzazione generale con il proprio nominativo. L'ARI e le altre associazioni organizzano corsi.

> **In Italia:** trasmettere sulle bande radioamatoriali senza patente e autorizzazione è un illecito. Ascoltare, invece, è libero. E diverse associazioni di radioamatori sono iscritte al volontariato di protezione civile e attivano reti radio di emergenza quando le comunicazioni ordinarie cadono.

## CB e LoRa: senza scartoffie

La banda cittadina CB-27 è a **libero uso**: niente licenza, apparato conforme e fino a 4 W; il canale 9 è riservato alle emergenze. **Meshtastic** funziona a 868 MHz nell'UE, anch'esso senza licenza, con limiti di potenza e di occupazione del canale. Serve per messaggi di testo nel quartiere o nella valle, non per videochiamate.

## Tempesta solare e radio

Una grande tempesta geomagnetica disturba le comunicazioni HF e il GPS per ore o giorni. Lì un ricevitore a onde corte, un trasmettitore VHF locale e un **piano PACE** (primario, alternativo, contingenza, emergenza) ti danno opzioni. Scrivi le frequenze su carta.

## Satellite, con molta prudenza

Un messaggero satellitare tipo inReach invia messaggi e un SOS da qualsiasi punto, senza rete mobile. È una polizza assicurativa con canone mensile. Se cade la rete elettrica dovrai ricaricarlo: da qui il power bank solare.

**Starlink** è un'altra cosa: internet vero (videochiamate, banca, notizie) via satellite, non un messaggero. Il kit Mini è il più sensato per un piano di emergenza: consuma circa **25–40 W**. Lo Standard, pensato per la casa, arriva spesso a **75–150 W** a seconda del modello e della temperatura. La differenza si sente: una power station da 500 Wh può tenere acceso il Mini per diverse ore, lo Standard molte meno. Senza corrente o una batteria adeguata, l'antenna non serve. Richiede anche **vista libera sul cielo**, un **abbonamento** attivo e, durante una tempesta solare intensa, il servizio può peggiorare. Compralo sul sito ufficiale di Starlink; su Amazon compaiono kit di terzi che non sono il canale ufficiale e possono dare problemi di attivazione o garanzia.

## Esercitarsi prima

Una radio che non hai mai usato non vale nulla. Riservate un pomeriggio all'anno a una simulazione di comunicazione in famiglia. I radioamatori locali di solito accolgono i principianti a braccia aperte.

Per avere mappe, guide e documenti anche senza rete, leggi la guida di livello prepper [hard disk e SSD di sopravvivenza: l'archivio offline di famiglia](/preparati/comunicazioni/hard-disk-ssd-sopravvivenza-offline/).
