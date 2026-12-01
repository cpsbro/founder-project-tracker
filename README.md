# Founder Project Tracker

A personal static dashboard for H-WebOps, OptiWeb, SkillLinked and LoverBook. No npm dependencies or hosted backend. The project names and provisional descriptions are public source code; edit them before publishing if you want to keep these concepts private. Actual progress data is encrypted before saving to a separate private GitHub repository.

## Setup
1. Create a PUBLIC repository named `founder-project-tracker` (empty) and a PRIVATE repository named `founder-project-tracker-data` (initialize with README to create its default branch). Do not enable Pages on the data repository.
2. Push these source files to the public repository's main branch. In Settings > Pages, choose Deploy from a branch, main, /(root), then Save.
3. In GitHub Settings > Developer settings > Personal access tokens > Fine-grained tokens, generate a token restricted to ONLY the private data repository with Contents: Read and write. Set an expiry. Never put credentials into source or environment variables used by a frontend.
4. Visit your HTTPS Pages site. In Encrypted GitHub storage, enter the owner, data repo, token and a strong unique encryption passphrase (12+ characters; longer is better). Connect & load. Edit the records, add daily progress entries if desired, and click Save to GitHub. The app creates `data/projects.encrypted.json` on the default branch automatically. Refresh and reconnect to confirm persistence.
5. Token and passphrase are held in memory, not localStorage. Keep the passphrase separately in a password manager; losing it makes recovery impractical. Token expiry requires a new token, not a new passphrase. Use one editing tab at a time. On conflict, download an encrypted backup before reloading and manually reconciling edits. A downloaded encrypted backup can be restored manually via the private repository file path; this overwrites current data, so retain a copy first.

## Local development
From this folder run `python -m http.server 8080` (Windows: `py -m http.server 8080`) then open http://localhost:8080. Do not open index.html directly with file://. Localhost or HTTPS required for Web Crypto. Optional tests: Node 22+ and `npm test` (no install needed).

## Security and limitations
AES-256-GCM with random salt/IV and PBKDF2-SHA256 (600,000 iterations), browser-side encryption; a repository-scoped token still has read/write access to the entire selected repository. Use only your trusted site/browser, not shared or compromised devices. A public Pages site is not a private login portal. Do not store credentials, customer secrets, real dating user data, or sensitive financial records in this tracker. Encrypted data is committed to Git history; deleting the current file does not erase history. No autosave, shared-user access, or offline persistence. Progress percentages are manually estimated. History retains the latest 250 entries; displays 30. Keep records small. JavaScript syntax, crypto and mocked API tests run locally; live GitHub integration and browser end-to-end testing have not been verified.
