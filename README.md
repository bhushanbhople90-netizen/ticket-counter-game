# 🎟️ Ticket Counter – Answer to Sell

A colourful, cartoon-style browser game where you run a theatre ticket counter and serve customers in a real **FIFO Queue** by answering **Data Structures and Algorithms (DSA)** questions!

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## 🎮 Game Concept

You are the ticket seller inside a theatre box office. Customers line up in a **First-In, First-Out (FIFO)** queue:

- **ENQUEUE:** New customers arrive and join at the **REAR** of the line.
- **DEQUEUE:** Only the **FRONT** customer is served and asks a random DSA question.
- **Correct Answer:** Earn **+10 points**, sell **1 ticket**, trigger a celebratory ticket-selling animation, and **DEQUEUE** the happy customer so the next person steps forward.
- **Wrong Answer:** The front customer's anger meter jumps by **+25%**, giving you another chance before they lose patience.
- **Anger Meter (0% → 100%):** Patience drains over time while waiting. If the front customer's anger hits **100%**, they storm out (**DEQUEUE**), and you lose **1 heart** (out of 3).
- **Win / Game Over:** Serve all **12 customers** before losing all 3 lives to achieve **Victory**! Losing all 3 hearts triggers **Game Over**.

---

## ✨ Features

- **Real FIFO Queue Implementation (`Queue` class):** Strict `enqueue()`, `dequeue()`, `front()`, `rear()`, and `size()` operations ensuring every customer is dequeued exactly once.
- **36-Question DSA Bank:** Stored in a JavaScript array covering 12 core topics (**Stack, Queue, Array, Linked List, Tree, Graph, Sorting, Searching, Binary Search, Recursion, Time Complexity, Data Structures**), shuffled without repeating until the full bank is exhausted.
- **Theatre Cartoon UI:** Draped red curtains, glowing golden marquee bulbs, purple ticket booth (`YOU (SELLER)`), wooden plank counter, animated customers with mood expressions, individual anger meters, `FRONT` / `REAR` indicators, and speech bubbles.
- **Complete Game Screens:** Home Screen (with *How to Play* modal), Gameplay Screen, Game Over Screen, and Victory Screen with confetti.
- **Keyboard & Sound Support:** Use keys `1`–`4` for fast answers and toggle synthesized Web Audio sound effects anytime.
- **Responsive Design:** Adapts cleanly across desktop, laptop, tablet, and mobile viewports.

---

## 🛠️ Technologies Used

- **HTML5** – Semantic structure and accessible screen/modal layout
- **CSS3** – Custom cartoon styling, 3D buttons, keyframe animations, and responsive grid/flexbox
- **Vanilla JavaScript (ES6+)** – FIFO Queue class, non-repeating question deck, game loop, DOM rendering, and Web Audio API sound effects

---

## 🚀 How to Run Locally (VS Code)

1. **Clone or open the project folder** in VS Code:
   ```bash
   git clone https://github.com/bhushanbhople90-netizen/ticket-counter-game.git
   cd ticket-counter-game
   ```
2. **Option A – VS Code Live Server (Recommended):**
   - Install the **Live Server** extension by Ritwick Dey in VS Code.
   - Right-click `index.html` and choose **Open with Live Server**.
3. **Option B – Node.js static server:**
   ```bash
   npx serve .
   ```
   Then open the printed `http://localhost:...` URL in your browser.
4. **Option C – Direct File:**
   - Double-click `index.html` to open it directly in any modern browser (no backend required).

---

## 🌐 Deploying to GitHub Pages

1. Open your repository on GitHub (`ticket-counter-game`).
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose the **`main`** (or `master`) branch and **`/ (root)`** folder, then click **Save**.
5. After ~1 minute, your live game URL (`https://bhushanbhople90-netizen.github.io/ticket-counter-game/`) will appear at the top of the Pages settings page.

---

## 📁 Project Structure

```text
ticket-counter-game/
├── index.html      # Screens, theatre stage, HUD, and modals
├── style.css       # Cartoon theatre visuals, animations, responsive layout
├── script.js       # FIFO Queue class, 36 DSA questions, game loop & SFX
├── README.md       # Project documentation and run/deploy guides
└── .gitignore      # Ignored OS/editor/temp files
```
