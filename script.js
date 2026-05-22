// ============================================================
// ACCESSIBILITÀ IMPOSSIBLE — Script principale SENZA TIMER
// Livello completato SOLO con tutte le risposte corrette
// Immagini realistiche per ogni livello
// ============================================================

'use strict';

// ------------------------------------------------------------
// STATO DEL GIOCO
// ------------------------------------------------------------
const gameState = {
  currentLevel: 0,
  currentStep: 0,
  totalScore: 0,
  levelScore: 0,
  levelScores: [0, 0, 0, 0, 0],
  completedLevels: new Set()
};

// ------------------------------------------------------------
// DATI DEI LIVELLI
// ------------------------------------------------------------
const levelsData = [
  {
    icon: '🚧',
    title: 'Marciapiede senza scivolo',
    description: 'Risolvi il problema di un marciapiede inaccessibile',
    narrative: 'Sei un progettista urbano chiamato d’urgenza in Via Roma. Una persona in sedia a rotelle non riesce ad attraversare la strada perché il marciapiede non ha lo scivolo. Il bordo è alto 15 centimetri e non esiste alcuna rampa. Devi intervenire per risolvere il problema.',
    educationalMessage: 'Uno scivolo non è un favore: è il minimo per permettere a tutti di muoversi in autonomia.',
    steps: [
      {
        question: 'Qual è il problema principale in questa situazione?',
        options: [
          { text: 'Il marciapiede non ha uno scivolo per permettere il passaggio delle carrozzine', correct: true, feedback: 'Esatto! Il bordo alto del marciapiede è una barriera architettonica che impedisce il passaggio autonomo.' },
          { text: 'La strada è troppo larga per attraversare', correct: false, feedback: 'La larghezza della strada non è il problema principale. Il problema è il marciapiede senza scivolo.' },
          { text: 'Manca il semaforo pedonale', correct: false, feedback: 'Il semaforo può essere utile, ma anche con il semaforo il marciapiede resterebbe inaccessibile.' },
          { text: 'Il marciapiede è troppo stretto', correct: false, feedback: 'La larghezza non è il problema principale: è l’altezza del bordo senza scivolo a creare la barriera.' }
        ]
      },
      {
        question: 'Quale soluzione è la più efficace?',
        options: [
          { text: 'Costruire una rampa con pendenza adeguata e percorso continuo', correct: true, feedback: 'Perfetto! Una rampa sicura, con pendenza adeguata e percorso continuo, permette il passaggio autonomo.' },
          { text: 'Spostare il percorso pedonale sulla strada', correct: false, feedback: 'Non è sicuro spostare le persone sulla strada. Il marciapiede deve essere reso accessibile.' },
          { text: 'Mettere un’asse di legno provvisoria', correct: false, feedback: 'Una soluzione provvisoria può essere instabile e pericolosa. Serve un intervento strutturale.' },
          { text: 'Chiedere a un passante di sollevare la carrozzina', correct: false, feedback: 'Dipendere dagli altri non è accessibilità. L’obiettivo è garantire autonomia.' }
        ]
      },
      {
        question: 'Quale caratteristica deve avere la rampa per essere a norma?',
        options: [
          { text: 'Pendenza dolce, superficie antiscivolo e senza gradini', correct: true, feedback: 'Corretto! Una rampa deve essere sicura, stabile, continua e utilizzabile in autonomia.' },
          { text: 'Accessibile solo con l’aiuto di un accompagnatore', correct: false, feedback: 'Se serve obbligatoriamente un accompagnatore, non è vera accessibilità.' },
          { text: 'Pendenza ripida per risparmiare spazio', correct: false, feedback: 'Una pendenza troppo ripida è pericolosa e può impedire l’uso autonomo.' },
          { text: 'Superficie liscia in marmo lucido', correct: false, feedback: 'Una superficie troppo liscia può diventare scivolosa, soprattutto con pioggia o umidità.' }
        ]
      }
    ]
  },

  {
    icon: '🏢',
    title: 'Ascensore rotto',
    description: 'Gestisci l’emergenza di un ascensore fuori servizio',
    narrative: 'Sei il responsabile della manutenzione di un edificio pubblico. L’ascensore si è guastato e una persona con disabilità motoria deve raggiungere il terzo piano per una visita medica urgente. Le scale sono l’unica via, ma non sono accessibili. Come intervieni?',
    educationalMessage: 'Un ascensore rotto non è solo un disagio: per molte persone significa essere escluse.',
    steps: [
      {
        question: 'Qual è il problema principale?',
        options: [
          { text: 'L’ascensore è fuori servizio e non esiste un percorso alternativo accessibile', correct: true, feedback: 'Esatto! Senza ascensore funzionante e senza alternative accessibili, l’edificio diventa inaccessibile.' },
          { text: 'L’edificio ha troppi piani', correct: false, feedback: 'Il numero di piani non è il problema principale. Il problema è la mancanza di accesso verticale funzionante.' },
          { text: 'Le scale sono troppo ripide', correct: false, feedback: 'Anche scale comode non sarebbero utilizzabili da tutti.' },
          { text: 'Non c’è il portiere all’ingresso', correct: false, feedback: 'Il portiere non risolve il problema dell’accessibilità verticale.' }
        ]
      },
      {
        question: 'Quale soluzione è la più corretta?',
        options: [
          { text: 'Segnalare il guasto per riparazione urgente e attivare un percorso alternativo accessibile', correct: true, feedback: 'Perfetto! Serve una riparazione rapida e un piano alternativo davvero accessibile.' },
          { text: 'Suggerire di usare le scale con aiuto', correct: false, feedback: 'Le scale non sono una soluzione accessibile, nemmeno con aiuto. È anche una questione di sicurezza.' },
          { text: 'Aspettare che venga riparato nei tempi normali', correct: false, feedback: 'Per chi dipende dall’ascensore, il guasto può diventare un’esclusione immediata.' },
          { text: 'Mettere solo un cartello “fuori servizio”', correct: false, feedback: 'Un cartello informa, ma non risolve il problema.' }
        ]
      },
      {
        question: 'Cosa serve per prevenire questo problema in futuro?',
        options: [
          { text: 'Piano di manutenzione regolare e percorsi alternativi sempre disponibili', correct: true, feedback: 'Esatto! La prevenzione e la pianificazione sono fondamentali per garantire accessibilità continua.' },
          { text: 'Costruire più scale nel palazzo', correct: false, feedback: 'Più scale non risolvono il problema per chi non può usarle.' },
          { text: 'Limitare l’uso dell’ascensore', correct: false, feedback: 'Limitare l’uso crea altre barriere e non garantisce accessibilità.' },
          { text: 'Accettare che i guasti capitino', correct: false, feedback: 'I guasti possono capitare, ma bisogna avere un piano di emergenza accessibile.' }
        ]
      }
    ]
  },

  {
    icon: '🚻',
    title: 'Bagno non accessibile',
    description: 'Riprogetta un bagno per renderlo accessibile a tutti',
    narrative: 'Sei un architetto incaricato di ristrutturare i bagni di un centro commerciale. Il bagno attuale è troppo stretto per una sedia a rotelle, pieno di ostacoli, con la porta che si apre verso l’interno e il lavabo troppo alto. Devi riprogettarlo.',
    educationalMessage: 'Un bagno accessibile non è un dettaglio: è dignità, autonomia e partecipazione.',
    steps: [
      {
        question: 'Qual è il problema principale del bagno attuale?',
        options: [
          { text: 'Lo spazio è troppo stretto e pieno di ostacoli per una sedia a rotelle', correct: true, feedback: 'Corretto! Lo spazio insufficiente impedisce l’uso autonomo e sicuro del bagno.' },
          { text: 'Manca lo specchio sopra il lavabo', correct: false, feedback: 'Lo specchio è utile, ma non è il problema principale di accessibilità.' },
          { text: 'L’illuminazione è troppo debole', correct: false, feedback: 'L’illuminazione conta, ma qui la barriera principale è lo spazio non accessibile.' },
          { text: 'Manca il dispenser del sapone', correct: false, feedback: 'Il dispenser è un accessorio, non la barriera principale.' }
        ]
      },
      {
        question: 'Quale ristrutturazione è la più completa e corretta?',
        options: [
          { text: 'Ampliare lo spazio, aggiungere maniglioni, porta adeguata e lavabo accessibile', correct: true, feedback: 'Perfetto! Un intervento completo garantisce autonomia, sicurezza e dignità.' },
          { text: 'Aggiungere solo un cartello “bagno per disabili”', correct: false, feedback: 'Un cartello senza interventi reali non rende il bagno accessibile.' },
          { text: 'Rimuovere solo gli ostacoli dal pavimento', correct: false, feedback: 'È un primo passo, ma da solo non basta.' },
          { text: 'Costruire un bagno separato all’esterno dell’edificio', correct: false, feedback: 'Separare il bagno accessibile può diventare discriminatorio. Deve essere integrato negli spazi comuni.' }
        ]
      },
      {
        question: 'Quali elementi specifici deve avere un bagno accessibile?',
        options: [
          { text: 'Spazio di manovra, maniglioni, porta adeguata, sanitari e lavabo accessibili', correct: true, feedback: 'Esatto! Serve un progetto complessivo, non un singolo accessorio.' },
          { text: 'Solo un water più grande del normale', correct: false, feedback: 'Il water è solo uno degli elementi. Serve tutto lo spazio di manovra.' },
          { text: 'Solo una porta più larga dell’attuale', correct: false, feedback: 'La porta è importante, ma da sola non basta.' },
          { text: 'Un campanello di emergenza come unica misura', correct: false, feedback: 'Il campanello è utile, ma il bagno deve essere utilizzabile in autonomia.' }
        ]
      }
    ]
  },

  {
    icon: '🅿️',
    title: 'Parcheggio occupato',
    description: 'Gestisci un parcheggio riservato occupato abusivamente',
    narrative: 'Sei un vigile urbano in servizio nel centro città. Ricevi una segnalazione: una persona con disabilità non riesce a parcheggiare perché il posto riservato è occupato da un’auto senza contrassegno. Come gestisci la situazione?',
    educationalMessage: 'Il parcheggio riservato non è un privilegio: è lo spazio necessario per poter uscire dall’auto.',
    steps: [
      {
        question: 'Qual è il problema principale?',
        options: [
          { text: 'Il parcheggio riservato è occupato abusivamente da un’auto senza contrassegno', correct: true, feedback: 'Corretto! Occupare abusivamente un posto riservato impedisce l’accesso a chi ne ha bisogno.' },
          { text: 'Non ci sono abbastanza parcheggi generici nella zona', correct: false, feedback: 'La mancanza di posti generici non giustifica l’occupazione di un posto riservato.' },
          { text: 'Il parcheggio riservato è troppo lontano dalla farmacia', correct: false, feedback: 'La distanza non è il problema principale: il posto è occupato abusivamente.' },
          { text: 'La segnaletica è poco visibile', correct: false, feedback: 'Anche se la segnaletica fosse migliorabile, non giustifica l’occupazione abusiva.' }
        ]
      },
      {
        question: 'Quale azione è la più corretta e completa?',
        options: [
          { text: 'Sanzionare la violazione, far liberare il posto e sensibilizzare sul rispetto degli spazi riservati', correct: true, feedback: 'Perfetto! Serve un’azione concreta e anche educazione civica.' },
          { text: 'Cercare un altro parcheggio nelle vicinanze', correct: false, feedback: 'Non deve essere la persona con disabilità ad adattarsi alla violazione degli altri.' },
          { text: 'Lasciare solo un biglietto sul parabrezza', correct: false, feedback: 'Un biglietto può sensibilizzare, ma non risolve davvero il problema.' },
          { text: 'Ignorare la situazione', correct: false, feedback: 'È grave: può impedire l’accesso a servizi essenziali.' }
        ]
      },
      {
        question: 'Perché il parcheggio riservato è più largo di uno standard?',
        options: [
          { text: 'Per permettere l’apertura completa delle portiere e la discesa con carrozzina o ausili', correct: true, feedback: 'Esatto! Lo spazio laterale serve per muoversi in sicurezza e autonomia.' },
          { text: 'Per i SUV che sono auto più grandi', correct: false, feedback: 'Non c’entra la dimensione dell’auto: c’entra lo spazio necessario per il trasferimento.' },
          { text: 'Per comodità generica dei conducenti', correct: false, feedback: 'Non è comodità: è necessità funzionale.' },
          { text: 'Per poter parcheggiare due auto piccole affiancate', correct: false, feedback: 'No, è uno spazio riservato a un solo veicolo autorizzato.' }
        ]
      }
    ]
  },

  {
    icon: '🚪',
    title: 'Porta troppo stretta',
    description: 'Rendi accessibile l’ingresso di un negozio',
    narrative: 'Sei il titolare di un negozio nel centro storico. Un cliente in sedia a rotelle ti fa notare che la porta del tuo negozio è larga solo 60 centimetri e non riesce a entrare. Vuoi rendere il tuo negozio accessibile a tutti.',
    educationalMessage: 'Una porta aperta non basta: deve essere davvero attraversabile.',
    steps: [
      {
        question: 'Qual è il problema principale?',
        options: [
          { text: 'La porta è troppo stretta per permettere il passaggio di una sedia a rotelle', correct: true, feedback: 'Corretto! Una porta troppo stretta impedisce fisicamente l’ingresso.' },
          { text: 'La porta è troppo pesante da aprire', correct: false, feedback: 'Il peso può essere un problema, ma qui il problema principale è la larghezza.' },
          { text: 'Manca la maniglia sulla porta', correct: false, feedback: 'Anche con la maniglia, una porta troppo stretta resta inaccessibile.' },
          { text: 'Il negozio è in una zona pedonale', correct: false, feedback: 'La zona pedonale non c’entra con la larghezza della porta.' }
        ]
      },
      {
        question: 'Quale soluzione è la più corretta?',
        options: [
          { text: 'Installare una porta più larga, con apertura facilitata e spazio di manovra', correct: true, feedback: 'Perfetto! L’accesso deve permettere l’ingresso autonomo e sicuro.' },
          { text: 'Servire il cliente fuori dal negozio', correct: false, feedback: 'Servire fuori non è inclusione: tutti devono poter entrare.' },
          { text: 'Rimuovere completamente la porta', correct: false, feedback: 'Non è una soluzione pratica. Serve un ingresso accessibile e sicuro.' },
          { text: 'Installare un campanello per chiedere assistenza', correct: false, feedback: 'Il campanello non sostituisce l’accessibilità autonoma.' }
        ]
      },
      {
        question: 'Quale larghezza minima deve avere una porta accessibile?',
        options: [
          { text: 'Almeno 80-90 cm di luce netta, con spazio libero per la manovra', correct: true, feedback: 'Esatto! Serve una larghezza adeguata e spazio sufficiente per muoversi.' },
          { text: '50 cm sono sufficienti se la porta si apre bene', correct: false, feedback: '50 cm sono insufficienti per una sedia a rotelle o altri ausili.' },
          { text: 'La larghezza non è importante, basta che si apra facilmente', correct: false, feedback: 'La larghezza è fondamentale.' },
          { text: 'Deve essere larga come un portone da garage', correct: false, feedback: 'Non serve esagerare: serve una misura corretta e funzionale.' }
        ]
      }
    ]
  }
];

