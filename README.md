# Nesto

Connecting Compassion with Action. Citizens report a person in need (photo, AI-drafted description, automatic location); verified NGOs accept, dispatch and resolve; the citizen tracks the case.

## Demo mode (works immediately)
Open `index.html` on GitHub Pages. With no Firebase settings it runs in demo mode: placeholder NGOs, data stays in the browser.

## Live mode (shared between phones)
1. Create a project at https://console.firebase.google.com
2. Add a Web app and copy its config into `FBCFG` near the top of the script in `index.html`.
3. Authentication > Sign-in method: turn on Email/Password and Anonymous. Authentication > Settings > Authorized domains: add `YOUR-USERNAME.github.io`.
4. Firestore Database > Create database. Then open Rules and paste `firestore.rules`, and publish.
5. Make yourself admin: sign up in the app, then in Firestore open `users/<your uid>` and change `role` to `admin`.
6. NGOs sign up with an NGO account. In the Admin tab, check their registration documents and press Verify NGO. Only verified NGOs receive reports.

Optional: `worker.js` lets Claude describe photos. Set `AI_ENDPOINT` in `index.html`.
