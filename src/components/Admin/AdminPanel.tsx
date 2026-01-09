"use client";
import { useState } from "react";
import { useGameStore } from "@/store/useGameStore";
import styles from "./AdminPanel.module.scss";

export default function AdminPanel() {
  const { teams, setTeamName, addQuestion, startGame, questions } =
    useGameStore();

  const [qText, setQText] = useState("");
  const [opts, setOpts] = useState(["", "", "", ""]);
  const [correct, setCorrect] = useState(0);

  const handleAdd = () => {
    if (!qText || opts.some((o) => !o)) return alert("Preencha tudo");
    addQuestion({
      id: crypto.randomUUID(),
      text: qText,
      options: opts,
      correctIndex: Number(correct),
      // points removido, lógica interna cuida disso
    });
    setQText("");
    setOpts(["", "", "", ""]);
    setCorrect(0);
  };

  return (
    <div className={styles.container}>
      <h2>Configuração do Jogo</h2>

      <div className={styles.teamsGrid}>
        <div className={styles.formGroup}>
          <label>Nome Time 1</label>
          <input
            value={teams[1].name}
            onChange={(e) => setTeamName(1, e.target.value)}
          />
        </div>
        <div className={styles.formGroup}>
          <label>Nome Time 2</label>
          <input
            value={teams[2].name}
            onChange={(e) => setTeamName(2, e.target.value)}
          />
        </div>
      </div>

      <hr
        style={{
          margin: "20px 0",
          border: "0",
          borderTop: "1px solid #e2e8f0",
        }}
      />

      <h3>Adicionar Pergunta ({questions.length} cadastradas)</h3>
      <div className={styles.formGroup}>
        <label>Pergunta (Sempre valerá 10 pts)</label>
        <input
          value={qText}
          onChange={(e) => setQText(e.target.value)}
          placeholder="Ex: Qual a capital..."
        />
      </div>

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

      <div className={styles.formGroup}>
        <label>Resposta Correta</label>
        <select
          value={correct}
          onChange={(e) => setCorrect(Number(e.target.value))}
          style={{ width: "100%" }}
        >
          {opts.map((_, i) => (
            <option key={i} value={i}>
              {String.fromCharCode(65 + i)}
            </option>
          ))}
        </select>
      </div>

      <button
        onClick={handleAdd}
        style={{ marginBottom: "1rem", width: "100%", padding: "10px" }}
      >
        Salvar Pergunta
      </button>

      <button className={styles.playBtn} onClick={startGame}>
        JOGAR AGORA
      </button>
    </div>
  );
}
