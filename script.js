/* ============================================================
   TICKET COUNTER – ANSWER TO SELL
   Vanilla JS Game Engine, FIFO Queue & DSA Question Bank
   ============================================================ */

"use strict";

/* ==================== 1. FIFO QUEUE DATA STRUCTURE ==================== */
/**
 * Real First-In, First-Out (FIFO) Queue implementation.
 * Customers enter at the REAR via enqueue() and leave from the FRONT via dequeue().
 */
class Queue {
  constructor() {
    this._items = [];
  }

  /** Add an element to the rear of the queue. */
  enqueue(item) {
    this._items.push(item);
  }

  /** Remove and return the front element, or null if empty. */
  dequeue() {
    if (this.isEmpty()) return null;
    return this._items.shift();
  }

  /** Inspect the front element without removing it. */
  front() {
    return this.isEmpty() ? null : this._items[0];
  }

  /** Inspect the rear element without removing it. */
  rear() {
    return this.isEmpty() ? null : this._items[this._items.length - 1];
  }

  /** Number of elements currently in the queue. */
  size() {
    return this._items.length;
  }

  /** Whether the queue has no elements. */
  isEmpty() {
    return this._items.length === 0;
  }

  /** Shallow copy for rendering the visual line. */
  toArray() {
    return [...this._items];
  }

  /** Empty the queue. */
  clear() {
    this._items = [];
  }
}

/* ==================== 2. DSA QUESTION BANK (36 QUESTIONS) ==================== */
/**
 * Stored in a JavaScript array covering 12 core DSA topics:
 * Stack, Queue, Array, Linked List, Tree, Graph, Sorting,
 * Searching, Binary Search, Recursion, Time Complexity, Data Structures.
 */