// ------------------------------------------------------------
// IMMAGINI REALISTICHE DEI LIVELLI
// ------------------------------------------------------------
const getSceneSVG = (levelIndex) => {
  const level = levelsData[levelIndex];

  const images = [
    'immagini-livelli/livello1.png',
    'immagini-livelli/livello2.png',
    'immagini-livelli/livello3.png',
    'immagini-livelli/livello4.png',
    'immagini-livelli/livello5.png'
  ];

  return `
    <div class="realistic-scene">
      <img 
        src="${images[levelIndex]}" 
        alt="${level.title}" 
        class="level-real-image"
      >
      <div class="scene-overlay">
        <span class="scene-level-badge">Livello ${levelIndex + 1}</span>
        <h2>${level.title}</h2>
        <p>${level.description}</p>
      </div>
    </div>
  `;
};

// ------------------------------------------------------------
// UTILITÀ
// ------------------------------------------------------------
const shuffleArray = (array) => {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
};

const getRank = (score) => {
  if (score >= 1500) return '🥇 Esperta di Accessibilità';
  if (score >= 1200) return '🥈 Buona cittadina';
  if (score >= 900) return '🥉 In cammino';
  return '💪 Continua a imparare';
};

const animateElement = (element, animationClass) => {
  if (!element) return;

  element.classList.add(animationClass);

  const handleEnd = () => {
    element.classList.remove(animationClass);
    element.removeEventListener('animationend', handleEnd);
  };

  element.addEventListener('animationend', handleEnd);
};

