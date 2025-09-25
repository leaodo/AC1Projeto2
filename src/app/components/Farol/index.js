import React, { useState, useEffect, useRef } from "react";

export default function FastClickGame() {
  const [status, setStatus] = useState("waiting"); // waiting | ready | go
  const [winner, setWinner] = useState(null);
  const [scores, setScores] = useState({ player1: 0, player2: 0 });
  const timeoutRef = useRef(null);

  // Inicia a rodada
  const startRound = () => {
    setWinner(null);
    setStatus("ready"); // luzes acendendo
    // Tempo aleatório para aparecer GO
    const randomDelay = 2000 + Math.random() * 3000;
    timeoutRef.current = setTimeout(() => {
      setStatus("go");
    }, randomDelay);
  };

  // Quando componente monta, inicia a 1ª rodada
  useEffect(() => {
    startRound();
    return () => clearTimeout(timeoutRef.current);
  }, []);

  // Função de clique do jogador
  const handleClick = (player) => {
    if (status === "go" && !winner) {
      setWinner(player);
      setScores((prev) => ({
        ...prev,
        [player]: prev[player] + 1,
      }));
      // começa nova rodada depois de 1,5s
      setTimeout(startRound, 1500);
    }
  };

  return (
    <div style={styles.container}>
      <h1>Quem clica mais rápido!</h1>

      {/* Mostrando status */}
      {status === "waiting" && <h2>Esperando...</h2>}
      {status === "ready" && <h2>🔴🟡🟢 Luzes acendendo...</h2>}
      {status === "go" && <h2 style={{ color: "green" }}>GO!</h2>}

      {/* Vencedor */}
      {winner && <h3>🎉 {winner === "player1" ? "Jogador 1" : "Jogador 2"} venceu a rodada!</h3>}

      <div style={styles.buttons}>
        <button
          style={{ ...styles.button, backgroundColor: "#3498db" }}
          onClick={() => handleClick("player1")}
          disabled={status !== "go"}
        >
          Jogador 1
        </button>
        <button
          style={{ ...styles.button, backgroundColor: "#e74c3c" }}
          onClick={() => handleClick("player2")}
          disabled={status !== "go"}
        >
          Jogador 2
        </button>
      </div>

      {/* Placar */}
      <div style={styles.scoreboard}>
        <h3>Placar</h3>
        <p>Jogador 1: {scores.player1}</p>
        <p>Jogador 2: {scores.player2}</p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
  },
  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "20px",
  },
  button: {
    fontSize: "20px",
    padding: "20px 40px",
    cursor: "pointer",
    border: "none",
    borderRadius: "12px",
    color: "white",
  },
  scoreboard: {
    marginTop: "30px",
    fontSize: "18px",
  },
};