const QUESTION_BANK = [
  // --- Queue ---
  {
    topic: "Queue",
    question: "Which data structure follows the FIFO (First-In, First-Out) principle?",
    options: ["Queue", "Stack", "Binary Tree", "Hash Table"],
    answer: "Queue"
  },
  {
    topic: "Queue",
    question: "Which operation inserts a new element at the rear of a queue?",
    options: ["Enqueue", "Dequeue", "Pop", "Peek"],
    answer: "Enqueue"
  },
  {
    topic: "Queue",
    question: "Which operation removes the front element from a queue?",
    options: ["Dequeue", "Enqueue", "Push", "Append"],
    answer: "Dequeue"
  },

  // --- Stack ---
  {
    topic: "Stack",
    question: "Which principle does a Stack data structure follow?",
    options: ["LIFO (Last-In, First-Out)", "FIFO (First-In, First-Out)", "Random Access", "Priority Order"],
    answer: "LIFO (Last-In, First-Out)"
  },
  {
    topic: "Stack",
    question: "Which data structure is primarily used to manage function calls and recursion?",
    options: ["Call Stack", "Queue", "Linked List", "Min-Heap"],
    answer: "Call Stack"
  },
  {
    topic: "Stack",
    question: "What happens when you try to POP from an empty stack?",
    options: ["Stack Underflow", "Stack Overflow", "Null Pointer Sort", "Queue Rotation"],
    answer: "Stack Underflow"
  },

  // --- Array ---
  {
    topic: "Array",
    question: "What is the time complexity of accessing an element in an array by its index?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
    answer: "O(1)"
  },
  {
    topic: "Array",
    question: "How are elements of a standard array stored in computer memory?",
    options: ["Contiguous memory locations", "Random scattered blocks", "Circular pointers only", "Tree branches"],
    answer: "Contiguous memory locations"
  },
  {
    topic: "Array",
    question: "What is the worst-case time complexity to insert at the beginning of a static array of size n?",
    options: ["O(n)", "O(1)", "O(log n)", "O(n log n)"],
    answer: "O(n)"
  },

  // --- Linked List ---
  {
    topic: "Linked List",
    question: "Each node in a singly linked list contains data and what else?",
    options: ["Pointer to the next node", "Index of the array", "Parent key", "Two child arrays"],
    answer: "Pointer to the next node"
  },
  {
    topic: "Linked List",
    question: "What is the time complexity to insert a node at the head of a singly linked list?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
    answer: "O(1)"
  },
  {
    topic: "Linked List",
    question: "What does the last node's next pointer point to in a standard singly linked list?",
    options: ["NULL / None", "The middle node", "The second node", "Itself"],
    answer: "NULL / None"
  },

  // --- Tree ---
  {
    topic: "Tree",
    question: "In a Binary Search Tree (BST), which traversal outputs node values in sorted ascending order?",
    options: ["Inorder traversal", "Preorder traversal", "Postorder traversal", "Level-order traversal"],
    answer: "Inorder traversal"
  },
  {
    topic: "Tree",
    question: "What is the maximum number of children any node can have in a Binary Tree?",
    options: ["2", "1", "3", "Unlimited"],
    answer: "2"
  },
  {
    topic: "Tree",
    question: "What do we call a node in a tree that has no children?",
    options: ["Leaf node", "Root node", "Internal edge", "Bridge node"],
    answer: "Leaf node"
  },

  // --- Graph ---
  {
    topic: "Graph",
    question: "Which traversal algorithm uses a Queue to explore a graph level by level?",
    options: ["Breadth-First Search (BFS)", "Depth-First Search (DFS)", "Quick Sort", "Binary Search"],
    answer: "Breadth-First Search (BFS)"
  },
  {
    topic: "Graph",
    question: "Which algorithm finds the shortest path in an unweighted graph?",
    options: ["Breadth-First Search (BFS)", "Selection Sort", "Bubble Sort", "Inorder Traversal"],
    answer: "Breadth-First Search (BFS)"
  },
  {
    topic: "Graph",
    question: "A connected graph with V vertices and no cycles always has how many edges?",
    options: ["V - 1", "V", "V + 1", "2V"],
    answer: "V - 1"
  },

  // --- Sorting ---
  {
    topic: "Sorting",
    question: "What is the worst-case time complexity of Merge Sort?",
    options: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"],
    answer: "O(n log n)"
  },
  {
    topic: "Sorting",
    question: "Which sorting algorithm repeatedly swaps adjacent elements if they are in the wrong order?",
    options: ["Bubble Sort", "Merge Sort", "Heap Sort", "Counting Sort"],
    answer: "Bubble Sort"
  },
  {
    topic: "Sorting",
    question: "Which sorting algorithm uses a 'pivot' element to partition the array?",
    options: ["Quick Sort", "Insertion Sort", "Selection Sort", "Radix Sort"],
    answer: "Quick Sort"
  },

  // --- Searching ---
  {
    topic: "Searching",
    question: "What is the worst-case time complexity of Linear Search on n elements?",
    options: ["O(n)", "O(1)", "O(log n)", "O(n log n)"],
    answer: "O(n)"
  },
  {
    topic: "Searching",
    question: "Which searching technique works even when the array is completely unsorted?",
    options: ["Linear Search", "Binary Search", "Interpolation Search", "Ternary Search"],
    answer: "Linear Search"
  },
  {
    topic: "Searching",
    question: "What is the average-case lookup time complexity of a well-sized Hash Table?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
    answer: "O(1)"
  },

  // --- Binary Search ---
  {
    topic: "Binary Search",
    question: "What precondition is required before running Binary Search on an array?",
    options: ["The array must be sorted", "The array size must be prime", "All values must be unique", "It must be a linked list"],
    answer: "The array must be sorted"
  },
  {
    topic: "Binary Search",
    question: "What is the time complexity of Binary Search on n sorted elements?",
    options: ["O(log n)", "O(n)", "O(1)", "O(n log n)"],
    answer: "O(log n)"
  },
  {
    topic: "Binary Search",
    question: "In Binary Search, if target < arr[mid], which half do we search next?",
    options: ["Left half", "Right half", "Both halves", "Only index 0"],
    answer: "Left half"
  },

  // --- Recursion ---
  {
    topic: "Recursion",
    question: "What condition is essential in every recursive function to prevent infinite recursion?",
    options: ["Base case", "Global variable", "Switch statement", "While-true loop"],
    answer: "Base case"
  },
  {
    topic: "Recursion",
    question: "What error occurs if a recursive function never reaches its base case?",
    options: ["Stack Overflow", "Deadlock", "Syntax Error", "Heap Fragmentation"],
    answer: "Stack Overflow"
  },
  {
    topic: "Recursion",
    question: "Which problem-solving strategy breaks a problem into smaller subproblems, solves them, and combines results?",
    options: ["Divide and Conquer", "Greedy Hashing", "Linear Scanning", "FIFO Buffering"],
    answer: "Divide and Conquer"
  },

  // --- Time Complexity ---
  {
    topic: "Time Complexity",
    question: "Which Big-O notation represents constant time complexity?",
    options: ["O(1)", "O(n)", "O(log n)", "O(2ⁿ)"],
    answer: "O(1)"
  },
  {
    topic: "Time Complexity",
    question: "Which time complexity grows the fastest as input size n becomes very large?",
    options: ["O(2ⁿ)", "O(n²)", "O(n log n)", "O(n)"],
    answer: "O(2ⁿ)"
  },
  {
    topic: "Time Complexity",
    question: "What is the time complexity of two nested loops each running n times?",
    options: ["O(n²)", "O(2n)", "O(n log n)", "O(log n)"],
    answer: "O(n²)"
  },

  // --- Data Structures ---
  {
    topic: "Data Structures",
    question: "Which data structure always keeps the smallest or largest element at its root for quick retrieval?",
    options: ["Heap (Priority Queue)", "Queue", "Stack", "Singly Linked List"],
    answer: "Heap (Priority Queue)"
  },
  {
    topic: "Data Structures",
    question: "Which data structure is best suited for checking balanced parentheses like ({[]})?",
    options: ["Stack", "Queue", "Graph", "Binary Search Tree"],
    answer: "Stack"
  },
  {
    topic: "Data Structures",
    question: "Which data structure maps keys to values using a hash function?",
    options: ["Hash Map / Hash Table", "Circular Queue", "Deque", "Trie"],
    answer: "Hash Map / Hash Table"
  }
];

