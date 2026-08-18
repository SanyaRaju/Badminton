// =====================================================
// SMASH ARENA 30
// BADMINTON GAME
// =====================================================


// =====================================================
// GAME SETTINGS
// =====================================================

const WINNING_SCORE = 30;

const GAME_TIME = 120; // 2 minutes


// =====================================================
// GET HTML ELEMENTS
// =====================================================

const setupScreen =
    document.getElementById("setupScreen");

const gameScreen =
    document.getElementById("gameScreen");

const resultScreen =
    document.getElementById("resultScreen");

const scoreboardScreen =
    document.getElementById("scoreboardScreen");


const player1Input =
    document.getElementById("player1Input");

const player2Input =
    document.getElementById("player2Input");


const startButton =
    document.getElementById("startButton");


const viewScoreboardSetup =
    document.getElementById(
        "viewScoreboardSetup"
    );


const score1Element =
    document.getElementById("score1");

const score2Element =
    document.getElementById("score2");


const player1Display =
    document.getElementById(
        "player1Display"
    );

const player2Display =
    document.getElementById(
        "player2Display"
    );


const controlName1 =
    document.getElementById(
        "controlName1"
    );

const controlName2 =
    document.getElementById(
        "controlName2"
    );


const timerElement =
    document.getElementById("timer");

const gameMessage =
    document.getElementById(
        "gameMessage"
    );


const pauseButton =
    document.getElementById(
        "pauseButton"
    );

const resumeButton =
    document.getElementById(
        "resumeButton"
    );

const pauseOverlay =
    document.getElementById(
        "pauseOverlay"
    );


const restartButton =
    document.getElementById(
        "restartButton"
    );

const setupButton =
    document.getElementById(
        "setupButton"
    );


const resultTitle =
    document.getElementById(
        "resultTitle"
    );

const resultSubtitle =
    document.getElementById(
        "resultSubtitle"
    );


const resultPlayer1 =
    document.getElementById(
        "resultPlayer1"
    );

const resultPlayer2 =
    document.getElementById(
        "resultPlayer2"
    );


const resultScore1 =
    document.getElementById(
        "resultScore1"
    );

const resultScore2 =
    document.getElementById(
        "resultScore2"
    );


const scoreboardButton =
    document.getElementById(
        "scoreboardButton"
    );

const playAgainButton =
    document.getElementById(
        "playAgainButton"
    );


const newMatchFromScoreboard =
    document.getElementById(
        "newMatchFromScoreboard"
    );


const clearHistoryButton =
    document.getElementById(
        "clearHistoryButton"
    );


const matchHistory =
    document.getElementById(
        "matchHistory"
    );

const matchCount =
    document.getElementById(
        "matchCount"
    );


// =====================================================
// CANVAS
// =====================================================

const canvas =
    document.getElementById(
        "gameCanvas"
    );

const ctx =
    canvas.getContext("2d");


// =====================================================
// PLAYER VARIABLES
// =====================================================

let player1Name = "Player 1";

let player2Name = "Player 2";


let score1 = 0;

let score2 = 0;


let timeLeft = GAME_TIME;


let gameRunning = false;

let gamePaused = false;

let matchFinished = false;


let timerInterval = null;


// =====================================================
// PLAYER 1
// =====================================================

const player1 = {

    x: 125,

    y: canvas.height / 2,

    speed: 6

};


// =====================================================
// PLAYER 2
// =====================================================

const player2 = {

    x: canvas.width - 125,

    y: canvas.height / 2,

    speed: 6

};


// =====================================================
// SHUTTLE
// =====================================================

const shuttle = {

    x: canvas.width / 2,

    y: canvas.height / 2,

    radius: 7,

    vx: 5,

    vy: 1.5

};


// =====================================================
// KEYBOARD
// =====================================================

const keys = {};


// =====================================================
// MATCH HISTORY
// =====================================================

let matchHistoryData =
    JSON.parse(
        localStorage.getItem(
            "smashArenaMatches"
        )
    ) || [];


// =====================================================
// KEY DOWN
// =====================================================

document.addEventListener(
    "keydown",
    function (event) {

        keys[event.key.toLowerCase()] =
            true;


        // Stop browser scrolling

        if (
            event.key === "ArrowUp" ||
            event.key === "ArrowDown" ||
            event.key === " "
        ) {

            event.preventDefault();

        }


        // Player 1 smash

        if (
            event.key.toLowerCase() === "d"
        ) {

            smash(1);

        }


        // Player 2 smash

        if (
            event.key === "Enter"
        ) {

            event.preventDefault();

            smash(2);

        }


        // P = pause

        if (
            event.key.toLowerCase() === "p"
        ) {

            togglePause();

        }

    }
);


