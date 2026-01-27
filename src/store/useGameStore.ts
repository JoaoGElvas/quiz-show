import { create } from "zustand";
import { GENERAL_KNOWLEDGE } from "@/data/questions";

type Question = {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
};

type Team = {
  id: 1 | 2;
  name: string;
  score: number;
};

type GameState = {
  screen: "home" | "setup" | "playing" | "finished"; // Adicionado 'home'
  teams: { 1: Team; 2: Team };
  questions: Question[];
  currentQuestionIndex: number;

  // Controle da rodada
  waitingForBuzzer: boolean;
  currentTeamId: 1 | 2;
  attemptsCount: number;

  // Controle Visual (Novos)
  feedbackMessage: "ACERTOU!" | "ERROU!" | null;
  disabledOptions: number[]; // Índices das opções que já foram tentadas e erradas

  // Actions
  goToSetup: () => void;
  startQuickGame: () => void; // Novo modo
  setTeamName: (id: 1 | 2, name: string) => void;
  addQuestion: (q: Question) => void;
  startGame: () => void;
  setBuzzerWinner: (teamId: 1 | 2) => void;
  handleAnswer: (optionIndex: number) => void;
  resetGame: () => void;
};

export const useGameStore = create<GameState>((set, get) => ({
  screen: "home", // Começa na home
  teams: {
    1: { id: 1, name: "Time 1", score: 0 },
    2: { id: 2, name: "Time 2", score: 0 },
  },
  questions: [],
  currentQuestionIndex: 0,
  waitingForBuzzer: true,
  currentTeamId: 1,
  attemptsCount: 0,
  feedbackMessage: null,
  disabledOptions: [],

  goToSetup: () => set({ screen: "setup", questions: [] }),

  startQuickGame: () => {
    // Embaralha e pega 10 perguntas
    const shuffled = [...GENERAL_KNOWLEDGE].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 10);

    set({
      questions: selected,
      screen: "playing",
      currentQuestionIndex: 0,
      waitingForBuzzer: true,
      attemptsCount: 0,
      score: 0,
      teams: {
        1: { id: 1, name: "Time 1", score: 0 },
        2: { id: 2, name: "Time 2", score: 0 },
      },
      feedbackMessage: null,
      disabledOptions: [],
    } as any);
  },

  setTeamName: (id, name) =>
    set((state) => ({
      teams: { ...state.teams, [id]: { ...state.teams[id], name } },
    })),

  addQuestion: (q) => set((state) => ({ questions: [...state.questions, q] })),

  startGame: () => {
    const { questions } = get();
    if (questions.length === 0) return alert("Cadastre perguntas primeiro!");
    set({
      screen: "playing",
      currentQuestionIndex: 0,
      waitingForBuzzer: true,
      attemptsCount: 0,
      feedbackMessage: null,
      disabledOptions: [],
    });
  },

  setBuzzerWinner: (teamId) => {
    set({ currentTeamId: teamId, waitingForBuzzer: false });
  },

  handleAnswer: async (optionIndex) => {
    const state = get();
    // Se já tiver feedback na tela ou opção desabilitada, ignora o clique
    if (state.feedbackMessage || state.disabledOptions.includes(optionIndex))
      return;

    const question = state.questions[state.currentQuestionIndex];
    const isCorrect = optionIndex === question.correctIndex;
    const pointsToAward = 10 - state.attemptsCount;

    if (isCorrect) {
      // 1. Mostra ACERTOU
      set({ feedbackMessage: "ACERTOU!" });

      // 2. Pontua imediatamente visualmente
      set((prev) => ({
        teams: {
          ...prev.teams,
          [prev.currentTeamId]: {
            ...prev.teams[prev.currentTeamId],
            score: prev.teams[prev.currentTeamId].score + pointsToAward,
          },
        },
      }));

      // 3. Espera 2 segundos e vai para próxima
      setTimeout(() => {
        const { currentQuestionIndex, questions } = get();
        if (currentQuestionIndex + 1 >= questions.length) {
          set({ screen: "finished" });
        } else {
          set((prev) => ({
            currentQuestionIndex: prev.currentQuestionIndex + 1,
            attemptsCount: 0,
            waitingForBuzzer: true,
            feedbackMessage: null,
            disabledOptions: [],
          }));
        }
      }, 2000);
    } else {
      // ERROU
      // 1. Marca como Erro, Desabilita botão e mostra mensagem
      set((prev) => ({
        feedbackMessage: "ERROU!",
        disabledOptions: [...prev.disabledOptions, optionIndex],
      }));

      // 2. Espera 1.5s para ler "ERROU"
      setTimeout(() => {
        const currentState = get();

        // Verifica se estourou tentativas (3 erros = 0, 1, 2)
        if (currentState.attemptsCount >= 2) {
          alert(
            `Ninguém acertou! A resposta era: ${
              question.options[question.correctIndex]
            }`
          );
          // Próxima pergunta
          if (
            currentState.currentQuestionIndex + 1 >=
            currentState.questions.length
          ) {
            set({ screen: "finished" });
          } else {
            set((prev) => ({
              currentQuestionIndex: prev.currentQuestionIndex + 1,
              attemptsCount: 0,
              waitingForBuzzer: true,
              feedbackMessage: null,
              disabledOptions: [],
            }));
          }
        } else {
          // Ainda tem chance, passa a vez
          set((prev) => ({
            attemptsCount: prev.attemptsCount + 1,
            currentTeamId: prev.currentTeamId === 1 ? 2 : 1, // Troca time
            feedbackMessage: null, // Remove o banner de "ERROU" para continuar jogo
          }));
        }
      }, 1500);
    }
  },

  resetGame: () =>
    set({
      screen: "home",
      currentQuestionIndex: 0,
      feedbackMessage: null,
      disabledOptions: [],
    } as any),
}));