/* ==================== 3. GAME CONFIGURATION & VISUAL PALETTES ==================== */
const CONFIG = {
  TOTAL_CUSTOMERS: 12,
  MAX_QUEUE_VISIBLE: 5,
  INITIAL_LIVES: 3,
  POINTS_PER_TICKET: 10,
  FRONT_ANGER_PER_SEC: 5.5,       // ~18s per front customer if unanswered
  WAITING_ANGER_PER_SEC: 0.75,    // Gentle waiting impatience behind front
  WAITING_ANGER_CAP: 28,          // Waiting customers never hit 100% until reaching FRONT
  WRONG_ANSWER_ANGER_BOOST: 25,   // Wrong answer boosts anger significantly
  TICK_MS: 100,                   // 10 ticks/sec for smooth anger bar updates
  TRANSITION_DELAY_MS: 620
};

const CUSTOMER_STYLES = [
  { shirt: "#39a7ff", skin: "#ffd3b6", hair: "#4a2c1d", hairStyle: "normal" },
  { shirt: "#2cc762", skin: "#f1c27d", hair: "#1f1d24", hairStyle: "puffs" },
  { shirt: "#b185ff", skin: "#ffd3b6", hair: "#6b3e26", hairStyle: "normal" },
  { shirt: "#ff9a2e", skin: "#e0ac69", hair: "#2b1d14", hairStyle: "cap" },
  { shirt: "#ff5ea8", skin: "#ffdbac", hair: "#1b1b22", hairStyle: "puffs" },
  { shirt: "#2ec4b6", skin: "#c68642", hair: "#1f1d24", hairStyle: "normal" }
];

/* ==================== 4. LIGHTWEIGHT SOUND SYNTHESIZER ==================== */
class SoundFX {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  _getCtx() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _tone(freq, duration, type = "sine", gainVal = 0.12, delay = 0) {
    try {
      const ctx = this._getCtx();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch {
      // Ignore audio errors if blocked by browser autoplay policy
    }
  }

  playCorrect() {
    this._tone(523.25, 0.12, "triangle", 0.14, 0);
    this._tone(659.25, 0.16, "triangle", 0.14, 0.08);
    this._tone(783.99, 0.22, "triangle", 0.14, 0.16);
  }

  playWrong() {
    this._tone(210, 0.16, "sawtooth", 0.09, 0);
    this._tone(165, 0.22, "sawtooth", 0.09, 0.12);
  }

  playAngryLeave() {
    this._tone(280, 0.14, "square", 0.08, 0);
    this._tone(200, 0.18, "square", 0.08, 0.1);
    this._tone(130, 0.28, "square", 0.09, 0.22);
  }

  playVictory() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      this._tone(f, 0.24, "triangle", 0.14, idx * 0.1);
    });
  }

  playGameOver() {
    [330, 293.66, 261.63, 196].forEach((f, idx) => {
      this._tone(f, 0.26, "sawtooth", 0.08, idx * 0.14);
    });
  }
}

/* ==================== 5. MAIN GAME CONTROLLER ==================== */
class TicketCounterGame {
  constructor() {
    this.queue = new Queue();
    this.sound = new SoundFX();

    // Game state
    this.status = "home"; // 'home' | 'playing' | 'paused' | 'gameover' | 'victory'
    this.score = 0;
    this.ticketsSold = 0;
    this.lives = CONFIG.INITIAL_LIVES;
    this.elapsedSeconds = 0;
    this.spawnedCount = 0;
    this.processedCount = 0;
    this.nextCustomerId = 1;
    this.isTransitioning = false;

    // Non-repeating shuffled question deck
    this.questionDeck = [];
    this.currentQuestion = null;
    this.currentOptions = [];

    // DOM tracking for smooth customer movement across queue slots
    this.customerNodes = new Map();

    // Intervals
    this.angerIntervalId = null;
    this.timerIntervalId = null;

    this._cacheDOM();
    this._buildMarqueeBulbs();
    this._bindEvents();
  }

