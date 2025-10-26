// src/PlayersList.jsx
import React from "react";
import Player from "./Player";
import players from "./players";
import { Container, Row } from "react-bootstrap";

function PlayersList() {
  return (
    <Container
      fluid
      style={{
        background: "linear-gradient(135deg, #74b9ff, #a29bfe)",
        minHeight: "100vh",
        paddingTop: "40px",
        paddingBottom: "40px",
      }}
    >
      <h1
        className="text-center mb-5"
        style={{
          fontFamily: "'Poppins', sans-serif",
          color: "white",
          fontWeight: "700",
          letterSpacing: "1px",
          textShadow: "2px 2px 6px rgba(0,0,0,0.3)",
        }}
      >
        ⭐ Liste des Joueurs ⭐
      </h1>

      <Row className="d-flex justify-content-center flex-wrap">
        {players.map((player, index) => (
          <Player key={index} {...player} />
        ))}
      </Row>
    </Container>
  );
}

export default PlayersList;
