import { create } from "zustand";

type Question = {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  // points removido, sempre será 10
};

type Team = {
  id: 1 | 2;
  name: string;
  score: number;
};

type GameState = {
  screen: "setup" | "playing" | "finished";
  teams: { 1: Team; 2: Team };
  questions: Question[];
  currentQuestionIndex: number;

  // Controle da rodada
  waitingForBuzzer: boolean; // Novo estado: true = ninguem respondeu ainda
  currentTeamId: 1 | 2;
  attemptsCount: number; // 0 = 10pts, 1 = 9pts, 2 = 8pts

  // Actions
  setTeamName: (id: 1 | 2, name: string) => void;
  addQuestion: (q: Question) => void;
  startGame: () => void;
  setBuzzerWinner: (teamId: 1 | 2) => void; // Ação para dizer quem apertou
  handleAnswer: (optionIndex: number) => void;
  resetGame: () => void;
};

export const useGameStore = create<GameState>((set, get) => ({
  screen: "setup",
  teams: {
    1: { id: 1, name: "Time 1", score: 0 },
    2: { id: 2, name: "Time 2", score: 0 },
  },
  questions: [],
  currentQuestionIndex: 0,
  waitingForBuzzer: true, // Começa esperando selecionar o time
  currentTeamId: 1,
  attemptsCount: 0,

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
      waitingForBuzzer: true, // Importante: começa travado
      attemptsCount: 0,
    });
  },

  setBuzzerWinner: (teamId) => {
    set({
      currentTeamId: teamId,
      waitingForBuzzer: false,
    });
  },

  handleAnswer: (optionIndex) => {
    const state = get();
    const question = state.questions[state.currentQuestionIndex];
    const isCorrect = optionIndex === question.correctIndex;

    // Regra Fixa: Base 10 pontos.
    // 1ª tentativa (0): 10 pontos
    // 2ª tentativa (1): 9 pontos
    // 3ª tentativa (2): 8 pontos
    const pointsToAward = 10 - state.attemptsCount;

    if (isCorrect) {
      // Acertou: Pontua e vai pra próxima
      set((prev) => ({
        teams: {
          ...prev.teams,
          [prev.currentTeamId]: {
            ...prev.teams[prev.currentTeamId],
            score: prev.teams[prev.currentTeamId].score + pointsToAward,
          },
        },
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        attemptsCount: 0,
        waitingForBuzzer: true, // Trava novamente para a próxima pergunta
      }));

      if (get().currentQuestionIndex >= get().questions.length) {
        set({ screen: "finished" });
      }
    } else {
      // Errou
      if (state.attemptsCount >= 2) {
        // Já erraram 3 vezes (0, 1, 2). Ninguém pontua.
        alert(
          `Ninguém acertou! A resposta era: ${
            question.options[question.correctIndex]
          }`
        );
        set((prev) => ({
          currentQuestionIndex: prev.currentQuestionIndex + 1,
          attemptsCount: 0,
          waitingForBuzzer: true, // Próxima pergunta
        }));

        if (get().currentQuestionIndex >= get().questions.length) {
          set({ screen: "finished" });
        }
      } else {
        // Errou, passa a vez automaticamente para o outro time
        alert("Errou! Passa a vez.");
        set((prev) => ({
          attemptsCount: prev.attemptsCount + 1,
          currentTeamId: prev.currentTeamId === 1 ? 2 : 1, // Troca automática
        }));
      }
    }
  },

  resetGame: () =>
    set({
      screen: "setup",
      currentQuestionIndex: 0,
      waitingForBuzzer: true,
    } as any),
}));
