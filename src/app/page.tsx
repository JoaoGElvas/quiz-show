"use client";
import { useGameStore } from "@/store/useGameStore";
import HomeMenu from "@/components/Home/HomeMenu"; // Importe o novo componente
import AdminPanel from "@/components/Admin/AdminPanel";
import GameBoard from "@/components/Game/GameBoard";
import GameOver from "@/components/Game/GameOver";

export default function Home() {
  const screen = useGameStore((state) => state.screen);

  return (
    <main>
      {screen === "home" && <HomeMenu />}

      {screen === "setup" && <AdminPanel />}

      {screen === "playing" && <GameBoard />}

      {screen === "finished" && <GameOver />}
    </main>
  );
}
