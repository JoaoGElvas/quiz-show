"use client";
import { useGameStore } from "@/store/useGameStore";
import styles from "./GameBoard.module.scss";
import clsx from "clsx";

export default function GameBoard() {
  const {
    teams,
    currentTeamId,
    questions,
    currentQuestionIndex,
    handleAnswer,
    attemptsCount,
    waitingForBuzzer,
    setBuzzerWinner,
  } = useGameStore();

  const currentQ = questions[currentQuestionIndex];
  // Valor atual: 10 menos o número de erros tentados
  const currentPoints = 10 - attemptsCount;

  return (
    <div className={styles.board}>
      {/* Placar */}
      <div className={styles.scoreBoard}>
        <div
          className={clsx(
            styles.teamCard,
            !waitingForBuzzer && currentTeamId === 1 && styles.active
          )}
        >
          <h3>{teams[1].name}</h3>
          <p>{teams[1].score}</p>
        </div>

        <div
          className={clsx(
            styles.teamCard,
            !waitingForBuzzer && currentTeamId === 2 && styles.active
          )}
        >
          <h3>{teams[2].name}</h3>
          <p>{teams[2].score}</p>
        </div>
      </div>

      {/* Pergunta */}
      <div className={styles.questionCard}>
        <span className={styles.valendo}>
          Valendo {currentPoints} pontos
          {attemptsCount > 0 && ` • Tentativa ${attemptsCount + 1}`}
        </span>
        <h1>{currentQ.text}</h1>
      </div>

      {/* ÁREA DE DECISÃO: SINO ou RESPOSTA */}
      {waitingForBuzzer ? (
        <div
          style={{
            textAlign: "center",
            padding: "2rem",
            background: "#e2e8f0",
            borderRadius: "12px",
          }}
        >
          <h2 style={{ marginTop: 0, color: "#475569" }}>
            Quem apertou o sino?
          </h2>
          <div
            style={{ display: "flex", gap: "1rem", justifyContent: "center" }}
          >
            <button
              onClick={() => setBuzzerWinner(1)}
              style={{
                padding: "1rem 2rem",
                background: "#2563eb",
                color: "white",
                borderRadius: "8px",
                fontSize: "1.2rem",
              }}
            >
              {teams[1].name}
            </button>
            <button
              onClick={() => setBuzzerWinner(2)}
              style={{
                padding: "1rem 2rem",
                background: "#ef4444",
                color: "white",
                borderRadius: "8px",
                fontSize: "1.2rem",
              }}
            >
              {teams[2].name}
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className={styles.optionsGrid}>
            {currentQ.options.map((opt, i) => (
              <button
                key={i}
                className={styles.optionBtn}
                onClick={() => handleAnswer(i)}
              >
                <span>{String.fromCharCode(65 + i)}</span> {opt}
              </button>
            ))}
          </div>
          <div
            style={{ marginTop: "20px", color: "#64748b", fontSize: "1.2rem" }}
          >
            Vez de:{" "}
            <strong
              style={{ color: currentTeamId === 1 ? "#2563eb" : "#ef4444" }}
            >
              {teams[currentTeamId].name}
            </strong>{" "}
            responder!
          </div>
        </>
      )}
    </div>
  );
}
