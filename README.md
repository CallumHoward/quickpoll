# quick-poll

A lightweight, single-choice polling app backed by Firebase Firestore. Create a poll, share the URL, and watch votes update in real time. Designed to embed cleanly in Notion and other tools that support iframes.

## Stack

| Layer      | Technology         |
| ---------- | ------------------ |
| Framework  | TanStack Start     |
| UI         | React 19           |
| Styling    | Tailwind v4        |
| Components | shadcn/ui          |
| Database   | Firebase Firestore |
| Tests      | Vitest             |

## Local Setup

1. [Create a Firebase project](https://console.firebase.google.com/) and enable Firestore in Native mode.
2. Copy the environment template and fill in your Firebase config:
   ```sh
   cp .env.example .env.local
   ```
3. Install dependencies:
   ```sh
   pnpm install
   ```
4. Start the dev server:
   ```sh
   pnpm dev
   ```

## Routes

| Route      | Description                 |
| ---------- | --------------------------- |
| `/`        | Landing page                |
| `/new`     | Create a poll               |
| `/$pollId` | Vote and watch live results |

## Firestore Rules

Deploy these rules from the Firebase console or CLI:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /polls/{id} {
      allow read: if true;
      allow create: if request.resource.data.keys().hasOnly(['question','options','counts','createdAt'])
                    && request.resource.data.options.size() >= 2
                    && request.resource.data.options.size() <= 10;
      allow update: if request.resource.data.diff(resource.data).affectedKeys().hasOnly(['counts']);
      allow delete: if false;
    }
  }
}
```

## Embedding in Notion

Copy the poll URL (e.g. `https://your-domain.com/$pollId`), paste it into a Notion page, and choose **Embed** when prompted. The poll route ships no `X-Frame-Options` or `Content-Security-Policy: frame-ancestors` headers, so Notion's iframe renderer loads it without restriction.

## Limitations

- No authentication — polls are public and anonymous.
- Duplicate-vote prevention is best-effort: a vote is recorded in `localStorage` and the UI blocks re-voting, but this is trivially circumvented.
- Polls cannot be edited or deleted after creation.

## Scripts

| Command       | Description                           |
| ------------- | ------------------------------------- |
| `pnpm dev`    | Start development server on port 3000 |
| `pnpm build`  | Production build                      |
| `pnpm serve`  | Preview the production build locally  |
| `pnpm test`   | Run unit tests with Vitest            |
| `pnpm lint`   | Lint with ESLint                      |
| `pnpm format` | Format with Prettier                  |
| `pnpm check`  | Type-check with `tsc --noEmit`        |