  _cacheDOM() {
    this.dom = {
      homeScreen: document.getElementById("home-screen"),
      gameScreen: document.getElementById("game-screen"),
      playBtn: document.getElementById("play-btn"),
      howToBtn: document.getElementById("how-to-play-btn"),
      howToModal: document.getElementById("how-to-play-modal"),
      closeHowToBtn: document.getElementById("close-how-to-btn"),
      homeBtn: document.getElementById("home-btn"),
      restartBtn: document.getElementById("restart-btn"),
      soundToggleBtn: document.getElementById("sound-toggle-btn"),

      queueCountLabel: document.getElementById("queue-count-label"),
      waveProgressLabel: document.getElementById("wave-progress-label"),

      sellerAvatar: document.getElementById("seller-avatar"),
      speechBubbleWrap: document.getElementById("speech-bubble-wrap"),
      questionTopic: document.getElementById("question-topic"),
      questionText: document.getElementById("question-text"),
      questionSubtext: document.getElementById("question-subtext"),

      queueStage: document.getElementById("queue-stage"),
      frontIndicator: document.getElementById("front-indicator"),
      rearIndicator: document.getElementById("rear-indicator"),
      fxLayer: document.getElementById("fx-layer"),

      answerGrid: document.getElementById("answer-grid"),
      answerButtons: Array.from(document.querySelectorAll(".answer-btn")),
      feedbackBanner: document.getElementById("feedback-banner"),

      heartsRow: document.getElementById("hearts-row"),
      heartIcons: Array.from(document.querySelectorAll(".heart-icon")),
      scoreValue: document.getElementById("score-value"),
      soldValue: document.getElementById("sold-value"),
      timerValue: document.getElementById("timer-value"),

      gameOverScreen: document.getElementById("gameover-screen"),
      goScore: document.getElementById("go-score"),
      goSold: document.getElementById("go-sold"),
      goLivesLost: document.getElementById("go-lives-lost"),
      goTime: document.getElementById("go-time"),
      goRestartBtn: document.getElementById("go-restart-btn"),
      goHomeBtn: document.getElementById("go-home-btn"),

      victoryScreen: document.getElementById("victory-screen"),
      confettiContainer: document.getElementById("confetti-container"),
      vicScore: document.getElementById("vic-score"),
      vicSold: document.getElementById("vic-sold"),
      vicLives: document.getElementById("vic-lives"),
      vicTime: document.getElementById("vic-time"),
      vicPlayAgainBtn: document.getElementById("vic-play-again-btn"),
      vicHomeBtn: document.getElementById("vic-home-btn")
    };
  }

  _buildMarqueeBulbs() {
    ["home-scallops", "game-scallops"].forEach((id) => {
      const container = document.getElementById(id);
      if (!container) return;
      container.innerHTML = "";
      for (let i = 0; i < 18; i++) {
        const bulb = document.createElement("span");
        bulb.className = "scallop-bulb";
        container.appendChild(bulb);
      }
    });
  }

