
/* =====================================
   MISSÃO 01 - UMA PESSOA ESPECIAL
===================================== */

const startButton = document.getElementById("startButton");
const introScreen = document.getElementById("introScreen");
const chapterScreen = document.getElementById("chapterScreen");

const dialogueText = document.getElementById("dialogueText");
const nextDialogueButton = document.getElementById("nextDialogueButton");
const dialogueProgress = document.getElementById("dialogueProgress");

const dialogues = [
    "Em meio a tantas pessoas, conversas e acontecimentos, uma pessoa acabou chamando minha atenção...",

    "Eu não imaginava que, ao entrar naquela local, conheceria alguém que se tornaria tão especial para mim.",

    "De início, o que mais me chamou atenção foi o seu jeito divertido e extrovertido. Era impossível não gostar da sua energia.",

    "Tudo começou com algumas mensagens. Conversas simples que, aos poucos, foram se tornando cada vez mais frequentes e intensas.",

    "Sem perceber, fui querendo conversar mais, conhecer mais sobre você e descobrir cada detalhe dessa garota tão especial.",

    "E foi assim que, entre mensagens, risadas e conversas, começamos a vivenciar algo tão incrível.",

    "Engraçado pensar que tudo começou dentro de um jogo... e que hoje você está se tornando alguém tão especial na minha vida. ❤️"
];

let currentDialogue = 0;
let typing = false;
let typingInterval;


/* INICIAR A AVENTURA */

startButton.addEventListener("click", () => {

    introScreen.classList.add("hidden");
    chapterScreen.classList.remove("hidden");

    currentDialogue = 0;

    showDialogue();

});


/* MOSTRAR DIÁLOGO */

function showDialogue() {

    clearInterval(typingInterval);

    typing = true;

    const message = dialogues[currentDialogue];

    dialogueText.textContent = "";

    dialogueProgress.textContent =
        `${currentDialogue + 1} / ${dialogues.length}`;

    nextDialogueButton.textContent = "Pular texto";

    let letter = 0;

    typingInterval = setInterval(() => {

        dialogueText.textContent += message.charAt(letter);

        letter++;

        if (letter >= message.length) {

            clearInterval(typingInterval);

            typing = false;

            nextDialogueButton.textContent = "Próximo →";

        }

    }, 35);

}


/* AVANÇAR MISSÃO 01 */

nextDialogueButton.addEventListener("click", () => {

    // Se estiver digitando, revela a frase inteira.

    if (typing) {

        clearInterval(typingInterval);

        dialogueText.textContent = dialogues[currentDialogue];

        typing = false;

        nextDialogueButton.textContent = "Próximo →";

        return;

    }

    // Se chegou à última frase, libera a Missão 02.

    if (currentDialogue === dialogues.length - 1) {

        chapterScreen.classList.add("hidden");

        quizScreen.classList.remove("hidden");

        currentQuestion = 0;
        score = 0;
        quizFinished = false;

        showQuestion();

        return;

    }

    // Avança para a próxima frase.

    currentDialogue++;

    showDialogue();

});


/* =====================================
   MISSÃO 02 - QUIZ
===================================== */

const quizScreen = document.getElementById("quizScreen");

const questionNumber = document.getElementById("questionNumber");
const quizScore = document.getElementById("quizScore");
const quizProgressBar = document.getElementById("quizProgressBar");
const questionText = document.getElementById("questionText");
const answersContainer = document.getElementById("answersContainer");
const quizFeedback = document.getElementById("quizFeedback");
const nextQuestionButton = document.getElementById("nextQuestionButton");


/* PERGUNTAS */

