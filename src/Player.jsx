// src/Player.jsx
import React from "react";
import Card from "react-bootstrap/Card";

function Player({ name, team, nationality, number, age, image }) {
  return (
    <Card
      style={{
        width: "18rem",
        height: "24rem", // hauteur fixe pour bien séparer les 2 moitiés
        margin: "1rem",
        borderRadius: "15px",
        overflow: "hidden",
        boxShadow: "0 6px 12px rgba(0, 0, 0, 0.15)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        display: "flex",
        flexDirection: "column",
      }}
      className="text-center"
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.03)";
        e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.25)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "0 6px 12px rgba(0,0,0,0.15)";
      }}
    >
      {/* Image = moitié supérieure */}
      <div
        style={{
          flex: "1",
          height: "50%",
          width: "100%",
          overflow: "hidden",
        }}
      >
        <Card.Img
          variant="top"
          src={image}
          alt={name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover", // image occupe toute la moitié sans déformation
          }}
        />
      </div>

      {/* Texte = moitié inférieure */}
      <Card.Body
        style={{
          flex: "1",
          height: "50%",
          background: "linear-gradient(135deg, #f8f9fa, #e9ecef)",
          color: "#212529",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0.8rem",
        }}
      >
        <Card.Title
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: "600",
            fontSize: "1.2rem",
            color: "#007bff",
            marginBottom: "0.4rem",
          }}
        >
          {name}
        </Card.Title>
        <Card.Text
          style={{
            fontFamily: "'Roboto', sans-serif",
            fontSize: "0.9rem",
            lineHeight: "1.5",
            color: "#343a40",
          }}
        >
          <strong>Équipe :</strong> {team} <br />
          <strong>Nationalité :</strong> {nationality} <br />
          <strong>Numéro :</strong> {number} <br />
          <strong>Âge :</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

Player.defaultProps = {
  name: "Inconnu",
  team: "Non défini",
  nationality: "Inconnue",
  number: 0,
  age: "N/A",
  image: "https://via.placeholder.com/300x300?text=Joueur",
};

export default Player;