// ------------------------------------------------------------
// SALVATAGGIO
// ------------------------------------------------------------
const STORAGE_KEY = 'accessibilita_impossible_save';

const saveGameState = () => {
  try {
    const saveData = {
      completedLevels: [...gameState.completedLevels],
      levelScores: gameState.levelScores,
      totalScore: gameState.totalScore
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
  } catch (e) {
    console.warn('Impossibile salvare lo stato del gioco:', e);
  }
};

const loadGameState = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const data = JSON.parse(saved);
      gameState.completedLevels = new Set(data.completedLevels || []);
      gameState.levelScores = data.levelScores || [0, 0, 0, 0, 0];
      gameState.totalScore = data.totalScore || 0;
    }
  } catch (e) {
    console.warn('Impossibile caricare lo stato del gioco:', e);
  }
};

const clearGameState = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.warn('Impossibile cancellare lo stato del gioco:', e);
  }
};

// ------------------------------------------------------------
// SCHERMATE
// ------------------------------------------------------------
const showScreen = (screenId) => {
  document.querySelectorAll('.screen').forEach((screen) => {
    screen.classList.remove('active');
  });

  const target = document.getElementById(screenId);

  if (target) {
    target.classList.add('active');
  }
};

const showSection = (sectionId) => {
  const sections = ['level-intro', 'level-game', 'step-feedback', 'level-complete'];

  sections.forEach((id) => {
    const element = document.getElementById(id);

    if (!element) return;

    if (id === sectionId) {
      element.classList.remove('hidden');
    } else {
      element.classList.add('hidden');
    }
  });
};

