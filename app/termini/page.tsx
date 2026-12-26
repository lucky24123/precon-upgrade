import type { Metadata } from "next";
import LegalPage, { type LegalContent } from "../../components/LegalPage";
import { SITE_NAME } from "../../lib/site";

export const metadata: Metadata = {
  title: `Termini di servizio — ${SITE_NAME}`,
  description: "Termini di servizio di Precon Upgrade, strumento gratuito e non ufficiale per i mazzi Commander di Magic: The Gathering.",
  alternates: { canonical: "/termini" },
};

const EMAIL = "lucianoippolito49@gmail.com";

const it: LegalContent = {
  title: "Termini di servizio",
  intro: "Usando Precon Upgrade accetti questi termini. Se non sei d'accordo, ti chiediamo di non usare il sito.",
  updated: "Ultimo aggiornamento: 26 dicembre 2026",
  sections: [
    {
      title: "Il servizio",
      body: [
        "Precon Upgrade è uno strumento gratuito che suggerisce upgrade per i mazzi precostruiti Commander e crea basi di mazzo, usando le statistiche pubbliche di EDHREC e i dati delle carte di Scryfall. Non usa intelligenza artificiale.",
      ],
    },
    {
      title: "Sito non ufficiale",
      body: [
        "Precon Upgrade non è affiliato, approvato né sponsorizzato da Wizards of the Coast, EDHREC o Scryfall. Magic: The Gathering, i nomi e le immagini delle carte appartengono ai rispettivi titolari.",
      ],
    },
    {
      title: "Account",
      body: [
        "Puoi creare un account accedendo con Google o GitHub, per salvare i tuoi mazzi. Sei responsabile dell'uso del tuo account e della riservatezza delle credenziali del provider che usi per accedere. Puoi smettere di usarlo e chiederne la cancellazione in qualsiasi momento, come spiegato nell'informativa sulla privacy.",
        "Per creare un account devi avere almeno 14 anni. Se sei minorenne, ti chiediamo di usare il sito solo con la supervisione di un adulto.",
      ],
    },
    {
      title: "Uso corretto",
      body: [
        "Ti chiediamo di non:",
        [
          "usare il sito in modo da sovraccaricarlo, ad esempio con richieste automatiche massive;",
          "tentare di accedere ai dati di altri utenti o aggirare le misure di sicurezza;",
          "copiare in modo massivo i contenuti o i dati prodotti dal sito per riutilizzarli altrove;",
          "usare il servizio per attività illegali.",
        ],
        "Possiamo sospendere o chiudere gli account che violano queste regole, senza preavviso quando la violazione è grave.",
      ],
    },
    {
      title: "Suggerimenti, bracket e prezzi",
      body: [
        "Gli upgrade e i mazzi sono suggerimenti automatici basati su statistiche di popolarità: non sono consigli strategici garantiti. Le sostituzioni proposte nascono da un confronto meccanico tra dati EDHREC, legalità e identità colore delle carte, e non da una valutazione umana del tuo mazzo.",
        "L'indicazione del bracket (da 1 a 5) è un calcolo automatico basato sulle linee guida pubbliche di Commander, che sono esse stesse in versione beta e non costituiscono regole ufficiali del formato. Il bracket mostrato è quindi un'indicazione di massima e non certifica il livello di potenza reale del mazzo. Il sito non rileva le combinazioni di due carte che chiudono la partita: l'assenza di segnalazioni non significa che il mazzo non contenga combo.",
        "I prezzi sono stime in euro, spedizione esclusa, ricavate da fonti di mercato di terze parti e aggiornate al momento della richiesta. Possono essere diversi dai prezzi reali, non tengono conto delle condizioni del venditore e possono variare dopo il calcolo. Controlla sempre carte e prezzi prima di acquistare.",
      ],
    },
    {
      title: "Link di affiliazione",
      body: [
        "Alcuni collegamenti, come quello a TCGplayer, sono link di affiliazione: potremmo ricevere una commissione sugli acquisti idonei, senza costi aggiuntivi per te. Gli acquisti avvengono sui siti esterni e sono regolati dalle loro condizioni. Non controlliamo quei siti e non rispondiamo dei loro contenuti, prezzi o spedizioni.",
      ],
    },
    {
      title: "Disponibilità del servizio",
      body: [
        "Il servizio è offerto gratuitamente «così com'è» e «come disponibile». Non garantiamo che sia sempre accessibile, privo di errori o che i dati di EDHREC e Scryfall siano completi e aggiornati. Possiamo modificare, sospendere o interrompere il servizio, in tutto o in parte, in qualsiasi momento. Non abbiamo obbligo di conservare i mazzi salvati a tempo indefinito, ma ti avviseremo sul sito in caso di interruzioni programmate rilevanti.",
      ],
    },
    {
      title: "Contenuti che salvi",
      body: [
        "I mazzi che salvi restano tuoi. Ci autorizzi soltanto a conservarli e a mostrarli a te, per il funzionamento del servizio. Non li pubblichiamo e non li condividiamo con altri utenti.",
      ],
    },
    {
      title: "Responsabilità",
      body: [
        "Nei limiti consentiti dalla legge, non siamo responsabili di perdite, mancati guadagni o danni derivanti dall'uso del sito, dai suggerimenti proposti o dagli acquisti effettuati presso siti esterni. Restano salvi i diritti che la legge riconosce ai consumatori, che non possono essere esclusi o limitati da questi termini.",
      ],
    },
    {
      title: "Modifiche",
      body: [
        "Possiamo aggiornare questi termini. La data in alto indica l'ultima versione. Se le modifiche sono sostanziali lo segnaleremo sul sito. Continuare a usare il servizio dopo l'aggiornamento significa accettare la nuova versione.",
      ],
    },
    {
      title: "Legge applicabile e foro competente",
      body: [
        "Questi termini sono regolati dalla legge italiana. Per le controversie è competente il foro del luogo di residenza o domicilio del consumatore, quando la legge lo prevede. Negli altri casi è competente il foro di residenza del titolare del servizio.",
        `Per domande scrivi a ${EMAIL}.`,
      ],
    },
  ],
};