// =====================================================
// KEY UP
// =====================================================

document.addEventListener(
    "keyup",
    function (event) {

        keys[event.key.toLowerCase()] =
            false;

    }
);


// =====================================================
// START GAME BUTTON
// =====================================================

startButton.addEventListener(
    "click",
    startGame
);


function startGame() {

    player1Name =
        player1Input.value.trim() ||
        "Player 1";


    player2Name =
        player2Input.value.trim() ||
        "Player 2";


    score1 = 0;

    score2 = 0;

    timeLeft = GAME_TIME;


    gameRunning = true;

    gamePaused = false;

    matchFinished = false;


    player1Display.textContent =
        player1Name;

    player2Display.textContent =
        player2Name;


    controlName1.textContent =
        player1Name;

    controlName2.textContent =
        player2Name;


    setupScreen.classList.add(
        "hidden"
    );


    resultScreen.classList.add(
        "hidden"
    );


    scoreboardScreen.classList.add(
        "hidden"
    );


    gameScreen.classList.remove(
        "hidden"
    );


    pauseOverlay.classList.add(
        "hidden"
    );


    pauseButton.textContent =
        "⏸ PAUSE";


    resetGame();

    updateScore();

    updateTimer();

    startTimer();


    requestAnimationFrame(
        gameLoop
    );
}


// =====================================================
// RESET GAME
// =====================================================

function resetGame() {

    player1.y =
        canvas.height / 2;


    player2.y =
        canvas.height / 2;


    resetShuttle();


    gameMessage.textContent =
        "PLAY!";
}


// =====================================================
// RESET SHUTTLE
// =====================================================

function resetShuttle() {

    shuttle.x =
        canvas.width / 2;


    shuttle.y =
        canvas.height / 2;


    shuttle.vx =
        Math.random() < 0.5
            ? -5
            : 5;


    shuttle.vy =
        Math.random() * 3 - 1.5;

}


// =====================================================
// TIMER
// =====================================================

function startTimer() {

    clearInterval(
        timerInterval
    );


    timerInterval =
        setInterval(
            function () {

                if (
                    !gameRunning ||
                    gamePaused ||
                    matchFinished
                ) {

                    return;

                }


                timeLeft--;

                updateTimer();


                if (
                    timeLeft <= 0
                ) {

                    finishByTime();

                }

            },
            1000
        );

}


function updateTimer() {

    const minutes =
        Math.floor(
            timeLeft / 60
        );


    const seconds =
        timeLeft % 60;


    timerElement.textContent =
        String(minutes)
            .padStart(2, "0")
        + ":"
        + String(seconds)
            .padStart(2, "0");

}


// =====================================================
// GAME LOOP
// =====================================================

function gameLoop() {

    if (
        !gameRunning ||
        matchFinished
    ) {

        return;

    }


    if (!gamePaused) {

        updateGame();

        drawGame();

    }


    requestAnimationFrame(
        gameLoop
    );

}


// =====================================================
// UPDATE GAME
// =====================================================

function updateGame() {

    movePlayers();

    moveShuttle();

    checkPlayerHit();

    checkPoint();

}


// =====================================================
// PLAYER MOVEMENT
// =====================================================

function movePlayers() {

    // =====================================
    // PLAYER 1
    // W = UP
    // S = DOWN
    // =====================================

    if (keys["w"]) {

        player1.y -=
            player1.speed;

    }


    if (keys["s"]) {

        player1.y +=
            player1.speed;

    }


    // =====================================
    // PLAYER 2
    // UP ARROW = UP
    // DOWN ARROW = DOWN
    // =====================================

    if (keys["arrowup"]) {

        player2.y -=
            player2.speed;

    }


    if (keys["arrowdown"]) {

        player2.y +=
            player2.speed;

    }


    // =====================================
    // KEEP PLAYERS INSIDE COURT
    // =====================================

    player1.y =
        Math.max(
            80,
            Math.min(
                canvas.height - 80,
                player1.y
            )
        );


    player2.y =
        Math.max(
            80,
            Math.min(
                canvas.height - 80,
                player2.y
            )
        );

}


// =====================================================
// MOVE SHUTTLE
// =====================================================