// ------------------------------------------------------------
// MENU
// ------------------------------------------------------------
const generateMenuCards = () => {
  const grid = document.getElementById('levels-grid');
  if (!grid) return;

  grid.innerHTML = '';

  levelsData.forEach((level, index) => {
    const isCompleted = gameState.completedLevels.has(index);
    const score = gameState.levelScores[index];

    const card = document.createElement('div');
    card.className = `level-card${isCompleted ? ' completed' : ''}`;
    card.dataset.level = index;
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute(
      'aria-label',
      `Livello ${index + 1}: ${level.title}${isCompleted ? ` - Completato, ${score} punti` : ' - Da completare'}`
    );

    card.innerHTML = `
      <span class="level-card-number">Livello ${index + 1}</span>
      <span class="level-card-icon">${level.icon}</span>
      <h3 class="level-card-title">${level.title}</h3>
      <p class="level-card-desc">${level.description}</p>
      <span class="level-card-status">
        ${isCompleted ? `✅ Completato — ${score}/300 punti` : '🔓 Da completare'}
      </span>
    `;

    grid.appendChild(card);
  });
};

// ------------------------------------------------------------
// PUNTEGGIO
// ------------------------------------------------------------
const updateScore = (points) => {
  gameState.levelScore += points;
  gameState.totalScore += points;
  gameState.levelScores[gameState.currentLevel] = gameState.levelScore;

  const scoreText = document.getElementById('score-text');

  if (scoreText) {
    scoreText.textContent = `${gameState.totalScore} punti`;
    animateElement(scoreText, 'animate-bounce');
  }
};

