# Jalixon Quiz

A lightweight, responsive multiple-choice quiz built with **HTML5, CSS3 and vanilla JavaScript**. The project keeps its original three-screen structure (start, quiz and result) and adds a consistent Jalixon identity, a support modal and a WhatsApp feedback link.

## Features

- Start, quiz and result screens.
- Twenty multiple-choice questions stored in a JavaScript array.
- One point per correct answer, with the correct option revealed after each attempt.
- Progress indicator, live score and percentage-based result feedback.
- Restart without reloading the page.
- Optional “Buy me a coffee” dialog with OPay and Zenith Bank details.
- Copy-to-clipboard buttons for account numbers, with a fallback for browsers where the Clipboard API is unavailable.
- WhatsApp feedback link with a pre-filled, editable message.
- Responsive layout, visible keyboard focus, accessible dialog labels and reduced-motion support.
- No framework, package installation, build process, backend or external runtime dependency.

## Project structure

```text
Quiz-Game/
├── index.html     # Page structure and accessible interface elements
├── styles.css     # Design tokens, layout, components and responsive styles
├── script.js      # Question data, quiz state, interactions and modal behaviour
└── README.md      # Setup, feature and deployment documentation
```

## Run locally

1. Download or clone this project.
2. Keep `index.html`, `styles.css`, `script.js` and `README.md` in the same folder.
3. Open `index.html` in a modern browser.

For a local development server, you can use the VS Code **Live Server** extension. No `npm install` or compilation is required.

## Customise the questions

Open `script.js` and edit the `quizQuestions` array near the top. Each question follows this structure:

```js
{
  question: "Your question goes here",
  answers: [
    { text: "First option", correct: false },
    { text: "Correct option", correct: true },
    { text: "Third option", correct: false },
    { text: "Fourth option", correct: false }
  ]
}
```

Each question should have one correct answer. The interface calculates the total number of questions automatically from the array.

## Update contact and support details

- **WhatsApp:** update the `wa.me` phone number in `index.html` and the `feedbackLink.href` assignment in `script.js`. Use the international format without `+`, spaces or leading zero. For Nigeria, `234` replaces the first `0`.
- **Support accounts:** update the account numbers and account name in the support modal in `index.html`. Also update each matching `data-copy` value so the Copy button copies the displayed number.
- **Brand:** update the Jalixon text and page metadata in `index.html` if you rename the project.
- **Colours:** edit the CSS custom properties in the `:root` block at the top of `styles.css`. The main palette uses deep navy, teal and a restrained gold accent.

## Hosting

This is a static website and can be hosted on GitHub Pages, Netlify, Cloudflare Pages or any standard web host.

1. Upload the contents of this folder to your hosting provider or push them to a Git repository.
2. Set the publish/root directory to the folder containing `index.html` (or the repository root if these files are at its root).
3. No build command is needed. Leave the build command and output directory empty when the host allows it.
4. Test the deployed site on desktop and mobile, including the WhatsApp link, support modal and account-number copy buttons.

HTTPS is recommended and enables the modern Clipboard API. A fallback is included for browsers where that API is unavailable.

## Important production notes

- The support details are intentionally displayed only after a visitor selects **Buy me a coffee**; the modal does not interrupt the quiz or appear automatically.
- Confirm that the displayed account name and account numbers are correct and that you are comfortable publishing them before deploying publicly.
- The quiz currently runs entirely in the visitor's browser. Scores are not saved, synchronised, verified or sent to a server. Do not treat client-side scores as secure competition results or use this version for prizes without a trusted backend and server-side validation.
- WhatsApp feedback opens an external WhatsApp page/app. Visitors must choose to send the pre-filled message themselves.
- This project does not collect analytics or personal information.

## Learning notes

The original learning-friendly approach is retained: semantic HTML defines the screens, CSS handles presentation, and JavaScript controls the quiz state and DOM updates. The code uses straightforward functions, arrays, event listeners and DOM methods rather than introducing a framework or build tooling.

## Licence

No licence has been specified. Add a `LICENSE` file before granting others explicit reuse or redistribution rights.