function moveShuttle() {

    shuttle.x +=
        shuttle.vx;


    shuttle.y +=
        shuttle.vy;


    // Top wall

    if (
        shuttle.y < 58
    ) {

        shuttle.y = 58;

        shuttle.vy =
            Math.abs(
                shuttle.vy
            );

    }


    // Bottom wall

    if (
        shuttle.y >
        canvas.height - 58
    ) {

        shuttle.y =
            canvas.height - 58;

        shuttle.vy =
            -Math.abs(
                shuttle.vy
            );

    }

}


// =====================================================
// PLAYER HIT
// =====================================================

function checkPlayerHit() {

    const distance1 =
        Math.hypot(
            shuttle.x - player1.x,
            shuttle.y - player1.y
        );


    const distance2 =
        Math.hypot(
            shuttle.x - player2.x,
            shuttle.y - player2.y
        );


    // Player 1 hits shuttle

    if (
        shuttle.vx < 0 &&
        distance1 < 65
    ) {

        shuttle.vx =
            Math.abs(
                shuttle.vx
            );


        shuttle.vy =
            (shuttle.y - player1.y)
            * 0.08;


        gameMessage.textContent =
            player1Name +
            " HIT!";

    }


    // Player 2 hits shuttle

    if (
        shuttle.vx > 0 &&
        distance2 < 65
    ) {

        shuttle.vx =
            -Math.abs(
                shuttle.vx
            );


        shuttle.vy =
            (shuttle.y - player2.y)
            * 0.08;


        gameMessage.textContent =
            player2Name +
            " HIT!";

    }

}


// =====================================================
// SMASH
// =====================================================

function smash(player) {

    if (
        !gameRunning ||
        gamePaused ||
        matchFinished
    ) {

        return;

    }


    // =====================================
    // PLAYER 1 SMASH
    // =====================================

    if (player === 1) {

        const distance =
            Math.hypot(
                shuttle.x - player1.x,
                shuttle.y - player1.y
            );


        if (
            distance < 115 &&
            shuttle.vx < 0
        ) {

            shuttle.vx = 11;

            shuttle.vy *= 0.25;


            gameMessage.textContent =
                "💥 " +
                player1Name +
                " SMASH!";

        }

    }


    // =====================================
    // PLAYER 2 SMASH
    // =====================================

    if (player === 2) {

        const distance =
            Math.hypot(
                shuttle.x - player2.x,
                shuttle.y - player2.y
            );


        if (
            distance < 115 &&
            shuttle.vx > 0
        ) {

            shuttle.vx = -11;

            shuttle.vy *= 0.25;


            gameMessage.textContent =
                "💥 " +
                player2Name +
                " SMASH!";

        }

    }

}


// =====================================================
// CHECK POINT
// =====================================================

function checkPoint() {

    // Shuttle went past Player 1

    if (
        shuttle.x < -25
    ) {

        scorePoint(2);

        return;

    }


    // Shuttle went past Player 2

    if (
        shuttle.x >
        canvas.width + 25
    ) {

        scorePoint(1);

    }

}


// =====================================================
// SCORE POINT
// =====================================================

function scorePoint(player) {

    if (player === 1) {

        score1++;

        gameMessage.textContent =
            "⭐ " +
            player1Name +
            " SCORES!";

    }


    if (player === 2) {

        score2++;

        gameMessage.textContent =
            "⭐ " +
            player2Name +
            " SCORES!";

    }


    updateScore();


    // Player 1 reaches 30

    if (
        score1 >= WINNING_SCORE
    ) {

        finishMatch("player1");

        return;

    }


    // Player 2 reaches 30

    if (
        score2 >= WINNING_SCORE
    ) {

        finishMatch("player2");

        return;

    }


    resetShuttle();

}


// =====================================================
// UPDATE SCORE
// =====================================================

function updateScore() {

    score1Element.textContent =
        score1;


    score2Element.textContent =
        score2;

}


// =====================================================
// FINISH BY TIME
// =====================================================

function finishByTime() {

    if (
        score1 > score2
    ) {

        finishMatch(
            "player1"
        );

    }

    else if (
        score2 > score1
    ) {

        finishMatch(
            "player2"
        );

    }

    else {

        finishMatch(
            "draw"
        );

    }

}


// =====================================================
// FINISH MATCH
// =====================================================