const questions = [

    {
        question: "Onde começou a nossa história?",

        answers: [
            "No Instagram",
            "No FiveM",
            "Na escola",
            "No WhatsApp"
        ],

        correct: 1,

        feedback: "Isso mesmo! Foi dentro do FiveM que nossos caminhos se cruzaram. ❤️"
    },

    {
        question: "Por onde você começou a mandar mensagens para mim?",

        answers: [
            "Discord",
            "Instagram",
            "WhatsApp",
            "Facebook"
        ],

        correct: 0,

        feedback: "Acertou! Uma simples mensagem no Discord deu início a tantas conversas."
    },

    {
        question: "O que mais chamou minha atenção em você no começo?",

        answers: [
            "Seu jeito tímido",
            "Seu jeito sério",
            "Seu jeito divertido e extrovertido",
            "Seu pulso firme"
        ],

        correct: 2,

        feedback: "Todos estão certos kkk ❤️"
    },

    {
        question: "Qual era sua posição na facção quando nos conhecemos?",

        answers: [
            "Recruta",
            "Gerente",
            "Membro",
            "01"
        ],

        correct: 3,

        feedback: "Acertou! A nossa história começou com você sendo a 01 da facção!"
    }

];


let currentQuestion = 0;
let score = 0;
let answered = false;
let quizFinished = false;


/* MOSTRAR PERGUNTA */

function showQuestion() {

    answered = false;

    const question = questions[currentQuestion];

    questionNumber.textContent =
        `PERGUNTA 0${currentQuestion + 1}`;

    quizScore.textContent = `✦ ${score} PONTOS`;

    quizProgressBar.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    questionText.textContent = question.question;

    quizFeedback.textContent = "";

    answersContainer.innerHTML = "";

    nextQuestionButton.disabled = true;

    nextQuestionButton.textContent = "Escolha uma resposta";


    question.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.className = "answer-option";

        button.textContent = answer;

        button.addEventListener("click", () => {

            checkAnswer(index, button);

        });

        answersContainer.appendChild(button);

    });

}


/* VERIFICAR RESPOSTA */

function checkAnswer(selected, selectedButton) {

    if (answered) return;

    answered = true;

    const question = questions[currentQuestion];

    const buttons = answersContainer.querySelectorAll("button");

    buttons.forEach(button => {

        button.disabled = true;

    });


    if (selected === question.correct) {

        score += 10;

        selectedButton.classList.add("correct");

        quizFeedback.textContent = question.feedback;

    } else {

        selectedButton.classList.add("wrong");

        buttons[question.correct].classList.add("correct");

        quizFeedback.textContent =
            "Quase! ❤️ A resposta certa está destacada. Vamos continuar nossa aventura!";

    }


    quizScore.textContent = `✦ ${score} PONTOS`;

    nextQuestionButton.disabled = false;

    nextQuestionButton.textContent =
        currentQuestion === questions.length - 1
        ? "Finalizar missão ♡"
        : "Próxima pergunta →";

}


/* FINALIZAR QUIZ */

function finishQuiz() {

    quizFinished = true;

    questionNumber.textContent = "MISSÃO CONCLUÍDA";

    quizProgressBar.style.width = "100%";

    questionText.textContent =
        "Você chegou ao final da missão! ❤️";

    answersContainer.innerHTML = "";

    quizFeedback.textContent =
        `Você conquistou ${score} de 40 pontos! Mas o mais importante é que cada pergunta relembra um pedacinho da nossa história.`;

    nextQuestionButton.disabled = false;

    nextQuestionButton.textContent =
        "Receber surpresa especial ♡";

}


/* AVANÇAR QUIZ */

nextQuestionButton.addEventListener("click", () => {

    // Se o quiz terminou, libera a carta.

    if (quizFinished) {

        quizScreen.classList.add("hidden");

        letterScreen.classList.remove("hidden");

        return;

    }

    if (!answered) return;

    currentQuestion++;

    if (currentQuestion >= questions.length) {

        finishQuiz();

        return;

    }

    showQuestion();

});


/* =====================================
   MISSÃO 03 - CARTA ROMÂNTICA
===================================== */

const letterScreen = document.getElementById("letterScreen");

const envelope = document.getElementById("envelope");
const envelopeArea = document.getElementById("envelopeArea");

