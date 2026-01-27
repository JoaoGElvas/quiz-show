"use client";
import { useGameStore } from "@/store/useGameStore";
import styles from "./GameBoard.module.scss";
import clsx from "clsx";
import { Trophy, Clock, User } from "lucide-react";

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
    feedbackMessage,
    disabledOptions,
  } = useGameStore();

  const currentQ = questions[currentQuestionIndex];
  const currentPoints = 10 - attemptsCount;

  return (
    <div className={styles.board}>
      {/* FEEDBACK VISUAL FLUTUANTE */}
      {feedbackMessage && (
        <div
          className={clsx(
            styles.feedbackOverlay,
            feedbackMessage === "ACERTOU!"
              ? styles.feedbackCorrect
              : styles.feedbackWrong,
          )}
        >
          {feedbackMessage}
        </div>
      )}

      {/* Placar Superior */}
      <div className={styles.scoreBoard}>
        <div
          className={clsx(
            styles.teamCard,
            !waitingForBuzzer && currentTeamId === 1 && styles.active,
          )}
        >
          <div className={styles.teamInfo}>
            <span className={styles.label}>Time 01</span>
            <h3>{teams[1].name}</h3>
          </div>
          <div className={styles.scoreValue}>{teams[1].score}</div>
        </div>

        <div className={styles.gameStatus}>
          <Clock size={20} />
          <span>
            {currentQuestionIndex + 1} / {questions.length}
          </span>
        </div>

        <div
          className={clsx(
            styles.teamCard,
            !waitingForBuzzer && currentTeamId === 2 && styles.active,
          )}
        >
          <div className={styles.scoreValue}>{teams[2].score}</div>
          <div className={styles.teamInfo}>
            <span className={styles.label}>Time 02</span>
            <h3>{teams[2].name}</h3>
          </div>
        </div>
      </div>

      {/* Pergunta */}
      <div className={styles.questionSection}>
        <div className={styles.badgeWrapper}>
          <span className={styles.pointsBadge}>
            <Trophy size={14} /> Valendo {currentPoints} pts
          </span>
          {attemptsCount > 0 && (
            <span className={styles.attemptBadge}>
              Tentativa {attemptsCount + 1}
            </span>
          )}
        </div>
        <h1 className={styles.questionText}>{currentQ.text}</h1>
      </div>

      {/* ÁREA DE JOGO */}
      {waitingForBuzzer ? (
        <div className={styles.buzzerSection}>
          <h2>Quem apertou o sino?</h2>
          <div className={styles.buzzerButtons}>
            <button
              className={styles.buzzerBtn1}
              onClick={() => setBuzzerWinner(1)}
            >
              {teams[1].name}
            </button>
            <div className={styles.vsCircle}>VS</div>
            <button
              className={styles.buzzerBtn2}
              onClick={() => setBuzzerWinner(2)}
            >
              {teams[2].name}
            </button>
          </div>
        </div>
      ) : (
        <div className={styles.playZone}>
          <div className={styles.optionsGrid}>
            {currentQ.options.map((opt, i) => (
              <button
                key={i}
                className={styles.optionBtn}
                onClick={() => handleAnswer(i)}
                disabled={disabledOptions.includes(i)}
              >
                <span className={styles.optionLetter}>
                  {String.fromCharCode(65 + i)}
                </span>
                <span className={styles.optionText}>{opt}</span>
              </button>
            ))}
          </div>

          <div className={styles.turnIndicator}>
            <User size={18} />
            <span>
              Vez de responder: <strong>{teams[currentTeamId].name}</strong>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
