import React from "react";

const MoviePoster = ({ src, alt }) => {
  return (
    <div style={{ marginBottom: "20px" }}>
      <img
        src={src}
        alt={alt}
        style={{
          width: "200px",
          borderRadius: "10px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
        }}
      />
    </div>
  );
};

const MovieDetails = ({ director, year, studio, description }) => {
  return (
    <div style={{ textAlign: "left", maxWidth: "400px", margin: "0 auto" }}>
      <p>
        <strong>Режисер:</strong> {director}
      </p>
      <p>
        <strong>Рік випуску:</strong> {year}
      </p>
      <p>
        <strong>Кіностудія:</strong> {studio}
      </p>
      <p style={{ marginTop: "10px", fontStyle: "italic" }}>"{description}"</p>
    </div>
  );
};

const MovieCard = (props) => {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "15px",
        padding: "20px",
        textAlign: "center",
        backgroundColor: "#f9f9f9",
        maxWidth: "500px",
        margin: "20px auto",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2 style={{ color: "#333" }}>{props.title}</h2>
      <MoviePoster src={props.posterUrl} alt={props.title} />
      <MovieDetails
        director={props.director}
        year={props.year}
        studio={props.studio}
        description={props.desc}
      />
    </div>
  );
};

export default function App() {
  const movieData = {
    title: "Інтерстеллар",
    director: "Крістофер Нолан",
    year: 2014,
    studio: "Paramount Pictures / Warner Bros.",
    posterUrl:
      "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg",
    desc: "Команда дослідників вирушає в найважливішу місію в історії людства, подорожуючи за межі нашої галактики.",
  };

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Моє улюблене кіно</h1>
      <MovieCard
        title={movieData.title}
        director={movieData.director}
        year={movieData.year}
        studio={movieData.studio}
        posterUrl={movieData.posterUrl}
        desc={movieData.desc}
      />
    </div>
  );
}
