"use client";
import { useEffect } from "react";
import { useGameStore } from "@/store/useGameStore";
import styles from "./GameOver.module.scss";
import confetti from "canvas-confetti";
import { Trophy, Medal } from "lucide-react";

export default function GameOver() {
  const { teams } = useGameStore();

  // 1. Calculamos o vencedor imediatamente (sem useState)
  let winnerId: 1 | 2 | 0 = 0;
  if (teams[1].score > teams[2].score) winnerId = 1;
  else if (teams[2].score > teams[1].score) winnerId = 2;

  // 2. Soltamos confete apenas se o componente montou
  useEffect(() => {
    // EFEITO DE CONFETE
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#2563eb", "#10b981", "#fbbf24"],
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#2563eb", "#10b981", "#fbbf24"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }, []); // Array vazio = roda uma vez ao montar

  const handleRestart = () => {
    window.location.reload();
  };

  return (
    <div className={styles.container}>
      {winnerId !== 0 ? (
        <Trophy className={styles.trophyIcon} />
      ) : (
        <Medal className={styles.trophyIcon} />
      )}

      <h2 className={styles.title}>
        {winnerId === 0 ? "Que disputa acirrada!" : "Temos um campeão"}
      </h2>

      <div className={styles.winnerName}>
        {/* Verificação segura: Se for 0, escreve EMPATE, senão pega o nome do time */}
        {winnerId === 0 ? "EMPATE!" : teams[winnerId].name}
      </div>

      <div className={styles.scoreBoard}>
        <div>
          <strong>{teams[1].name}</strong>
          <span>{teams[1].score} pts</span>
        </div>
        <div style={{ width: "1px", background: "#cbd5e1" }}></div>
        <div>
          <strong>{teams[2].name}</strong>
          <span>{teams[2].score} pts</span>
        </div>
      </div>

      <button className={styles.restartBtn} onClick={handleRestart}>
        Novo Jogo
      </button>
    </div>
  );
}