// ------------------------------------------------------------
// SCENA
// ------------------------------------------------------------
const renderScene = (levelIndex) => {
  const container = document.getElementById('scene-container');

  if (container) {
    container.innerHTML = getSceneSVG(levelIndex);
    animateElement(container, 'animate-fade-in');
  }
};

// ------------------------------------------------------------
// NASCONDI TIMER SE PRESENTE NELL'HTML
// ------------------------------------------------------------
const hideTimerIfPresent = () => {
  const timerDisplay = document.getElementById('timer-display');
  const timerText = document.getElementById('timer-text');

  if (timerDisplay) {
    timerDisplay.style.display = 'none';
  }

  if (timerText) {
    timerText.textContent = '';
  }
};

// ------------------------------------------------------------
// LOGICA DEL GIOCO
// ------------------------------------------------------------
const startLevel = (levelIndex) => {
  const level = levelsData[levelIndex];
  if (!level) return;

  if (gameState.levelScores[levelIndex] > 0) {
    gameState.totalScore -= gameState.levelScores[levelIndex];
    if (gameState.totalScore < 0) gameState.totalScore = 0;
  }

  gameState.currentLevel = levelIndex;
  gameState.currentStep = 0;
  gameState.levelScore = 0;
  gameState.levelScores[levelIndex] = 0;

  gameState.completedLevels.delete(levelIndex);

  saveGameState();

  showScreen('level-screen');

  const levelBadge = document.getElementById('level-badge');
  const levelTitleSmall = document.getElementById('level-title-small');
  const scoreText = document.getElementById('score-text');
  const introTitle = document.getElementById('intro-title');
  const introNarrative = document.getElementById('intro-narrative');

  if (levelBadge) levelBadge.textContent = `Livello ${levelIndex + 1}`;
  if (levelTitleSmall) levelTitleSmall.textContent = level.title;
  if (scoreText) scoreText.textContent = `${gameState.totalScore} punti`;
  if (introTitle) introTitle.textContent = `${level.icon} ${level.title}`;
  if (introNarrative) introNarrative.textContent = level.narrative;

  hideTimerIfPresent();
  showSection('level-intro');
};