const en: LegalContent = {
  title: "Terms of service",
  intro: "By using Precon Upgrade you agree to these terms. If you don't agree, please don't use the site.",
  updated: "Last updated: December 26, 2026",
  sections: [
    {
      title: "The service",
      body: [
        "Precon Upgrade is a free tool that suggests upgrades for Commander precons and builds deck bases, using public EDHREC statistics and Scryfall card data. It does not use artificial intelligence.",
      ],
    },
    {
      title: "Unofficial site",
      body: [
        "Precon Upgrade is not affiliated with, endorsed or sponsored by Wizards of the Coast, EDHREC or Scryfall. Magic: The Gathering, card names and images belong to their respective owners.",
      ],
    },
    {
      title: "Accounts",
      body: [
        "You can create an account by signing in with Google or GitHub to save your decks. You are responsible for the use of your account and for keeping the credentials of the provider you use to sign in confidential. You can stop using it and request its deletion at any time, as explained in the privacy policy.",
        "You must be at least 14 years old to create an account. If you are a minor, please use the site only with adult supervision.",
      ],
    },
    {
      title: "Fair use",
      body: [
        "Please do not:",
        [
          "use the site in a way that overloads it, for example with massive automated requests;",
          "try to access other users' data or bypass security measures;",
          "mass-copy the site's content or generated data for reuse elsewhere;",
          "use the service for illegal activities.",
        ],
        "We may suspend or close accounts that break these rules, without notice where the breach is serious.",
      ],
    },
    {
      title: "Suggestions, brackets and prices",
      body: [
        "Upgrades and decks are automatic suggestions based on popularity statistics, not guaranteed strategic advice. Proposed swaps come from a mechanical comparison of EDHREC data, card legality and color identity, not from a human review of your deck.",
        "The bracket indicator (1 to 5) is an automatic estimate based on the public Commander bracket guidelines, which are themselves in beta and are not official format rules. The bracket shown is therefore an approximate indication and does not certify your deck's real power level. The site does not detect two-card combos that end the game: the absence of a warning does not mean your deck contains no combo.",
        "Prices are estimates in euros, shipping excluded, drawn from third-party market sources and updated at the time of your request. They may differ from actual prices, do not account for seller condition and may change after the calculation. Always check cards and prices before buying.",
      ],
    },
    {
      title: "Affiliate links",
      body: [
        "Some links, such as the TCGplayer one, are affiliate links: we may earn a commission on qualifying purchases at no extra cost to you. Purchases happen on external sites and are governed by their terms. We do not control those sites and are not responsible for their content, prices or shipping.",
      ],
    },
    {
      title: "Service availability",
      body: [
        "The service is provided free of charge \"as is\" and \"as available\". We do not guarantee that it will always be reachable, error-free, or that EDHREC and Scryfall data will be complete and up to date. We may modify, suspend or discontinue the service, in whole or in part, at any time. We have no obligation to keep saved decks indefinitely, but we will announce relevant scheduled interruptions on the site.",
      ],
    },
    {
      title: "Content you save",
      body: [
        "The decks you save remain yours. You only authorize us to store them and show them to you, for the operation of the service. We do not publish them or share them with other users.",
      ],
    },
    {
      title: "Liability",
      body: [
        "To the extent permitted by law, we are not liable for losses, lost profits or damages arising from the use of the site, its suggestions or purchases made on external sites. Your statutory consumer rights are not affected and cannot be excluded or limited by these terms.",
      ],
    },
    {
      title: "Changes",
      body: [
        "We may update these terms. The date at the top shows the latest version. We will announce substantial changes on the site. Continuing to use the service after an update means you accept the new version.",
      ],
    },
    {
      title: "Governing law and jurisdiction",
      body: [
        "These terms are governed by Italian law. For disputes, the competent court is the one where the consumer is resident or domiciled, where the law so provides. In other cases, the competent court is the one where the service operator is resident.",
        `For questions, write to ${EMAIL}.`,
      ],
    },
  ],
};

export default function TerminiPage() {
  return <LegalPage it={it} en={en} />;
}
