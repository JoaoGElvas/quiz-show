"use client";
import { useState } from "react";
import { useGameStore } from "@/store/useGameStore";
import styles from "./AdminPanel.module.scss";
import { Plus, Play, Users, BookOpen } from "lucide-react";

export default function AdminPanel() {
  const { teams, setTeamName, addQuestion, startGame, questions } =
    useGameStore();

  const [qText, setQText] = useState("");
  const [opts, setOpts] = useState(["", "", "", ""]);
  const [correct, setCorrect] = useState(0);

  const handleAdd = () => {
    if (!qText || opts.some((o) => !o))
      return alert("Preencha todos os campos da pergunta");
    addQuestion({
      id: crypto.randomUUID(),
      text: qText,
      options: opts,
      correctIndex: Number(correct),
    });
    setQText("");
    setOpts(["", "", "", ""]);
    setCorrect(0);
  };

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <header className={styles.header}>
          <h1 className={styles.mainTitle}>Configuração do Jogo</h1>
          <p className={styles.subtitle}>
            Prepare as equipes e o banco de questões
          </p>
        </header>

        {/* Seção de Equipes */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <Users size={20} />
            <h2>Equipes</h2>
          </div>
          <div className={styles.teamsGrid}>
            <div className={styles.formGroup}>
              <label>Nome Time 1</label>
              <input
                value={teams[1].name}
                onChange={(e) => setTeamName(1, e.target.value)}
                placeholder="Ex: Alphas"
              />
            </div>
            <div className={styles.formGroup}>
              <label>Nome Time 2</label>
              <input
                value={teams[2].name}
                onChange={(e) => setTeamName(2, e.target.value)}
                placeholder="Ex: Betas"
              />
            </div>
          </div>
        </section>

        {/* Seção de Perguntas */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <BookOpen size={20} />
            <h2>Questões ({questions.length})</h2>
          </div>

          <div className={styles.questionForm}>
            <div className={styles.formGroup}>
              <label>Enunciado da Pergunta</label>
              <input
                className={styles.mainInput}
                value={qText}
                onChange={(e) => setQText(e.target.value)}
                placeholder="Digite aqui sua pergunta..."
              />
            </div>

            <div className={styles.optionsGrid}>
              {opts.map((opt, i) => (
                <div key={i} className={styles.formGroup}>
                  <label>Opção {String.fromCharCode(65 + i)}</label>
                  <input
                    value={opt}
                    onChange={(e) => {
                      const newOpts = [...opts];
                      newOpts[i] = e.target.value;
                      setOpts(newOpts);
                    }}
                  />
                </div>
              ))}
            </div>

            <div className={styles.formGroup}>
              <label>Qual é a alternativa correta?</label>
              <select
                value={correct}
                onChange={(e) => setCorrect(Number(e.target.value))}
              >
                {opts.map((_, i) => (
                  <option key={i} value={i}>
                    Opção {String.fromCharCode(65 + i)}
                  </option>
                ))}
              </select>
            </div>

            <button className={styles.addBtn} onClick={handleAdd}>
              <Plus size={18} />
              Salvar Pergunta
            </button>
          </div>
        </section>

        <footer className={styles.actions}>
          <button className={styles.playBtn} onClick={startGame}>
            <Play size={20} fill="currentColor" />
            INICIAR PARTIDA
          </button>
        </footer>
      </div>
    </div>
  );
}
