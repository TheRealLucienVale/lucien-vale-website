
const params = new URLSearchParams(window.location.search);
const poemId = params.get("id");

const poem = poems[poemId];

const titleElement = document.getElementById("poem-title");
const contentElement = document.getElementById("poem-content");

if (!poem) {
  titleElement.textContent = "Poem Not Found";
  contentElement.textContent =
    "This poem could not be located in the archive.";
} else {
  document.title = poem.title + " | Lucien Vale";
  titleElement.textContent = poem.title;

  if (!poem.stanzas || poem.stanzas.length === 0) {
    contentElement.textContent =
      "This poem is being prepared for publication.";
  } else {
    poem.stanzas.forEach(stanza => {
      if (stanza.length !== 4) {
        console.error("Every stanza must contain exactly four lines.");
        return;
      }

      const stanzaElement = document.createElement("p");
      stanzaElement.className = "poem-stanza";

      stanza.forEach(line => {
        const lineElement = document.createElement("span");
        lineElement.className = "poem-line";
        lineElement.textContent = line;
        stanzaElement.appendChild(lineElement);
      });

      contentElement.appendChild(stanzaElement);
    });
  }
}