const beginLevel = () => {
  renderScene(gameState.currentLevel);
  renderStep();
  showSection('level-game');
};

const renderStep = () => {
  const level = levelsData[gameState.currentLevel];
  const step = level.steps[gameState.currentStep];

  const stepCounter = document.getElementById('step-counter');
  const stepQuestion = document.getElementById('step-question');
  const optionsGrid = document.getElementById('options-grid');

  if (stepCounter) {
    stepCounter.textContent = `Domanda ${gameState.currentStep + 1} di ${level.steps.length}`;
  }

  if (stepQuestion) {
    stepQuestion.textContent = step.question;
    animateElement(stepQuestion, 'animate-fade-in');
  }

  if (!optionsGrid) return;

  const indexedOptions = step.options.map((option, index) => ({
    ...option,
    originalIndex: index
  }));

  const shuffledOptions = shuffleArray(indexedOptions);

  optionsGrid.innerHTML = '';

  shuffledOptions.forEach((option, displayIndex) => {
    const card = document.createElement('div');

    card.className = 'option-card';
    card.dataset.index = option.originalIndex;
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Opzione ${displayIndex + 1}: ${option.text}`);

    card.innerHTML = `
      <span class="option-letter">${String.fromCharCode(65 + displayIndex)}</span>
      <span class="option-text">${option.text}</span>
    `;

    optionsGrid.appendChild(card);
  });

  animateElement(optionsGrid, 'animate-fade-in');
};

const selectOption = (optionIndex) => {
  const level = levelsData[gameState.currentLevel];
  const step = level.steps[gameState.currentStep];
  const option = step.options[optionIndex];

  if (!option) return;

  const isCorrect = option.correct;

  if (isCorrect) {
    updateScore(100);
  }

  document.querySelectorAll('.option-card').forEach((card) => {
    card.classList.add('disabled');
    card.setAttribute('aria-disabled', 'true');

    const cardIndex = parseInt(card.dataset.index, 10);
    const cardOption = step.options[cardIndex];

    if (cardOption && cardOption.correct) {
      card.classList.add('correct');
    }

    if (cardIndex === optionIndex && !isCorrect) {
      card.classList.add('wrong');
    }
  });

  showFeedback(isCorrect, option.feedback);
};

const showFeedback = (isCorrect, feedbackText) => {
  const feedbackIcon = document.getElementById('feedback-icon');
  const feedbackTitle = document.getElementById('feedback-title');
  const feedbackTextElement = document.getElementById('feedback-text');
  const nextStepBtn = document.getElementById('next-step-btn');

  if (feedbackIcon) {
    feedbackIcon.textContent = isCorrect ? '✅' : '❌';
  }

  if (feedbackTitle) {
    feedbackTitle.textContent = isCorrect ? 'Risposta corretta!' : 'Risposta non corretta';
  }

  if (feedbackTextElement) {
    feedbackTextElement.textContent = feedbackText;
  }

  if (nextStepBtn) {
    const level = levelsData[gameState.currentLevel];
    const isLastStep = gameState.currentStep >= level.steps.length - 1;

    nextStepBtn.textContent = isLastStep ? 'Vedi risultato' : 'Prossima domanda →';
  }

  showSection('step-feedback');
};

const nextStep = () => {
  const level = levelsData[gameState.currentLevel];

  if (gameState.currentStep >= level.steps.length - 1) {
    completeLevel();
    return;
  }

  gameState.currentStep += 1;
  renderScene(gameState.currentLevel);
  renderStep();
  showSection('level-game');
};

const completeLevel = () => {
  const levelIndex = gameState.currentLevel;
  const level = levelsData[levelIndex];

  const maxLevelScore = level.steps.length * 100;
  const isPerfect = gameState.levelScore === maxLevelScore;

  gameState.levelScores[levelIndex] = gameState.levelScore;

  if (isPerfect) {
    gameState.completedLevels.add(levelIndex);
  } else {
    gameState.completedLevels.delete(levelIndex);
  }

  saveGameState();

  const completeTitle = document.getElementById('complete-title');
  const levelScoreEl = document.getElementById('level-score');
  const educationalText = document.getElementById('educational-text');
  const nextLevelBtn = document.getElementById('next-level-btn');

  if (completeTitle) {
    completeTitle.textContent = isPerfect
      ? '🎉 Livello completato!'
      : '🔁 Livello non completato';
  }

  if (levelScoreEl) {
    levelScoreEl.textContent = `${gameState.levelScore} / ${maxLevelScore} punti`;
    animateElement(levelScoreEl, 'animate-bounce');
  }

  if (educationalText) {
    educationalText.textContent = isPerfect
      ? level.educationalMessage
      : 'Per completare questo livello devi rispondere correttamente a tutte le domande. Riprova con calma: l’obiettivo non è fare punti, ma capire bene il problema e scegliere la soluzione più accessibile.';
  }

  if (nextLevelBtn) {
    if (isPerfect) {
      if (levelIndex >= levelsData.length - 1) {
        nextLevelBtn.textContent = '🏆 Vedi risultato finale';
      } else {
        nextLevelBtn.textContent = `Livello ${levelIndex + 2} →`;
      }
    } else {
      nextLevelBtn.textContent = '🔁 Riprova livello';
    }
  }

  showSection('level-complete');
};

// ------------------------------------------------------------
// SCHERMATA FINALE
// ------------------------------------------------------------
const showGameComplete = () => {
  const totalScoreEl = document.getElementById('total-score');
  const finalRankEl = document.getElementById('final-rank');

  if (totalScoreEl) {
    totalScoreEl.textContent = `${gameState.totalScore} / 1500 punti`;
    animateElement(totalScoreEl, 'animate-bounce');
  }

  if (finalRankEl) {
    finalRankEl.textContent = getRank(gameState.totalScore);
  }

  showScreen('complete-screen');
};

// ------------------------------------------------------------
// RESET E NAVIGAZIONE
// ------------------------------------------------------------
const restartGame = () => {
  gameState.currentLevel = 0;
  gameState.currentStep = 0;
  gameState.totalScore = 0;
  gameState.levelScore = 0;
  gameState.levelScores = [0, 0, 0, 0, 0];
  gameState.completedLevels = new Set();

  clearGameState();

  generateMenuCards();
  showScreen('menu-screen');
};

const goToMenu = () => {
  generateMenuCards();
  showScreen('menu-screen');
};

const goToNextLevel = () => {
  const currentIndex = gameState.currentLevel;
  const levelCompleted = gameState.completedLevels.has(currentIndex);

  if (!levelCompleted) {
    startLevel(currentIndex);
    return;
  }

  const nextIndex = currentIndex + 1;

  if (nextIndex >= levelsData.length) {
    showGameComplete();
  } else {
    startLevel(nextIndex);
  }
};

// ------------------------------------------------------------
// INIZIALIZZAZIONE
// ------------------------------------------------------------
const initGame = () => {
  loadGameState();
  generateMenuCards();
  hideTimerIfPresent();
  showScreen('menu-screen');

  const levelsGrid = document.getElementById('levels-grid');

  if (levelsGrid) {
    levelsGrid.addEventListener('click', (event) => {
      const card = event.target.closest('.level-card');

      if (!card) return;

      const levelIndex = parseInt(card.dataset.level, 10);

      if (!Number.isNaN(levelIndex)) {
        startLevel(levelIndex);
      }
    });

    levelsGrid.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;

      const card = event.target.closest('.level-card');

      if (!card) return;

      event.preventDefault();

      const levelIndex = parseInt(card.dataset.level, 10);

      if (!Number.isNaN(levelIndex)) {
        startLevel(levelIndex);
      }
    });
  }

  const backBtn = document.getElementById('back-to-menu-btn');
  if (backBtn) backBtn.addEventListener('click', goToMenu);

  const startBtn = document.getElementById('start-level-btn');
  if (startBtn) startBtn.addEventListener('click', beginLevel);

  const optionsGrid = document.getElementById('options-grid');

  if (optionsGrid) {
    optionsGrid.addEventListener('click', (event) => {
      const card = event.target.closest('.option-card');

      if (!card || card.classList.contains('disabled')) return;

      const optionIndex = parseInt(card.dataset.index, 10);

      if (!Number.isNaN(optionIndex)) {
        selectOption(optionIndex);
      }
    });

    optionsGrid.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;

      const card = event.target.closest('.option-card');

      if (!card || card.classList.contains('disabled')) return;

      event.preventDefault();

      const optionIndex = parseInt(card.dataset.index, 10);

      if (!Number.isNaN(optionIndex)) {
        selectOption(optionIndex);
      }
    });
  }

  const nextStepBtn = document.getElementById('next-step-btn');
  if (nextStepBtn) nextStepBtn.addEventListener('click', nextStep);

  const menuBtn = document.getElementById('menu-btn');
  if (menuBtn) menuBtn.addEventListener('click', goToMenu);

  const nextLevelBtn = document.getElementById('next-level-btn');
  if (nextLevelBtn) nextLevelBtn.addEventListener('click', goToNextLevel);

  const restartBtn = document.getElementById('restart-btn');
  if (restartBtn) restartBtn.addEventListener('click', restartGame);

  const finalMenuBtn = document.getElementById('final-menu-btn');
  if (finalMenuBtn) finalMenuBtn.addEventListener('click', goToMenu);
};

document.addEventListener('DOMContentLoaded', initGame);