"use client";
import { useEffect } from "react";
import { useGameStore } from "@/store/useGameStore";
import styles from "./GameOver.module.scss";
import confetti from "canvas-confetti";
import { Trophy, Medal, RotateCcw } from "lucide-react";

export default function GameOver() {
  const { teams } = useGameStore();

  let winnerId: 1 | 2 | 0 = 0;
  if (teams[1].score > teams[2].score) winnerId = 1;
  else if (teams[2].score > teams[1].score) winnerId = 2;

  useEffect(() => {
    try {
      const duration = 4 * 1000;
      const end = Date.now() + duration;

      const frame = () => {
        // Confetes usando sua paleta: Teal e Coral
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.6 },
          colors: ["#a1c1be", "#e2725b", "#59554e"],
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.6 },
          colors: ["#a1c1be", "#e2725b", "#59554e"],
        });

        if (Date.now() < end) requestAnimationFrame(frame);
      };
      frame();
    } catch (e) {
      console.warn(e);
    }
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <div className={styles.iconContainer}>
          {winnerId !== 0 ? (
            <Trophy className={styles.trophyIcon} />
          ) : (
            <Medal className={styles.trophyIcon} />
          )}
        </div>

        <h2 className={styles.topTitle}>
          {winnerId === 0 ? "GRANDE EMPATE!" : "VITÓRIA MERECIDA"}
        </h2>

        <h1 className={styles.winnerName}>
          {winnerId === 0 ? "Fim de Jogo" : teams[winnerId].name}
        </h1>

        <div className={styles.finalScore}>
          <div className={styles.teamResult}>
            <span className={styles.teamLabel}>{teams[1].name}</span>
            <span className={styles.points}>{teams[1].score} pts</span>
          </div>
          <div className={styles.divider}></div>
          <div className={styles.teamResult}>
            <span className={styles.teamLabel}>{teams[2].name}</span>
            <span className={styles.points}>{teams[2].score} pts</span>
          </div>
        </div>

        <button
          className={styles.restartBtn}
          onClick={() => window.location.reload()}
        >
          <RotateCcw size={20} />
          Jogar Novamente
        </button>
      </div>
    </div>
  );
}
