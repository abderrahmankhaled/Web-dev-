let movies = [];

const nInput = document.getElementById("name");
const rInput = document.getElementById("review");
const sInput = document.getElementById("stars");
const list = document.getElementById("movies");

function render() {
  list.innerHTML = movies
    .map(
      (m) => `
      <div style="background: white; border: 3px dashed red; width: 350px; margin: 10px auto; padding: 10px;">
        <h3>${m.n} ${"⭐".repeat(m.s)}</h3>
        <p><b>Review:</b> ${m.r}</p>
        <button onclick="movies = movies.filter((x) => x.id !== ${m.id}); render();">
          Delete This
        </button>
      </div>
    `
    )
    .join("");
}

function add() {
  const n = nInput.value;
  const r = rInput.value;
  const s = Number(sInput.value);

  if (!n || !r) return alert("bruh fill it out!");

  movies.push({ id: Math.random(), n, r, s });
  nInput.value = "";
  rInput.value = "";
  sInput.value = 5;

  render();
}