function finishMatch(result) {

    if (matchFinished) {

        return;

    }


    matchFinished = true;

    gameRunning = false;


    clearInterval(
        timerInterval
    );


    let winner;


    // =====================================
    // PLAYER 1 WIN
    // =====================================

    if (
        result === "player1"
    ) {

        winner = player1Name;


        resultTitle.textContent =
            "🏆 " +
            player1Name +
            " WINS!";


        resultSubtitle.textContent =
            "Amazing performance!";

    }


    // =====================================
    // PLAYER 2 WIN
    // =====================================

    else if (
        result === "player2"
    ) {

        winner = player2Name;


        resultTitle.textContent =
            "🏆 " +
            player2Name +
            " WINS!";


        resultSubtitle.textContent =
            "Amazing performance!";

    }


    // =====================================
    // DRAW
    // =====================================

    else {

        winner = "DRAW";


        resultTitle.textContent =
            "🤝 MATCH DRAW!";


        resultSubtitle.textContent =
            "Both players finished with the same score.";

    }


    // =====================================
    // FINAL SCORE
    // =====================================

    resultPlayer1.textContent =
        player1Name;


    resultPlayer2.textContent =
        player2Name;


    resultScore1.textContent =
        score1;


    resultScore2.textContent =
        score2;


    // =====================================
    // SAVE MATCH
    // =====================================

    const match = {

        player1:
            player1Name,

        player2:
            player2Name,

        score1:
            score1,

        score2:
            score2,

        winner:
            winner,

        date:
            new Date()
                .toLocaleString()

    };


    matchHistoryData.push(
        match
    );


    localStorage.setItem(
        "smashArenaMatches",
        JSON.stringify(
            matchHistoryData
        )
    );


    // =====================================
    // SHOW RESULT
    // =====================================

    gameScreen.classList.add(
        "hidden"
    );


    resultScreen.classList.remove(
        "hidden"
    );

}


// =====================================================
// SCOREBOARD BUTTON
// =====================================================

scoreboardButton.addEventListener(
    "click",
    function () {

        resultScreen.classList.add(
            "hidden"
        );


        scoreboardScreen.classList.remove(
            "hidden"
        );


        displayScoreboard();

    }
);


// =====================================================
// DISPLAY SCOREBOARD
// =====================================================

function displayScoreboard() {

    matchHistory.innerHTML = "";


    // Match count

    matchCount.textContent =
        matchHistoryData.length
        + (
            matchHistoryData.length === 1
                ? " Match"
                : " Matches"
        );


    // No matches

    if (
        matchHistoryData.length === 0
    ) {

        matchHistory.innerHTML = `

            <div class="no-matches">

                <div class="empty-icon">
                    🏸
                </div>

                <strong>
                    No previous matches
                </strong>

                <p>
                    Play your first match!
                </p>

            </div>

        `;

        return;

    }


    // Latest match first

    const reversedMatches =
        [
            ...matchHistoryData
        ].reverse();


    reversedMatches.forEach(
        function (
            match,
            index
        ) {

            const number =
                matchHistoryData.length
                - index;


            const isDraw =
                match.winner === "DRAW";


            const resultText =
                isDraw
                    ? "🤝 DRAW"
                    : "🏆 " +
                      match.winner;


            const resultClass =
                isDraw
                    ? "draw"
                    : "";


            const row =
                document.createElement(
                    "div"
                );


            row.className =
                "match-item";


            row.innerHTML = `

                <div class="match-number">
                    #${number}
                </div>


                <div class="history-player">
                    ${escapeHTML(
                        match.player1
                    )}
                </div>


                <div class="history-score">
                    ${match.score1}
                    -
                    ${match.score2}
                </div>


                <div class="history-player">
                    ${escapeHTML(
                        match.player2
                    )}
                </div>


                <div
                    class="history-result ${resultClass}"
                >
                    ${escapeHTML(
                        resultText
                    )}
                </div>

            `;


            matchHistory.appendChild(
                row
            );

        }
    );

}


// =====================================================
// PROTECT NAMES FROM HTML
// =====================================================

function escapeHTML(text) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        text;


    return div.innerHTML;

}


// =====================================================
// VIEW SCOREBOARD FROM SETUP
// =====================================================

viewScoreboardSetup.addEventListener(
    "click",
    function () {

        setupScreen.classList.add(
            "hidden"
        );


        scoreboardScreen.classList.remove(
            "hidden"
        );


        displayScoreboard();

    }
);


// =====================================================
// NEW MATCH FROM SCOREBOARD
// =====================================================

newMatchFromScoreboard.addEventListener(
    "click",
    function () {

        scoreboardScreen.classList.add(
            "hidden"
        );


        setupScreen.classList.remove(
            "hidden"
        );

    }
);


