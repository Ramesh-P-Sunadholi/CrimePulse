# My App

CrimePulse is a legal information app for people who want to understand what happened to them. Users describe an incident in plain language and get matching offences from Indian law, with the relevant act and section and the filing documents that may apply. Lawyers and admins have separate sign-in and access. It is built with React, TypeScript, and PostgreSQL.

## Develop locally

```bash
cp .env.example .env
corepack enable
pnpm install
pnpm dev
```

`.env.example` sets `AUTH_DISABLED=true` as a commented-out option; uncomment it
to skip sign-in while developing.

## Project layout

- `app/`: routes and UI components
- `actions/`: operations shared by the UI and the app's agent
- `server/`: server plugins and the database client
- `drizzle/`: schema and migrations; start with `drizzle/START_HERE.md`

Framework docs: [agent-native.com/docs](https://agent-native.com/docs?utm_source=github&utm_medium=referral&utm_content=fusion-starter-readme).




# Your next step is to open Terminal in the new unzipped folder and confirm the setup file is there:

cd ~/Downloads/crimepulse-latest
```bash
 ls drizzle/setup

# Adjust the path if you unzipped it somewhere else. If full-setup.sql appears, continue with:

brew services start postgresql@16
dropdb crimepulse
createdb crimepulse
echo 'DATABASE_URL=postgres://rp@localhost:5432/crimepulse' > .env
pnpm install
psql "postgres://rp@localhost:5432/crimepulse" -f drizzle/setup/full-setup.sql
pnpm dev

# Then open http://localhost:8080 and sign up. Paste the output of any step that shows a red error.

# ---After suceesfully next time how to run

# Next time, you only need to start PostgreSQL and the app. Run these in Terminal from the project folder:

brew services start postgresql@16
pnpm dev

Then open http://localhost:8080 in your browser.

To stop the app, press Ctrl + C.

# Don't run the setup file or dropdb/createdb again, because that would erase your data. If PostgreSQL is already running, skip the first command.