const openLetterButton = document.getElementById("openLetterButton");

const letterPaper = document.getElementById("letterPaper");
const letterText = document.getElementById("letterText");

const letterEnding = document.getElementById("letterEnding");

const finalMissionButton = document.getElementById("finalMissionButton");


/* TEXTO DA CARTA */

const letterMessage = `Desde que você apareceu na minha vida, muitas coisas ganharam um significado diferente.

É engraçado pensar que tudo começou de uma maneira tão inesperada, dentro de um jogo e com algumas mensagens. Eu não imaginava que aquela garota tão divertida, extrovertida e cheia de personalidade acabaria se tornando alguém tão importante para mim.

Com o passar do tempo, fui percebendo o quanto gosto de conversar com você, de compartilhar meus dias, de rir com vc e de simplesmente ter você fazendo parte da minha rotina.

Você se tornou alguém que eu não quero perder.

Sei que existe uma distância entre nós e que ainda não tivemos a oportunidade de nos encontrar pessoalmente. Às vezes, gostaria de poder estar perto, te abraçar, olhar nos seus olhos e demonstrar pessoalmente tudo aquilo que tento transmitir por mensagens.

Mas, mesmo com uma distância tão grande entre nós, você consegue se fazer presente nos meus dias. E isso me faz perceber que a distância pode impedir um abraço por enquanto, mas não precisa impedir que duas pessoas construam algo bonito juntas.

Eu sei que ainda temos muitas coisas para viver, muitos momentos para compartilhar e muitos planos para realizar. Quero conhecer cada vez mais sobre você, estar ao seu lado nos dias bons e também nos difíceis, dividir conquistas, risadas, sonhos e até aqueles momentos bobos que acabam se tornando especiais.

Não sei exatamente o que o futuro reserva para nós, mas sei que quero continuar descobrindo isso com você.

E, se nossa história começou por acaso, quero que tudo o que vier daqui para frente seja uma escolha nossa.

Obrigado por ter aparecido na minha vida e por tornar meus dias mais especiais.`;


/* ABRIR ENVELOPE */

openLetterButton.addEventListener("click", () => {

    envelope.classList.add("opened");

    openLetterButton.disabled = true;

    setTimeout(() => {

        envelopeArea.classList.add("hidden");

        letterPaper.classList.remove("hidden");

        typeLetter();

    }, 900);

});


/* EFEITO DE DIGITAÇÃO */

function typeLetter() {

    let index = 0;

    letterText.textContent = "";

    const typingSpeed = 18;

    const letterInterval = setInterval(() => {

        letterText.textContent += letterMessage.charAt(index);

        index++;

        if (index >= letterMessage.length) {

            clearInterval(letterInterval);

            setTimeout(() => {

                letterEnding.classList.remove("hidden");

            }, 1000);

        }

    }, typingSpeed);

}


/* PREPARAR ÚLTIMA MISSÃO */


/* =====================================
   MISSÃO FINAL - PEDIDO DE NAMORO
===================================== */

const proposalScreen = document.getElementById("proposalScreen");

const yesProposalButton = document.getElementById("yesProposalButton");
const thinkProposalButton = document.getElementById("thinkProposalButton");

const proposalNote = document.getElementById("proposalNote");

const proposalCard = document.getElementById("proposalCard");
const happyEnding = document.getElementById("happyEnding");


/* ABRIR A ÚLTIMA MISSÃO */

finalMissionButton.addEventListener("click", () => {

    letterScreen.classList.add("hidden");

    proposalScreen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* BOTÃO SIM */

yesProposalButton.addEventListener("click", () => {

    proposalCard.classList.add("hidden");

    happyEnding.classList.remove("hidden");

    proposalScreen.classList.add("celebrating");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* BOTÃO DE PENSAR */

thinkProposalButton.addEventListener("click", () => {

    proposalNote.textContent =
        "Tudo bem, meu amor. Não precisa ter pressa. Quero que esse momento seja especial para nós dois. ❤️";

});

