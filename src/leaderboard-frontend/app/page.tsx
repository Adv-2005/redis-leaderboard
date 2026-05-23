"use client";

import { useEffect, useState } from "react";
import { io } from "socket.io-client";

type Player = {
  playerId: string;
  score: number;
};

export default function Home() {

  const [leaderboard, setLeaderboard] =
    useState<Player[]>([]);

  useEffect(() => {

    const socket = io("http://localhost:4000");

    socket.on("connect", () => {
      console.log("Connected:", socket.id);
    });

    socket.on(
      "leaderboard-update",
      (data: Player[]) => {

        console.log(data);

        setLeaderboard(data);
      }
    );

    return () => {
      socket.disconnect();
    };

  }, []);

  return (
    <main className="min-h-screen p-10">

      <h1 className="text-4xl font-bold mb-8">
        Live Leaderboard
      </h1>

      <div className="space-y-4">

        {leaderboard.map((player, index) => (

          <div
            key={player.playerId}
            className="
              border
              rounded-xl
              p-4
              shadow
            "
          >
            <h2 className="text-2xl font-semibold">
              #{index + 1}
            </h2>

            <p>
              Player: {player.playerId}
            </p>

            <p>
              Score: {player.score}
            </p>

          </div>
        ))}

      </div>

    </main>
  );
}