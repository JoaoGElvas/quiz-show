"use client";
import { useGameStore } from "@/store/useGameStore";
import styles from "./HomeMenu.module.scss";
import { Play } from "lucide-react";

export default function HomeMenu() {
  const { startQuickGame, goToSetup } = useGameStore();

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.logo}>QUIZ SHOW</div>
        <button className={styles.signUpBtn}>Sign Up</button>
      </header>

      <main className={styles.content}>
        <div className={styles.heroText}>
          <h1 className={styles.title}>QUIZ SHOW</h1>
          <p className={styles.tagline}>
            Transformando fatos em diversão e curiosidade em vitória.
          </p>

          <div className={styles.buttonGroup}>
            <button className={styles.secondaryBtn} onClick={goToSetup}>
              Jogo Personalizado
            </button>
            <button className={styles.primaryBtn} onClick={startQuickGame}>
              <Play size={20} fill="currentColor" />
              Jogo Rápido
            </button>
          </div>
        </div>

        <div className={styles.visualSide}>
          <div className={styles.imageContainer}>
            {/* A FORMA COLORIDA NO FUNDO */}
            <div className={styles.abstractShape} />

            {/* IMAGEM QUE FICA DENTRO (CORTADA) */}
            <img
              src="/images/Home2.png"
              alt=""
              className={styles.imageInside}
            />

            {/* IMAGEM QUE SAI PARA FORA (O TOPO) */}
            <img
              src="/images/Home2.png"
              alt=""
              className={styles.imageOutside}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