  _bindEvents() {
    this.dom.playBtn.addEventListener("click", () => this.startNewGame());
    this.dom.howToBtn.addEventListener("click", () => {
      this.dom.howToModal.hidden = false;
    });
    this.dom.closeHowToBtn.addEventListener("click", () => {
      this.dom.howToModal.hidden = true;
    });
    this.dom.howToModal.addEventListener("click", (e) => {
      if (e.target === this.dom.howToModal) {
        this.dom.howToModal.hidden = true;
      }
    });

    this.dom.homeBtn.addEventListener("click", () => this.goHome());
    this.dom.restartBtn.addEventListener("click", () => this.startNewGame());
    this.dom.goRestartBtn.addEventListener("click", () => this.startNewGame());
    this.dom.goHomeBtn.addEventListener("click", () => this.goHome());
    this.dom.vicPlayAgainBtn.addEventListener("click", () => this.startNewGame());
    this.dom.vicHomeBtn.addEventListener("click", () => this.goHome());

    this.dom.soundToggleBtn.addEventListener("click", () => {
      this.sound.enabled = !this.sound.enabled;
      this.dom.soundToggleBtn.textContent = this.sound.enabled ? "🔊" : "🔇";
    });

    this.dom.answerButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.index);
        this.handleAnswerSelection(idx);
      });
    });

    // Keyboard shortcuts: 1-4 to pick answers, Escape to close modal
    window.addEventListener("keydown", (e) => {
      if (!this.dom.howToModal.hidden && e.key === "Escape") {
        this.dom.howToModal.hidden = true;
        return;
      }
      if (this.status !== "playing" || this.isTransitioning) return;
      if (["1", "2", "3", "4"].includes(e.key)) {
        this.handleAnswerSelection(Number(e.key) - 1);
      }
    });
  }

  /* ==================== SCREEN NAVIGATION ==================== */
  goHome() {
    this._stopLoops();
    this.status = "home";
    this.dom.gameOverScreen.hidden = true;
    this.dom.victoryScreen.hidden = true;
    this.dom.confettiContainer.innerHTML = "";
    this.dom.gameScreen.classList.remove("active");
    this.dom.homeScreen.classList.add("active");
  }

  startNewGame() {
    this._stopLoops();
    this.dom.howToModal.hidden = true;
    this.dom.gameOverScreen.hidden = true;
    this.dom.victoryScreen.hidden = true;
    this.dom.confettiContainer.innerHTML = "";

    this.dom.homeScreen.classList.remove("active");
    this.dom.gameScreen.classList.add("active");

    // Reset state
    this.queue.clear();
    this.customerNodes.clear();
    this.dom.queueStage.innerHTML = "";
    this.dom.fxLayer.innerHTML = "";

    this.status = "playing";
    this.score = 0;
    this.ticketsSold = 0;
    this.lives = CONFIG.INITIAL_LIVES;
    this.elapsedSeconds = 0;
    this.spawnedCount = 0;
    this.processedCount = 0;
    this.nextCustomerId = 1;
    this.isTransitioning = false;
    this.questionDeck = [];

    this._resetHeartsUI();
    this._updateHUD();
    this._setFeedback("", "");

    // Enqueue initial wave of customers into the FIFO Queue
    for (let i = 0; i < CONFIG.MAX_QUEUE_VISIBLE && this.spawnedCount < CONFIG.TOTAL_CUSTOMERS; i++) {
      this._enqueueNewCustomer(false);
    }

    this._renderQueue();
    this._loadFrontCustomerQuestion();
    this._startLoops();
  }

  /* ==================== QUESTION DECK (NON-REPEATING SHUFFLE) ==================== */
  _refillQuestionDeck() {
    const indices = QUESTION_BANK.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    this.questionDeck = indices;
  }

  _drawNextQuestion() {
    if (this.questionDeck.length === 0) {
      this._refillQuestionDeck();
    }
    const idx = this.questionDeck.pop();
    return QUESTION_BANK[idx];
  }

  _shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /* ==================== QUEUE OPERATIONS (ENQUEUE / DEQUEUE) ==================== */
  _enqueueNewCustomer(animateEnter = true) {
    if (this.spawnedCount >= CONFIG.TOTAL_CUSTOMERS) return null;

    const id = this.nextCustomerId++;
    const style = CUSTOMER_STYLES[(id - 1) % CUSTOMER_STYLES.length];
    const question = this._drawNextQuestion();

    const customer = {
      id,
      style,
      anger: 0,
      question,
      justEntered: animateEnter
    };

    this.queue.enqueue(customer);
    this.spawnedCount++;
    return customer;
  }

  _loadFrontCustomerQuestion() {
    const frontCustomer = this.queue.front();
    if (!frontCustomer) return;

    this.currentQuestion = frontCustomer.question;
    this.currentOptions = this._shuffleArray(this.currentQuestion.options);

    this.dom.questionTopic.textContent = this.currentQuestion.topic;
    this.dom.questionText.textContent = this.currentQuestion.question;
    this.dom.questionSubtext.textContent = "I will buy a ticket if you are right!";
    this.dom.questionSubtext.className = "question-subtext";

    // Animate bubble pop
    this.dom.speechBubbleWrap.classList.remove("pop-in", "shake");
    void this.dom.speechBubbleWrap.offsetWidth;
    this.dom.speechBubbleWrap.classList.add("pop-in");

    // Populate answer buttons
    this.dom.answerButtons.forEach((btn, idx) => {
      btn.textContent = this.currentOptions[idx] || "";
      btn.disabled = false;
      btn.classList.remove("is-correct", "is-wrong");
    });
  }

  /* ==================== PLAYER ANSWER HANDLING ==================== */
  handleAnswerSelection(optionIndex) {
    if (this.status !== "playing" || this.isTransitioning) return;

    const frontCustomer = this.queue.front();
    if (!frontCustomer || !this.currentQuestion) return;

    const chosenOption = this.currentOptions[optionIndex];
    const clickedBtn = this.dom.answerButtons[optionIndex];
    if (!chosenOption || !clickedBtn) return;

    if (chosenOption === this.currentQuestion.answer) {
      this._onCorrectAnswer(frontCustomer, clickedBtn);
    } else {
      this._onWrongAnswer(frontCustomer, clickedBtn);
    }
  }

  _onCorrectAnswer(frontCustomer, clickedBtn) {
    this.isTransitioning = true;
    this._setAnswerButtonsDisabled(true);
    clickedBtn.classList.add("is-correct");

    this.score += CONFIG.POINTS_PER_TICKET;
    this.ticketsSold += 1;
    this.processedCount += 1;

    this.sound.playCorrect();
    this._updateHUD(true);

    // Visual feedback
    this.dom.questionSubtext.textContent = "Yay! Thank you for the ticket!";
    this.dom.questionSubtext.className = "question-subtext success";
    this._setFeedback("✓ Correct! Ticket sold (+10 pts)", "#b9fbc0");

    // Seller celebration + flying ticket + floating +10
    this.dom.sellerAvatar.classList.remove("celebrate");
    void this.dom.sellerAvatar.offsetWidth;
    this.dom.sellerAvatar.classList.add("celebrate");
    this._spawnFlyingTicket();
    this._spawnFloatingText("+10 🎟️", "good", "10%");

    // Dequeue front customer (strict FIFO)
    const dequeued = this.queue.dequeue();
    this._animateCustomerExit(dequeued.id, "leaving-happy");

    setTimeout(() => {
      if (this.status !== "playing") return;
      this._advanceQueueAfterDequeue();
    }, CONFIG.TRANSITION_DELAY_MS);
  }

  _onWrongAnswer(frontCustomer, clickedBtn) {
    clickedBtn.classList.add("is-wrong");
    setTimeout(() => clickedBtn.classList.remove("is-wrong"), 400);

    this.sound.playWrong();

    frontCustomer.anger = Math.min(100, frontCustomer.anger + CONFIG.WRONG_ANSWER_ANGER_BOOST);

    this.dom.speechBubbleWrap.classList.remove("shake");
    void this.dom.speechBubbleWrap.offsetWidth;
    this.dom.speechBubbleWrap.classList.add("shake");

    this.dom.questionSubtext.textContent = "Wrong answer! Hurry before I leave!";
    this.dom.questionSubtext.className = "question-subtext danger";
    this._setFeedback(`✗ Incorrect! Customer anger jumped +${CONFIG.WRONG_ANSWER_ANGER_BOOST}%`, "#ffd6d6");
    this._spawnFloatingText("Wrong! 😠", "bad", "10%");

    this._updateAngerBarsDOM();

    if (frontCustomer.anger >= 100) {
      this._handleCustomerAngryLeave();
    }
  }

  _handleCustomerAngryLeave() {
    if (this.isTransitioning || this.status !== "playing") return;
    const frontCustomer = this.queue.front();
    if (!frontCustomer) return;

    this.isTransitioning = true;
    this._setAnswerButtonsDisabled(true);

    this.sound.playAngryLeave();
    this.lives = Math.max(0, this.lives - 1);
    this.processedCount += 1;

    this.dom.questionSubtext.textContent = "Too slow! I'm leaving!";
    this.dom.questionSubtext.className = "question-subtext danger";
    this._setFeedback("💔 Customer left angrily! You lost 1 life.", "#ffb3b3");
    this._spawnFloatingText("-1 ❤️", "bad", "10%");

    this._animateHeartLost(this.lives);
    this._updateHUD(false);

    // Dequeue front customer (every customer is dequeued exactly once)
    const dequeued = this.queue.dequeue();
    this._animateCustomerExit(dequeued.id, "leaving-angry");

    setTimeout(() => {
      if (this.status !== "playing") return;

      // Check Game Over first (lives reached 0)
      if (this.lives <= 0) {
        this._triggerGameOver();
        return;
      }

      this._advanceQueueAfterDequeue();
    }, CONFIG.TRANSITION_DELAY_MS);
  }

  _advanceQueueAfterDequeue() {
    // Enqueue next arriving customer at REAR if wave still has customers
    if (this.spawnedCount < CONFIG.TOTAL_CUSTOMERS && this.queue.size() < CONFIG.MAX_QUEUE_VISIBLE) {
      this._enqueueNewCustomer(true);
    }

    // Check Victory (queue empty and all wave customers processed with lives > 0)
    if (this.queue.isEmpty() && this.spawnedCount >= CONFIG.TOTAL_CUSTOMERS) {
      this._triggerVictory();
      return;
    }

    this._renderQueue();
    this._loadFrontCustomerQuestion();
    this._updateHUD(false);
    this.isTransitioning = false;
  }

  /* ==================== GAME LOOPS (ANGER & TIMER) ==================== */
  _startLoops() {
    this._stopLoops();

    const angerStepFront = (CONFIG.FRONT_ANGER_PER_SEC * CONFIG.TICK_MS) / 1000;
    const angerStepWait = (CONFIG.WAITING_ANGER_PER_SEC * CONFIG.TICK_MS) / 1000;

    this.angerIntervalId = setInterval(() => {
      if (this.status !== "playing" || this.isTransitioning) return;

      const list = this.queue.toArray();
      if (list.length === 0) return;

      // Front customer's anger rises continuously towards 100%
      const front = list[0];
      front.anger = Math.min(100, front.anger + angerStepFront);

      // Waiting customers behind front build mild patience pressure (capped so FIFO stays strict)
      for (let i = 1; i < list.length; i++) {
        if (list[i].anger < CONFIG.WAITING_ANGER_CAP) {
          list[i].anger = Math.min(CONFIG.WAITING_ANGER_CAP, list[i].anger + angerStepWait);
        }
      }

      this._updateAngerBarsDOM();

      if (front.anger >= 100) {
        this._handleCustomerAngryLeave();
      }
    }, CONFIG.TICK_MS);

    this.timerIntervalId = setInterval(() => {
      if (this.status !== "playing") return;
      this.elapsedSeconds += 1;
      this.dom.timerValue.textContent = this._formatTime(this.elapsedSeconds);
    }, 1000);
  }

  _stopLoops() {
    if (this.angerIntervalId) {
      clearInterval(this.angerIntervalId);
      this.angerIntervalId = null;
    }
    if (this.timerIntervalId) {
      clearInterval(this.timerIntervalId);
      this.timerIntervalId = null;
    }
  }

  /* ==================== END STATES (GAME OVER & VICTORY) ==================== */
  _triggerGameOver() {
    this._stopLoops();
    this.status = "gameover";
    this.sound.playGameOver();

    this.dom.goScore.textContent = String(this.score);
    this.dom.goSold.textContent = String(this.ticketsSold);
    this.dom.goLivesLost.textContent = String(CONFIG.INITIAL_LIVES - this.lives);
    this.dom.goTime.textContent = this._formatTime(this.elapsedSeconds);

    this.dom.gameOverScreen.hidden = false;
  }

  _triggerVictory() {
    this._stopLoops();
    this.status = "victory";
    this.sound.playVictory();

    this.dom.vicScore.textContent = String(this.score);
    this.dom.vicSold.textContent = String(this.ticketsSold);
    this.dom.vicLives.textContent = `${this.lives} / ${CONFIG.INITIAL_LIVES}`;
    this.dom.vicTime.textContent = this._formatTime(this.elapsedSeconds);

    this.dom.victoryScreen.hidden = false;
    this._launchConfetti();
  }

  _launchConfetti() {
    const colors = ["#ff595e", "#ffca3a", "#8ac926", "#1982c4", "#6a4c93", "#ff5ea8"];
    this.dom.confettiContainer.innerHTML = "";
    for (let i = 0; i < 60; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.animationDuration = `${2.2 + Math.random() * 2}s`;
      piece.style.animationDelay = `${Math.random() * 0.6}s`;
      this.dom.confettiContainer.appendChild(piece);
    }
  }

  /* ==================== RENDERING & VISUAL FX ==================== */
  _renderQueue() {
    const customers = this.queue.toArray();
    const slotPositions = ["3%", "22%", "41%", "60%", "79%"];

    customers.forEach((cust, slotIndex) => {
      let node = this.customerNodes.get(cust.id);
      if (!node) {
        node = this._createCustomerElement(cust);
        this.customerNodes.set(cust.id, node);
        this.dom.queueStage.appendChild(node);
      }

      // Smoothly move to updated queue slot
      node.style.left = slotPositions[slotIndex] || "79%";
      node.classList.toggle("is-front", slotIndex === 0);

      if (cust.justEntered) {
        cust.justEntered = false;
        node.classList.add("entering");
        setTimeout(() => node.classList.remove("entering"), 600);
      }
    });

    // Update queue progress & FRONT/REAR indicators
    this.dom.queueCountLabel.textContent = String(customers.length);
    this.dom.waveProgressLabel.textContent = `${this.processedCount}/${CONFIG.TOTAL_CUSTOMERS}`;
    this.dom.frontIndicator.style.visibility = customers.length > 0 ? "visible" : "hidden";
    this.dom.rearIndicator.style.visibility = customers.length > 0 ? "visible" : "hidden";

    this._updateAngerBarsDOM();
  }

  _createCustomerElement(cust) {
    const el = document.createElement("div");
    el.className = "customer-entity";
    el.dataset.customerId = String(cust.id);
    el.style.setProperty("--shirt", cust.style.shirt);
    el.style.setProperty("--skin", cust.style.skin);
    el.style.setProperty("--hair", cust.style.hair);

    const hairClass =
      cust.style.hairStyle === "puffs"
        ? "cust-hair style-puffs"
        : cust.style.hairStyle === "cap"
        ? "cust-hair style-cap"
        : "cust-hair";

    el.innerHTML = `
      <div class="anger-meter" title="Customer Anger">
        <div class="anger-fill"></div>
      </div>
      <div class="cust-body-wrap">
        <span class="cust-anger-steam" aria-hidden="true">💢</span>
        <div class="cust-head">
          <div class="${hairClass}"></div>
          <div class="cust-eyes">
            <span class="cust-eye"></span>
            <span class="cust-eye"></span>
          </div>
          <div class="cust-mouth"></div>
        </div>
        <div class="cust-shirt"></div>
        <div class="cust-legs">
          <span class="cust-leg"></span>
          <span class="cust-leg"></span>
        </div>
      </div>
    `;

    return el;
  }

  _animateCustomerExit(customerId, exitClass) {
    const node = this.customerNodes.get(customerId);
    if (!node) return;
    this.customerNodes.delete(customerId);
    node.classList.remove("is-front", "entering");
    node.classList.add(exitClass);
    setTimeout(() => {
      node.remove();
    }, 680);
  }

  _updateAngerBarsDOM() {
    const customers = this.queue.toArray();
    customers.forEach((cust) => {
      const node = this.customerNodes.get(cust.id);
      if (!node) return;

      const fill = node.querySelector(".anger-fill");
      if (!fill) return;

      const pct = Math.max(0, Math.min(100, cust.anger));
      fill.style.width = `${pct.toFixed(1)}%`;

      fill.classList.remove("warn", "high", "critical");
      node.classList.remove("mood-annoyed", "mood-furious");

      if (pct >= 75) {
        fill.classList.add("critical");
        node.classList.add("mood-furious");
      } else if (pct >= 50) {
        fill.classList.add("high");
        node.classList.add("mood-annoyed");
      } else if (pct >= 28) {
        fill.classList.add("warn");
      }
    });
  }

  _updateHUD(bumpScore = false) {
    this.dom.scoreValue.textContent = String(this.score);
    this.dom.soldValue.textContent = String(this.ticketsSold);
    this.dom.timerValue.textContent = this._formatTime(this.elapsedSeconds);
    this.dom.queueCountLabel.textContent = String(this.queue.size());
    this.dom.waveProgressLabel.textContent = `${this.processedCount}/${CONFIG.TOTAL_CUSTOMERS}`;

    if (bumpScore) {
      this.dom.scoreValue.classList.remove("bump");
      void this.dom.scoreValue.offsetWidth;
      this.dom.scoreValue.classList.add("bump");
    }
  }

  _resetHeartsUI() {
    this.dom.heartIcons.forEach((heart) => {
      heart.classList.remove("lost", "losing");
      heart.classList.add("alive");
    });
  }

  _animateHeartLost(remainingLives) {
    const lostIndex = remainingLives; // e.g., 3 -> 2 means index 2 was lost
    const heart = this.dom.heartIcons[lostIndex];
    if (!heart) return;
    heart.classList.remove("alive");
    heart.classList.add("losing", "lost");
  }

  _setAnswerButtonsDisabled(disabled) {
    this.dom.answerButtons.forEach((btn) => {
      btn.disabled = disabled;
    });
  }

  _setFeedback(msg, color) {
    this.dom.feedbackBanner.textContent = msg;
    if (color) {
      this.dom.feedbackBanner.style.color = color;
    }
  }

  _spawnFlyingTicket() {
    const tkt = document.createElement("div");
    tkt.className = "flying-ticket";
    tkt.textContent = "🎟️ TKT";
    this.dom.fxLayer.appendChild(tkt);
    setTimeout(() => tkt.remove(), 600);
  }

  _spawnFloatingText(text, type, leftPos) {
    const fx = document.createElement("div");
    fx.className = `floating-fx ${type}`;
    fx.textContent = text;
    fx.style.left = leftPos;
    fx.style.bottom = "145px";
    this.dom.fxLayer.appendChild(fx);
    setTimeout(() => fx.remove(), 1000);
  }

  _formatTime(totalSec) {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  }
}

/* ==================== 6. BOOTSTRAP GAME ==================== */
document.addEventListener("DOMContentLoaded", () => {
  window.ticketCounterGame = new TicketCounterGame();
});
