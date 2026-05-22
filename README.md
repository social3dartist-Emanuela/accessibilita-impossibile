# ♿ Accessibilità Impossible — Serious Game Educativo

> **Rendi la città accessibile. Un problema alla volta.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)

---

## 📖 Cos'è Accessibilità Impossible?

**Accessibilità Impossible** è un *serious game* educativo online che sensibilizza i giocatori sul tema dell'**accessibilità urbana**, della **disabilità** e delle **barriere architettoniche**.

Il giocatore assume il ruolo di un **progettista urbano** incaricato di rendere la città accessibile a tutti, risolvendo 5 scenari reali ispirati a situazioni quotidiane che le persone con disabilità affrontano ogni giorno.

Ogni livello presenta un **problema concreto** da analizzare e risolvere, con feedback immediato e messaggi educativi che aiutano a comprendere l'importanza dell'accessibilità come diritto fondamentale.

---

## 🎯 Obiettivo Educativo

- **Sensibilizzare** sul tema delle barriere architettoniche
- **Far comprendere** che l'accessibilità non è un "favore" ma un diritto
- **Insegnare** le soluzioni corrette previste dalla normativa italiana
- **Sviluppare** empatia verso le esigenze delle persone con disabilità
- **Promuovere** la cultura dell'inclusione e della progettazione universale

---

## 🎮 Struttura del Gioco

### Menù Principale

Il gioco presenta un menù con **5 scenari/livelli** selezionabili liberamente:

| # | Livello | Problema |
|---|---------|----------|
| 1 | 🚧 **Marciapiede senza scivolo** | Il marciapiede non ha la rampa per le carrozzine |
| 2 | 🏢 **Ascensore rotto** | L'ascensore è guasto e non c'è alternativa |
| 3 | 🚻 **Bagno non accessibile** | Il bagno è troppo stretto e pieno di ostacoli |
| 4 | 🅿️ **Parcheggio occupato** | Il posto riservato è occupato abusivamente |
| 5 | 🚪 **Porta troppo stretta** | La porta non permette il passaggio della carrozzina |

### Ogni Livello Include

- 📝 **Titolo** e **introduzione narrativa** dello scenario
- 🎨 **Scena illustrata** in stile moderno (SVG interattivo)
- ❓ **3 domande progressive** con 4 opzioni ciascuna
- ✅ **Feedback immediato** dopo ogni scelta (corretto/sbagliato)
- ⭐ **Sistema di punteggio** (max 300 punti per livello)
- ⏱️ **Timer** di 5 minuti per livello
- 💡 **Frase educativa finale** con il messaggio chiave
- 🔄 Pulsanti **"Torna al menù"** e **"Livello successivo"**

### Punteggio e Classifiche

| Punteggio | Grado |
|-----------|-------|
| 1200 - 1500 | 🥇 Esperto di Accessibilità |
| 900 - 1199 | 🥈 Buon Cittadino |
| 600 - 899 | 🥉 In Cammino |
| 0 - 599 | 💪 Continua a Imparare |

**Punteggio massimo totale:** 1.500 punti (300 × 5 livelli)

---

## ⏱️ Durata

- **Singolo livello:** max 5 minuti
- **Gioco completo:** max 25 minuti
- Perfetto per attività didattiche, workshop, presentazioni e sessioni formative

---

## 🚀 Come Avviare il Gioco

### In locale (senza server)

1. **Scarica** o clona il repository:
   ```bash
   git clone https://github.com/TUO-USERNAME/accessibilita-impossible.git
   ```
2. Apri il file `index.html` direttamente nel browser (doppio clic o trascina nel browser)

### Con un server locale (opzionale)

Se preferisci usare un server locale:

```bash
# Con Python 3
cd accessibilita-impossible
python -m http.server 8000
# Apri http://localhost:8000

# Con Node.js (npx)
npx serve .
# Apri l'indirizzo mostrato nel terminale

# Con VS Code
# Installa l'estensione "Live Server" e clicca "Go Live"
```

---

## 🌐 Come Pubblicare su GitHub Pages

### Metodo 1: Tramite le impostazioni di GitHub

1. Carica il progetto su un repository GitHub
2. Vai nelle **Settings** del repository
3. Scorri fino alla sezione **Pages**
4. In **Source**, seleziona **Deploy from a branch**
5. Seleziona il branch **main** e la cartella **/ (root)**
6. Clicca **Save**
7. Dopo qualche minuto il gioco sarà disponibile all'indirizzo:
   ```
   https://TUO-USERNAME.github.io/accessibilita-impossible/
   ```

### Metodo 2: Da terminale con GitHub CLI

```bash
# Inizializza il repository
git init
git add .
git commit -m "🎮 Accessibilità Impossible - prima versione"

# Crea il repository su GitHub e pubblica
gh repo create accessibilita-impossible --public --source=. --push

# Attiva GitHub Pages
gh api repos/TUO-USERNAME/accessibilita-impossible/pages \
  -X POST -f source.branch=main -f source.path=/
```

---

## 📱 Integrare nel Tuo Sito Web

### Con un iframe

```html
<iframe 
  src="https://TUO-USERNAME.github.io/accessibilita-impossible/" 
  width="100%" 
  height="800" 
  frameborder="0" 
  title="Accessibilità Impossible - Serious Game Educativo"
  style="border-radius: 12px; max-width: 1200px;">
</iframe>
```

### Con un link diretto

```html
<a href="https://TUO-USERNAME.github.io/accessibilita-impossible/" 
   target="_blank" 
   rel="noopener">
  🎮 Gioca ad Accessibilità Impossible
</a>
```

---

## 📂 Struttura dei File

```
accessibilita-impossible/
├── index.html    → Struttura HTML del gioco
├── style.css     → Design e stile visivo
├── script.js     → Logica del gioco e dati dei livelli
└── README.md     → Documentazione (questo file)
```

- **Nessuna dipendenza esterna** (oltre a Google Fonts)
- **Nessun framework** necessario
- **100% statico** — funziona ovunque

---

## 🎨 Caratteristiche Tecniche

- ✅ **HTML5 semantico** con attributi ARIA per l'accessibilità
- ✅ **CSS3 moderno** con variabili, glassmorphism, animazioni e gradienti
- ✅ **JavaScript vanilla** senza dipendenze
- ✅ **Responsive** — ottimizzato per desktop, tablet e smartphone
- ✅ **SVG inline** per le scene illustrate (leggere e scalabili)
- ✅ **LocalStorage** per salvare i progressi
- ✅ **Performance** — caricamento istantaneo, nessun build step
- ✅ **Accessibilità** — navigazione da tastiera, contrasto adeguato, `prefers-reduced-motion`

---

## 📜 Licenza

Questo progetto è rilasciato con licenza **MIT**. Puoi usarlo, modificarlo e distribuirlo liberamente, anche a scopo educativo e formativo.

---

## 👩‍🎨 Autore

**Social3dartist — Emanuela Negri**

Progetto realizzato con passione per promuovere la cultura dell'accessibilità e dell'inclusione attraverso il gioco.

> *"L'accessibilità non è un optional: è un diritto fondamentale."*
