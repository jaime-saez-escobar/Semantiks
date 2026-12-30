# Semantiks

Design Detailed Document of our Practical Work II for Fundamentals of Computer Engineering (Universidad Francisco de Vitoria).

- **Live website:** https://jaime-saez-escobar.github.io/Semantiks/
- **Repository:** https://github.com/jaime-saez-escobar/Semantiks
- **Team:** Jaime Sáez Escobar and Sofía Velilla Arana

Semantiks is a fictional startup. The partner companies are real, but there is no agreement with them. Customers, reviews and prices are invented.

## Contents

1. [Startup overview](#startup-overview)
2. [Product Design](#product-design)
3. [Role Assignment Criteria](#role-assignment-criteria)
4. [Navigation map](#navigation-map)
5. [Technologies Used](#technologies-used)
6. [Use of AI tools](#use-of-ai-tools)
7. [Partner Selection](#partner-selection)
8. [Description of Our Team Work](#description-of-our-team-work)
9. [Problems During the Development](#problems-during-the-development)
10. [Conclusions](#conclusions)

## Startup overview

Semantiks sells an AI search system for company databases. An employee asks a question in their own words and gets an answer, together with the document it came from. The system works next to the database that the company already has, so nothing has to be migrated.

## Product Design

### From Practical Work I to a product

Our Practical Work I was about embeddings: lists of numbers that represent the meaning of a text, so that texts with similar meanings end up close together. In that work we also saw how embeddings are used in retrieval-augmented generation (RAG), where a language model answers using passages found in a collection of documents. Semantiks turns that idea into something a company could buy.

### The problem

A traditional search looks for exact words. If an employee searches for "sick leave" and the document says "medical absence", the search finds nothing, even though the answer is there. People then ask a colleague or stop looking.

### The solution

We sell a complete RAG with three parts:

| Part | What it does |
|---|---|
| Embedding model | Turns each text into a vector that represents its meaning |
| Vector database | Stores the vectors and finds the closest ones to a question |
| LLM | Writes the answer using the passages that were found |

The value for the customer is in three points: there is no need to know the exact words, every answer shows its source so it can be checked, and the current database stays as it is.

### Business model

Some companies cannot let their data leave their servers, and others do not want to maintain any hardware. That is why there are two plans:

- **Product:** a one-time payment of €12,000. We install the system on the customer's servers and their team runs it.
- **Service:** a monthly price. We host the parts that the customer chooses: the embedding model (€90), the vector database (€120), the LLM (€290) or all three (€450).

### How it translates into the website

- **Home** gives the value proposition, an example of an answer, the benefits and sample reviews.
- **Product** explains the three parts, the steps of a question, the use cases and the plans.
- **Demo** shows the difference between a search by exact words and a search by meaning, with five prepared questions.
- **Blog** explains what an embedding is and tells a fictional case study.

The "How it works" diagram on the Product page was made with Excalidraw. The page uses `assets/images/how-it-works.svg`, and the editable file is `assets/docs/how-it-works.excalidraw`.

![The diagram open in Excalidraw](assets/images/how-it-works-excalidraw.webp)

## Role Assignment Criteria

We are two people and there are seven roles, so each of us has several. We used two criteria:

- **Interests.** Jaime was more interested in the technical side and in defining the product. Sofía was more interested in the vision of the company, communication and user experience.
- **Workload balance.** We divided the roles so that both of us had a similar amount of responsibility.

| Member | Roles | Areas |
|---|---|---|
| Jaime | CTO, CPO, CFO | How the system is built, what the product does, plans and prices |
| Sofía | CEO, CMO, COO, UX Lead | Vision, communication, legal texts and FAQ, user experience |

The roles tell who leads each area, but we both worked on the whole website.

## Navigation map

Every page has the same menu, so any section is one click away from any other. The personal pages are reached from Team and About. The footer links to the legal texts.

```mermaid
flowchart TD
    Home["Home<br/>index.html"]
    Home --> Product["Product<br/>product.html"]
    Home --> Demo["Demo<br/>demo.html"]
    Home --> About["About<br/>about.html"]
    Home --> Team["Team<br/>team.html"]
    Home --> Blog["Blog<br/>blog.html"]
    Home --> Partners["Partners<br/>partners.html"]
    Home --> Contact["Contact<br/>contact.html"]
    Home --> FAQ["FAQ and legal<br/>faq.html"]
    Team --> Jaime["Jaime<br/>team-jaime.html"]
    Team --> Sofia["Sofía<br/>team-sofia.html"]
    About --> Jaime
    About --> Sofia
    Error["Wrong address<br/>404.html"] -.-> Home
```

## Technologies Used

The website is static: there is no backend, no framework and no build step. GitHub Pages serves the files of the `main` branch as they are.

### Structure of the repository

```text
index.html      Home, in the root so GitHub Pages opens it by default
404.html        Error page for wrong addresses
public/         The other pages
css/            global.css for every page, plus one file for pages with their own blocks
js/             demo.js and contact.js
data/           demo-docs.json, the documents and questions of the demo
assets/images/  All the images
assets/docs/    Editable file of the diagram
```

### HTML

Each page has a `header` with the menu, a `main` with its content and a `footer`. The FAQ uses `<details>` and `<summary>`, which open and close without JavaScript. The page you are on is marked in the menu with `aria-current="page"`, and the CSS uses that same attribute to underline it.

### CSS

`css/global.css` is linked from all the pages. It defines the colours as variables (`--blue`, `--tint`, `--text`, `--muted`, `--line`) and the common blocks: sections, cards, columns and buttons. Changing a variable changes the whole website. The other stylesheets only contain what is specific to one page, for example `css/team.css` for the organisational chart.

The layout uses grid and flexbox. Below 800 px, a media query places the columns one under the other for mobile phones.

### JavaScript

- **`js/demo.js`** loads `data/demo-docs.json` with `fetch()` and creates a button for each question. When you choose one, it shows the answer, the source, the original passage and a map. The search by exact words is really calculated in the browser: it looks for documents that contain every keyword. The answers and the similarity percentages of Semantiks are prepared in advance, because a real model would need a server. The page says so.
- **`js/contact.js`** controls the form. The browser checks the required fields and the email format, and our code also rejects texts made only of spaces. When everything is valid, it shows a notification and empties the form. Nothing is sent or stored.

### Images

Diagrams, logos and illustrations are SVG, which stay sharp at any size and weigh very little. Photographs are compressed JPG files.

### Paths

Links are relative, so the website works both on a local server and in the `/Semantiks/` folder of GitHub Pages. The exception is `404.html`: GitHub shows it for any wrong address, also inside `public/`, where relative links would point to the wrong place. It uses `<base href="/Semantiks/">` to fix them.

### Run it locally

The demo needs a server, because browsers block `fetch()` on files opened directly:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

### What we learned

- **HTML:** a page with a clear structure is easier to style later, and some elements, such as `<details>`, already do things that we expected to need JavaScript for.
- **CSS:** variables and one global stylesheet save a lot of repeated work, and a page has to be checked on a small screen too.
- **JavaScript:** how to read a JSON file with `fetch()`, and that browser validation has gaps, such as accepting a text made only of spaces.
- **GitHub Pages:** the website lives inside a folder, so a path that works locally can fail once it is published.

## Use of AI tools

We used AI tools as support, mainly with the code and the design:

- **Polishing the code:** moving repeated styles to `global.css`, fixing the 404 page, adapting the pages to mobile phones and improving the checks of the form.
- **Polishing the design:** colours, spacing, alignment and the same visual style on every page.

They also helped us with the texts in English and with the final review of links, images and requirements.

We decided the product, the plans, the content and the visual style, and we changed or discarded the results that did not fit. The photographs of the team are real.

## Partner Selection

We looked for one company for each thing that a system like ours needs. We checked the information on their official websites.

| Partner | Part of Semantiks | Why we chose it |
|---|---|---|
| [Hugging Face](https://huggingface.co/) | Embedding model | It is where open embedding models are published, so we can compare them and choose one |
| [Qdrant](https://qdrant.tech/) | Vector database | It is open source and runs in the cloud or on the customer's servers, so it fits both plans |
| [Mistral AI](https://mistral.ai/) | LLM | Many of its models are open-weight, so a customer can run them without sending data outside |
| [OVHcloud](https://www.ovhcloud.com/en/) | Hosting | It is a European provider with GPU servers, for the parts that we host in the Service plan |
| [NVIDIA](https://www.nvidia.com/en-us/) | Hardware | Its GPUs make the embedding model and the LLM much faster |

Together they cover the whole path of a question, from the model to the machine it runs on.

## Description of Our Team Work

We built the website in stages:

1. **Structure (20 December).** Repository, folders, licence and GitHub Pages.
2. **Skeleton (23 and 24 December).** All the pages with the same menu and footer, the first `global.css` and the 404 page.
3. **Content (24 to 28 December).** Each page was filled in separately, first with plain text.
4. **Design (from 24 to 30 December).** We moved the pages one by one to the same visual style.
5. **Review (30 December).** Links, images, form, mobile view and requirements.

We used one branch for each task and a pull request to join it to `main`. This let us work at the same time without breaking the published website, and the history shows what changed in each step.

| Member | Main work |
|---|---|
| Jaime | Repository and GitHub Pages, Home, Product, Demo, Blog, Partners, his personal page and the common design |
| Sofía | Skeleton of all the pages, 404 page, first `global.css`, About, FAQ and legal texts, organisational chart, contact form and her personal page |

## Problems During the Development

- **Pages that showed their own code.** The first 12 HTML files had been saved as rich text, so the browser displayed the code instead of the page. We kept only the original HTML in each file (pull request #7).
- **Two people on the same page.** Sometimes one of us was changing the design of a page while the other was adding content to it, for example in About. We solved it with separate branches, and by bringing in the latest version of `main` before joining our changes.
- **Pages with different styles.** Each page was born with its own colours and spacing. We moved the common parts to `global.css` and adapted the pages one by one. The last ones were the personal pages and Team.
- **Polishing the look of the website.** This is where we got stuck the most. The content was ready, but the pages looked plain or unbalanced, and it was hard to say why. We worked page by page: we tried several versions of the images and the layout, looked at them in the browser and discarded the ones that did not convince us. Removing things, such as repeated texts and titles, often helped more than adding them.

## Conclusions

- **The product.** Embeddings were a theoretical topic in Practical Work I. Thinking about who would pay for them made us focus on a specific problem: finding information when you do not know the exact words. It also showed us that where the data is stored matters to a company as much as the quality of the search.
- **The technology.** A static website is enough to present a product and even to show an interactive demo. Its limit is also clear: a real version of Semantiks would need a server to run the models.
- **The team work.** Small branches and pull requests made it possible to work in parallel. If we started again, we would agree on the common styles before writing the pages, because adapting them later took extra work.