// =====================================================
// PLAY AGAIN
// =====================================================

playAgainButton.addEventListener(
    "click",
    function () {

        resultScreen.classList.add(
            "hidden"
        );


        gameScreen.classList.remove(
            "hidden"
        );


        score1 = 0;

        score2 = 0;

        timeLeft = GAME_TIME;


        gameRunning = true;

        gamePaused = false;

        matchFinished = false;


        pauseOverlay.classList.add(
            "hidden"
        );


        pauseButton.textContent =
            "⏸ PAUSE";


        resetGame();

        updateScore();

        updateTimer();

        startTimer();


        requestAnimationFrame(
            gameLoop
        );

    }
);


// =====================================================
// CLEAR SCOREBOARD
// =====================================================

clearHistoryButton.addEventListener(
    "click",
    function () {

        const answer =
            confirm(
                "Are you sure you want to delete all previous matches?"
            );


        if (!answer) {

            return;

        }


        matchHistoryData = [];


        localStorage.removeItem(
            "smashArenaMatches"
        );


        displayScoreboard();

    }
);


// =====================================================
// PAUSE BUTTON
// =====================================================

pauseButton.addEventListener(
    "click",
    togglePause
);


resumeButton.addEventListener(
    "click",
    togglePause
);


function togglePause() {

    if (
        !gameRunning ||
        matchFinished
    ) {

        return;

    }


    gamePaused =
        !gamePaused;


    if (gamePaused) {

        pauseOverlay.classList.remove(
            "hidden"
        );


        pauseButton.textContent =
            "▶ RESUME";


        gameMessage.textContent =
            "PAUSED";

    }

    else {

        pauseOverlay.classList.add(
            "hidden"
        );


        pauseButton.textContent =
            "⏸ PAUSE";


        gameMessage.textContent =
            "PLAY!";

    }

}


// =====================================================
// RESTART CURRENT MATCH
// =====================================================

restartButton.addEventListener(
    "click",
    function () {

        score1 = 0;

        score2 = 0;

        timeLeft = GAME_TIME;


        gameRunning = true;

        gamePaused = false;

        matchFinished = false;


        pauseOverlay.classList.add(
            "hidden"
        );


        pauseButton.textContent =
            "⏸ PAUSE";


        resetGame();

        updateScore();

        updateTimer();

        startTimer();

    }
);


// =====================================================
// GO BACK TO SETUP
// =====================================================

setupButton.addEventListener(
    "click",
    function () {

        clearInterval(
            timerInterval
        );


        gameRunning = false;


        gameScreen.classList.add(
            "hidden"
        );


        setupScreen.classList.remove(
            "hidden"
        );

    }
);


// =====================================================
// DRAW THE COURT
// =====================================================

function drawGame() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    // =====================================
    // COURT BACKGROUND
    // =====================================

    ctx.fillStyle =
        "#07955e";


    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    // =====================================
    // COURT BORDER
    // =====================================

    ctx.strokeStyle =
        "rgba(255,255,255,0.9)";


    ctx.lineWidth = 4;


    ctx.strokeRect(
        30,
        45,
        canvas.width - 60,
        canvas.height - 90
    );


    // =====================================
    // CENTER LINE / NET
    // =====================================

    ctx.fillStyle =
        "rgba(255,255,255,0.95)";


    ctx.fillRect(
        canvas.width / 2 - 3,
        45,
        6,
        canvas.height - 90
    );


    // =====================================
    // COURT CENTER CIRCLE
    // =====================================

    ctx.strokeStyle =
        "rgba(255,255,255,0.25)";


    ctx.lineWidth = 2;


    ctx.beginPath();


    ctx.arc(
        canvas.width / 2,
        canvas.height / 2,
        45,
        0,
        Math.PI * 2
    );


    ctx.stroke();


    // =====================================
    // PLAYERS
    // =====================================

    drawCutePlayer(
        player1,
        "#087fc1",
        false
    );


    drawCutePlayer(
        player2,
        "#6646e8",
        true
    );


    // =====================================
    // SHUTTLE
    // =====================================

    drawShuttle();

}


// =====================================================
// DRAW CUTE HUMAN PLAYER
// =====================================================

