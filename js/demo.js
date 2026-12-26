// Demo page: prepared questions over sample documents
let data;

function byId(id) {
  return document.getElementById(id);
}

// Create an HTML element with some text
function make(tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
}

function findDocument(name) {
  return data.documents.find((doc) => doc.name === name);
}

// Exact search: documents that contain every keyword as a whole word
function exactSearch(keywords) {
  return data.documents.filter((doc) => {
    const words = doc.text.toLowerCase().split(/[^a-z0-9]+/);
    return keywords.every((keyword) => words.includes(keyword.toLowerCase()));
  });
}

function showAnswer(item) {
  byId("question").textContent = item.question;
  byId("answer").textContent = item.answer;
  byId("source").textContent = item.source;
  byId("page").textContent = "Page " + item.page;

  // Split the passage to mark the key sentence
  const parts = findDocument(item.source).text.split(item.highlight);
  byId("passage").replaceChildren(parts[0], make("mark", item.highlight), parts[1]);
}

function showMap(item) {
  byId("map").src = "../assets/images/demo/" + item.map;
  byId("map").alt = item.alt;
}

function showComparison(item) {
  byId("words").replaceChildren(...item.keywords.map((word) => make("li", word)));

  const found = exactSearch(item.keywords);
  byId("count").textContent = found.length + (found.length === 1 ? " result" : " results");
  byId("exact").replaceChildren(...found.map((doc) => make("li", doc.name + ": " + doc.text)));

  byId("matches").replaceChildren(...item.matches.map((match) => {
    const row = make("li", "");
    const bar = make("div", "", "bar");
    const fill = make("span", "");
    fill.style.width = match.score + "%";
    bar.appendChild(fill);
    row.append(make("span", match.name), make("strong", match.score + "%"), bar);
    return row;
  }));
}

function selectQuestion(index) {
  const item = data.questions[index];
  const buttons = byId("questions").children;
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].setAttribute("aria-pressed", i === index);
  }
  showAnswer(item);
  showMap(item);
  showComparison(item);
}

// "#q2" in the address opens the second question
function selectFromAddress() {
  const index = Number(location.hash.replace("#q", "")) - 1;
  selectQuestion(data.questions[index] ? index : 0);
}

function start(json) {
  data = json;
  data.questions.forEach((item, index) => {
    const button = make("button", item.question);
    button.type = "button";
    button.addEventListener("click", () => {
      history.replaceState(null, "", "#q" + (index + 1));
      selectQuestion(index);
    });
    byId("questions").appendChild(button);
  });
  byId("status").hidden = true;
  byId("app").hidden = false;
  byId("compare").hidden = false;
  selectFromAddress();
  window.addEventListener("hashchange", selectFromAddress);
}

fetch("../data/demo-docs.json")
  .then((response) => {
    if (!response.ok) throw new Error(response.status);
    return response.json();
  })
  .then(start)
  .catch(() => {
    byId("status").textContent = "The demo could not load its documents. Please reload the page.";
  });
