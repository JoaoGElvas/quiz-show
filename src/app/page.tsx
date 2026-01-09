"use client";
import { useGameStore } from "@/store/useGameStore";
import AdminPanel from "@/components/Admin/AdminPanel";
import GameBoard from "@/components/Game/GameBoard";
import GameOver from "@/components/Game/GameOver"; // <--- Importe o novo componente

export default function Home() {
  const screen = useGameStore((state) => state.screen);

  return (
    <main style={{ minHeight: "100vh", padding: "2rem" }}>
      {screen === "setup" && <AdminPanel />}

      {screen === "playing" && <GameBoard />}

      {screen === "finished" && <GameOver />}
    </main>
  );
}
