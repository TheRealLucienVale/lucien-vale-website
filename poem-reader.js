/*
  Lucien Vale — Poem Reader

  Each stanza must contain exactly four lines.
  Supports plain text and safe inline bold/italic emphasis.
*/

(function () {
  "use strict";

  const titleElement = document.getElementById("poem-title");
  const bodyElement = document.getElementById("poem-body");
  const categoryElement = document.getElementById("poem-category");
  const backLink = document.getElementById("poem-back");

  if (!titleElement || !bodyElement) {
    console.error("Poem reader: required page elements were not found.");
    return;
  }

  const poemId = new URLSearchParams(window.location.search).get("id");
  const poem = window.poems && poemId ? window.poems[poemId] : null;

  function showMessage(title, message) {
    titleElement.textContent = title;
    bodyElement.textContent = message;

    if (categoryElement) {
      categoryElement.textContent = "";
    }

    document.title = title + " | Lucien Vale";
  }

  if (!poem) {
    showMessage(
      "Poem Not Found",
      "This poem could not be found. Please return to the poetry archive."
    );
    return;
  }

  if (!Array.isArray(poem.stanzas) || poem.stanzas.length === 0) {
    showMessage(
      poem.title,
      "This poem is being prepared for publication."
    );
    return;
  }

  const invalidStanza = poem.stanzas.find(
    stanza => !Array.isArray(stanza) || stanza.length !== 4
  );

  if (invalidStanza) {
    showMessage(
      "Poem Formatting Error",
      "This poem contains a stanza that does not have exactly four lines."
    );

    console.error(
      "Every stanza must contain exactly four lines:",
      poemId
    );

    return;
  }

  titleElement.textContent = poem.title;
  document.title = poem.title + " | Lucien Vale";

  if (categoryElement) {
    categoryElement.textContent = poem.category || "POETRY";
  }

  bodyElement.replaceChildren();

  poem.stanzas.forEach(stanza => {
    const stanzaElement = document.createElement("p");
    stanzaElement.className = "poem-stanza";

    stanza.forEach((line, lineIndex) => {
      if (typeof line === "string") {
        stanzaElement.appendChild(
          document.createTextNode(line)
        );
      } else {
        const emphasisElement = document.createElement(
          line.emphasis === "italic"
            ? "em"
            : line.emphasis === "bold"
              ? "strong"
              : "span"
        );

        emphasisElement.textContent = line.text || "";
        stanzaElement.appendChild(emphasisElement);
      }

      if (lineIndex < stanza.length - 1) {
        stanzaElement.appendChild(
          document.createElement("br")
        );
      }
    });

    bodyElement.appendChild(stanzaElement);
  });

  if (backLink) {
    backLink.href = "poetry.html";
  }
})();
