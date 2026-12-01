# b2alpha

Landing site for b2alpha: personal outbound email, sent from your own Gmail.

Pages: `/` (product, scopes and why), `/privacy` (includes the Google API Limited Use disclosure), `/tos`, `/contact`.
These are the homepage, privacy policy and terms URLs on the Google OAuth consent screen, so keep them public and
keep the scopes listed on `/` and `/privacy` in sync with `SCOPES` in arden-mailer's `gmail.py`.

## Development

```bash
npm install
npm run dev
```