function drawCutePlayer(
    player,
    shirtColor,
    facingRight
) {

    ctx.save();


    ctx.translate(
        player.x,
        player.y
    );


    if (!facingRight) {

        ctx.scale(
            -1,
            1
        );

    }


    // =====================================
    // SHADOW
    // =====================================

    ctx.beginPath();


    ctx.ellipse(
        0,
        44,
        25,
        7,
        0,
        0,
        Math.PI * 2
    );


    ctx.fillStyle =
        "rgba(0,0,0,0.20)";


    ctx.fill();


    // =====================================
    // LEGS
    // =====================================

    ctx.strokeStyle =
        "#263238";


    ctx.lineWidth = 7;


    ctx.lineCap =
        "round";


    ctx.beginPath();


    ctx.moveTo(
        -7,
        18
    );


    ctx.lineTo(
        -13,
        40
    );


    ctx.moveTo(
        7,
        18
    );


    ctx.lineTo(
        13,
        40
    );


    ctx.stroke();


    // =====================================
    // SHOES
    // =====================================

    ctx.fillStyle =
        "#ffffff";


    ctx.beginPath();


    ctx.ellipse(
        -15,
        41,
        9,
        4,
        0,
        0,
        Math.PI * 2
    );


    ctx.ellipse(
        15,
        41,
        9,
        4,
        0,
        0,
        Math.PI * 2
    );


    ctx.fill();


    // =====================================
    // BODY / SHIRT
    // =====================================

    ctx.fillStyle =
        shirtColor;


    ctx.beginPath();


    ctx.roundRect(
        -18,
        -15,
        36,
        38,
        10
    );


    ctx.fill();


    // =====================================
    // HEAD
    // =====================================

    ctx.beginPath();


    ctx.arc(
        0,
        -32,
        15,
        0,
        Math.PI * 2
    );


    ctx.fillStyle =
        "#ffd0a6";


    ctx.fill();


    // =====================================
    // HAIR
    // =====================================

    ctx.fillStyle =
        "#422d20";


    ctx.beginPath();


    ctx.arc(
        0,
        -37,
        15,
        Math.PI,
        Math.PI * 2
    );


    ctx.fill();


    // =====================================
    // EYE
    // =====================================

    ctx.fillStyle =
        "#172033";


    ctx.beginPath();


    ctx.arc(
        7,
        -33,
        2,
        0,
        Math.PI * 2
    );


    ctx.fill();


    // =====================================
    // SMILE
    // =====================================

    ctx.strokeStyle =
        "#7c3f35";


    ctx.lineWidth = 1.5;


    ctx.beginPath();


    ctx.arc(
        7,
        -28,
        4,
        0,
        Math.PI
    );


    ctx.stroke();


    // =====================================
    // ARM
    // =====================================

    ctx.strokeStyle =
        "#ffd0a6";


    ctx.lineWidth = 7;


    ctx.beginPath();


    ctx.moveTo(
        13,
        -7
    );


    ctx.lineTo(
        30,
        -20
    );


    ctx.stroke();


    // =====================================
    // RACKET
    // =====================================

    ctx.strokeStyle =
        "#ffffff";


    ctx.lineWidth = 3;


    ctx.beginPath();


    ctx.ellipse(
        42,
        -27,
        12,
        17,
        0,
        0,
        Math.PI * 2
    );


    ctx.stroke();


    // Racket handle

    ctx.beginPath();


    ctx.moveTo(
        35,
        -14
    );


    ctx.lineTo(
        27,
        -3
    );


    ctx.stroke();


    ctx.restore();

}


// =====================================================
// DRAW SHUTTLE
// =====================================================

function drawShuttle() {

    ctx.save();


    ctx.shadowColor =
        "#ffffff";


    ctx.shadowBlur = 10;


    // Shuttle head

    ctx.beginPath();


    ctx.arc(
        shuttle.x,
        shuttle.y,
        7,
        0,
        Math.PI * 2
    );


    ctx.fillStyle =
        "#ffffff";


    ctx.fill();


    // =====================================
    // SHUTTLE FEATHERS
    // =====================================

    ctx.strokeStyle =
        "#ffffff";


    ctx.lineWidth = 2;


    for (
        let i = -2;
        i <= 2;
        i++
    ) {

        ctx.beginPath();


        ctx.moveTo(
            shuttle.x + i * 2,
            shuttle.y + 5
        );


        ctx.lineTo(
            shuttle.x + i * 4,
            shuttle.y + 18
        );


        ctx.stroke();

    }


    ctx.restore();

}


// =====================================================
// INITIALIZE SCOREBOARD
// =====================================================

displayScoreboard();

updateScore();

updateTimer();