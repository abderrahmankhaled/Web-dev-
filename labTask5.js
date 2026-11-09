import React, { useState } from "react";

export default function MoviesApp() {
  const [movies, setMovies] = useState([]),
    [n, setN] = useState(""),
    [r, setR] = useState(""),
    [s, setS] = useState(5);

  const add = () => {
    if (!n || !r) return alert("bruh fill it out!");
    setMovies([...movies, { id: Math.random(), n, r, s }]);
    setN("");
    setR("");
    setS(5);
  };

  return (
    <div
      style={{
        background: "lightcyan",
        fontFamily: "Comic Sans MS",
        textAlign: "center",
        padding: 20,
      }}
    >
      <h1>🎬 Movies fr fr 🎬</h1>

      <div
        style={{
          background: "yellow",
          border: "5px solid black",
          width: 350,
          margin: "auto",
          padding: 20,
        }}
      >
        Name: <input value={n} onChange={(e) => setN(e.target.value)} />
        <br />
        <br />
        Review: <input value={r} onChange={(e) => setR(e.target.value)} />
        <br />
        <br />
        Stars:{" "}
        <input
          type="number"
          min="1"
          max="5"
          value={s}
          onChange={(e) => setS(e.target.value)}
        />
        <br />
        <br />
        <button onClick={add} style={{ background: "blue", color: "white" }}>
          ADD MOVIE
        </button>
      </div>

      {movies.map((m) => (
        <div
          key={m.id}
          style={{
            background: "white",
            border: "3px dashed red",
            width: 350,
            margin: "10px auto",
            padding: 10,
          }}
        >
          <h3>
            {m.n} {"⭐".repeat(m.s)}
          </h3>
          <p>
            <b>Review:</b> {m.r}
          </p>
          {/* Deleted the extra function and just put the filter logic right in the button */}
          <button
            onClick={() => setMovies(movies.filter((x) => x.id !== m.id))}
          >
            Delete This
          </button>
        </div>
      ))}
    </div>
  );
}
