# Class Activity 7 — Operation Adoption Day, Part 5: Beyond the Browser

**CMP3321 Web Development I · Course Outcome 7**
_Run JavaScript outside the browser using Node.js._

|                          |                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Time**                 | About 170 minutes, which is one full class session. **Part A (Steps 0–1, about 45 min)** is Node versus the browser, **Part B (Steps 2–4, about 80 min)** is a real npm project with a package and your own module, **Part C (Steps 5–6, about 45 min)** is debugging a Node project. If the class runs short, finish Parts A and B and do Part C at home |
| **Counts as**            | Ungraded in-class practice. The project stays in your repository and is reused in Outcome 8                                                                                                                                                                                                                                                               |
| **Tools**                | VS Code with its built-in terminal, Node.js and npm, Git and GitHub, Chrome or Edge DevTools (one quick look)                                                                                                                                                                                                                                             |
| **You will finish with** | A Job List Checker that runs in the terminal, an npm project with one installed package, the empty-job rule moved into its own reusable file, and a repaired Volunteer Report with a short bug report, all in your own GitHub repository, to show your instructor (Step 6)                                                                                |

---

## 📨 Mission Briefing

> **Incoming message — Wednesday, 8:15 a.m.**
> **From:** Marlene Okafor, Volunteer Coordinator, Northern Paws Rescue (Sudbury, Ontario)
> **Subject:** My volunteer jobs list is a mess
>
> "The waiting room has never been so quiet. Thank you!
>
> Now a different problem. Every month I export our volunteer jobs from a spreadsheet into a plain text file, one job per line. The file is a _disaster_: blank lines, jobs typed in ALL CAPS, the same job twice. I would love a little tool that reads the file and tells me which lines are no good, before anything goes on the checklist.
>
> My nephew says that is **not** a job for a web page. He says it is a job for **Node**, which runs JavaScript directly on the computer, with no browser at all. He also says the 'no empty job' rule you wrote for my checklist should live in **one file of its own**, because a real server will need the very same rule later. I do not know what any of that means, but it sounds right.
>
> Also! The volunteer who built the Shift Board and the Kennel Cam wrote a **Volunteer Report** tool before she moved to Toronto. It prints nothing but red errors. I suspect you know what that means too."

Until now every line of JavaScript you wrote ran **inside a browser**. This time it runs on **your own computer**. 🖥️

### Rules of engagement

- **Work in your own `paws-haven` repository**, the same one as your website. A Node project can live beside the page it will one day serve.
- **Run things in the terminal**, not in the browser. VS Code has one built in.
- **The first file in a Node project is `.gitignore`.** Never commit `node_modules`.
- **CommonJS only:** `require` and `module.exports`. No `import` or `export` in this course.
- **One package only:** you will install lodash, and nothing else.
- Type the code yourself where you can.

### What you will practise

| Objective | Skill                                                                                                                           | Where         |
| --------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| 7.1       | What Node has and what it lacks compared with the browser: `process`, `fs`, no `document`, the REPL, running a file with `node` | Steps 1, 5    |
| 7.2       | `npm init`, `package.json`, `npm install`, `node_modules`, `package-lock.json`, `.gitignore`, `npm start`                       | Steps 2, 3, 5 |
| 7.3       | Moving code into its own file with `module.exports` and loading it with `require`, and what `./` means                          | Steps 4, 5    |
| All       | Debugging a Node project from its error messages, then six planted bugs                                                         | Step 5        |

### How to read this lab

| Symbol            | Meaning                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------ |
| 🧩 **Build it**   | Code or commands are given. Type them in.                                                  |
| ✍️ **You try**    | You write it yourself, using what the previous 🧩 showed you. A hint is tucked underneath. |
| 🔮 **Predict**    | Write your guess down _before_ you try it. Being wrong here is the point.                  |
| ✅ **Checkpoint** | What you should see. If you do not see it, stop and fix it before moving on.               |
| 🔎 **Why?**       | A short reminder of the reasoning from the Outcome 7 notes.                                |
| 💾 **Commit**     | Save your progress with Git.                                                               |

Commands go in the **terminal**. Type only the command, not any `$` or `>` sign you might see in front of it.

---

# PART A — Node is JavaScript without the browser (about 45 minutes)

## Step 0 — Set up your workshop _(about 10 min)_

1. Download **Class Activity 7-b-Starter_Files.zip** and unzip it. You will get a folder named `paws-haven-part5` containing:

```text
paws-haven-part5/
├── jobs.txt            (Marlene's messy job list)
└── rescue/             (the broken Volunteer Report, for Step 5)
    ├── package.json
    ├── report.js
    ├── helpers.js
    └── volunteers.txt
```

2. **Work in your own `paws-haven` repository**, not in the unzipped folder. Open it in VS Code, then open the terminal with **Terminal → New Terminal** (or **Ctrl+`**). The terminal opens inside your repository. Create a branch:

```bash
git status
git switch -c nodejs
```

`git status` should say "nothing to commit". If it does not, commit your earlier work first.

3. Check that Node and npm are installed:

```bash
node --version
npm --version
```

Each prints a version number. Node 18 or newer is fine. If you see "not recognized" or "command not found", install the **LTS** version from nodejs.org, then **close VS Code completely and open it again**.

4. Copy these two items from the starter folder into your `paws-haven` folder, next to `index.html`: the file `jobs.txt` and the whole `rescue` folder. Leave everything else in your repository alone.

> 🛠️ **Windows says "running scripts is disabled on this system" when you run `npm`?** That is PowerShell's safety setting, not a mistake of yours. Click the small **▾** next to the **+** in the terminal panel and choose **Command Prompt** (or **Git Bash**), then run the command again. Your instructor can show you the permanent fix.

> 🛠️ **No terminal in the right place?** The terminal's first line shows the folder it is in. It must end with `paws-haven`. If it does not, close the terminal, choose **File → Open Folder** and open your `paws-haven` folder, then open a new terminal.

### ✅ Checkpoint

- `node --version` and `npm --version` both print numbers.
- The VS Code Explorer shows `jobs.txt` and a `rescue` folder next to `index.html`.
- `git status` lists them as untracked and nothing else.

---

## Step 1 — The same language, a different place _(Objective 7.1, about 35 min)_

### 1a — Your first Node script _(🧩 Build it)_

Create a file `hello.js` next to `index.html`, with this one line:

```js
console.log("Hello from Node!");
```

Run it from the terminal:

```bash
node hello.js
```

### ✅ Checkpoint

- The terminal prints `Hello from Node!`.
- No browser opened, and there is no DevTools Console. `console.log` printed into the terminal, because the terminal is where Node was started.

> 🔎 **Why?** Node runs the **same JavaScript** you wrote in Outcomes 5 and 6, built on the same V8 engine as Chrome. Variables, functions, loops and `console.log` need no relearning. What changes is everything **around** the language: what objects exist, what the program may touch, and where the output goes.

### 1b — The REPL _(🧩 Build it)_

Type `node` with no file name:

```bash
node
```

You get a `>` prompt. Try these one at a time, pressing Enter after each:

```js
2 + 2;
"northern paws".toUpperCase();
process.version;
```

Leave the REPL with `.exit` (or press **Ctrl+C** twice).

### ✅ Checkpoint

- Each line printed its answer straight away.
- After `.exit` you are back at the normal terminal prompt.

> 🔎 **Why?** The **REPL** (Read-Eval-Print Loop) is Node's version of typing into DevTools' Console. It is the quickest way to try a small idea without creating a file.

### 1c — What disappears: the DOM _(🔮 Predict, then 🧩 Build it)_

**Predict:** you are about to run a script that uses `document.querySelector`, just like Outcome 5. Will it print `Before`? Will it print `After`? Write your guess down.

Create `no-document.js`:

```js
console.log("Before");
const list = document.querySelector("#task-list");
console.log("After");
```

Run it:

```bash
node no-document.js
```

### ✅ Checkpoint

- `Before` is printed. `After` is **not**.
- Node prints a red error that includes `ReferenceError: document is not defined`, with the file name and line number (line 2).

Now the mirror image. Open `index.html` with Live Server, open DevTools (F12), and in the Console type these two lines, one at a time:

```js
typeof process;
typeof require;
```

Both print `"undefined"`. The browser has no `process` and no `require`, just as Node has no `document`.

> 🔎 **Why?** Nothing is broken. `document` was never part of JavaScript, **the browser supplied it**. Node has no page, so it supplies no `document` and no `window`. The reverse is also true: Node supplies `process` and `require`, and a browser does not.

### 1d — What appears: `process` _(🧩 Build it)_

Create `explore.js`:

```js
console.log("Node version:", process.version);
console.log("Platform:", process.platform);
console.log("Arguments:", process.argv);
console.log("NODE_ENV:", process.env.NODE_ENV);
```

`console.log` accepts several values separated by commas and prints them side by side. Run it twice, the second time with two extra words after the file name:

```bash
node explore.js
node explore.js paws 2026
```

### ✅ Checkpoint

- The first run prints your Node version, your platform (`win32`, `darwin` or `linux`), an `Arguments` list with **two** entries, and `NODE_ENV: undefined`.
- The second run's `Arguments` list has **four** entries. The last two are `'paws'` and `'2026'`.
- The first two entries are always the path to Node and the path to your script. **The first thing you typed yourself is `process.argv[2]`.** Remember that number, you will need it twice.

> 🔎 **Why?** `process` is a Node-only global that describes the running program. `process.argv` is the list of words the program was started with. `process.env` holds environment variables, which are settings that live outside your code. `NODE_ENV` is not set on your machine, so it is `undefined`.

### 1e — What appears: `fs` _(🧩 Build it)_

A browser script is never allowed to read your files. A Node script is. Create `read-file.js`:

```js
const fs = require("fs");

const text = fs.readFileSync("jobs.txt", "utf8");
console.log(text);
console.log("That file has " + text.length + " characters.");
```

> 🧩 `require("fs")` is how a file asks Node for a built-in toolbox, here the **f**ile **s**ystem one. For now, copy the line as it is. Step 4 explains exactly how `require` works.

Run it:

```bash
node read-file.js
```

### ✅ Checkpoint

- The whole of `jobs.txt` is printed, including some lines that look empty (they contain only spaces), and then `That file has 112 characters.` (112 if you have not edited the file).

**Predict:** `read-file.js` asks for `"jobs.txt"` with no folder in front. What happens if you start the script from **inside the `rescue` folder**? Write your guess, then try:

```bash
cd rescue
node ../read-file.js
cd ..
```

You should see `Error: ENOENT: no such file or directory, open 'jobs.txt'`. The second `cd ..` takes you back to the repository folder.

> 🔎 **Why can Node read files when a browser cannot?** A browser script is **sandboxed**: it arrived from a web address a visitor merely clicked, possibly one they do not trust, so the browser withholds the visitor's files and system. A Node script is code **you chose to run** on a machine **you control**, so Node does not sandbox it. That same relaxed trust is what lets Node do the one thing a browser script never can: **listen for incoming connections and act as a server**. That is Outcome 8.

> 🔎 **Why?** `fs` looks for a relative file name starting from the folder where you **ran the command**, not the folder where the script is saved. When Node says `ENOENT`, it means "no such file here". Check where your terminal is.

💾 **Commit**

```bash
git add .
git commit -m "Run first scripts with Node"
```

**Part A is done.**

---

# PART B — A real project (about 80 minutes)

## Step 2 — Start a real project _(Objective 7.2, about 30 min)_

### 2a — The first file is `.gitignore` _(🧩 Build it)_

Create a file named `.gitignore` (with the dot, no `.txt` at the end) in the repository folder, containing this one line:

```text
node_modules/
```

> 🔎 **Why?** You are about to install code into a folder called `node_modules`. Even a small project ends up with thousands of files there. Every one of them can be rebuilt from `package.json` and `package-lock.json`, so none of them belong in Git. Writing `.gitignore` **first** means they never get committed by accident.

### ✅ Checkpoint

- `git status` shows `.gitignore` as a new file.

### 2b — `package.json` _(🧩 Build it)_

Run this once, from the repository folder:

```bash
npm init -y
```

Open the new `package.json` file.

### ✅ Checkpoint

- npm printed `Wrote to ...package.json` and a block of text. `package.json` has a `name` (your folder name), a `version`, a `main`, and a `scripts` section containing a placeholder called `test`.
- There is **no** `dependencies` section yet. There will be after Step 3.

> 🔎 **Why?** `package.json` is the project's **manifest**: its name, its scripts and, once you install something, every package it depends on. `-y` means "yes to all the questions", so npm fills in defaults.

### 2c — The Job List Checker, first draft _(🔮 Predict, then 🧩 Build it)_

**Predict:** if you start a script with no extra words, what is `process.argv[2]`? (Look back at Step 1d.) Write your guess down.

Create `index.js`. It reads a text file, trims every line, and reports the lines that are empty:

```js
// index.js: the Job List Checker
const fs = require("fs");

let fileName = process.argv[2];
if (fileName === undefined) {
  fileName = "jobs.txt";
}

const text = fs.readFileSync(fileName, "utf8");
const lines = text.trim().split("\n");

let goodCount = 0;
let blankCount = 0;

for (const line of lines) {
  const job = line.trim();
  if (job === "") {
    blankCount = blankCount + 1;
  } else {
    goodCount = goodCount + 1;
    console.log("OK: " + job);
  }
}

console.log("Checked " + fileName);
console.log(
  goodCount + " jobs accepted, " + blankCount + " blank lines rejected.",
);
```

Read it slowly. Four things are new:

- `let fileName = process.argv[2];` takes the first word typed after the script name. If nobody typed one, it is `undefined`, so the `if` gives it a default: `jobs.txt`.
- `fs.readFileSync(fileName, "utf8")` reads the whole file and gives it back as text.
- `text.trim().split("\n")` first removes the blank space around the whole text, then cuts the text into an array of lines.
- The loop is **Activity 5's empty-job check again**: `line.trim()` and then `=== ""`.

Run it two ways:

```bash
node index.js
node index.js rescue/volunteers.txt
```

### ✅ Checkpoint

The first run prints:

```text
OK: walk the dogs
OK: WASH FOOD BOWLS
OK: Walk the dogs
OK: greet visitors
OK: fold laundry
OK: Wash food bowls
OK: sweep the lobby
Checked jobs.txt
7 jobs accepted, 3 blank lines rejected.
```

The second run prints:

```text
OK: amira haddad
OK: Ben Tremblay
OK: carlos mendes
OK: AMIRA HADDAD
OK: dana lavoie
OK: ben tremblay
Checked rescue/volunteers.txt
6 jobs accepted, 1 blank lines rejected.
```

- `Checked ...` shows the file name you gave, or `jobs.txt` when you gave none.
- Notice the problems: `Walk the dogs` is there twice, `WASH FOOD BOWLS` shouts. You will fix both in Step 3.

### 2d — `npm start` _(🧩 Build it)_

Open `package.json`. Inside the `"scripts"` section, **add this line above the `"test"` line**, and keep the comma at the end:

```json
    "start": "node index.js",
```

Save, then run:

```bash
npm start
```

### ✅ Checkpoint

- npm prints two lines starting with `>` (your project name and `node index.js`), then the same output as your first run.

> 🔎 **Why?** `npm start` is the one command every teammate runs to launch the project, **whatever the entry file is called**. If `index.js` is ever renamed, only `package.json` changes. Outcome 8's server will start with exactly this command. `start` is special: other script names need `npm run <name>`.

💾 **Commit**

```bash
git add .
git commit -m "Start the Job List Checker as an npm project"
```

---

## Step 3 — Bring in a package _(Objective 7.2, about 20 min)_

### 3a — Predict _(🔮 Predict)_

You are about to run `npm install lodash`. **Write down** which of these you expect to happen:

- a new folder appears
- `package.json` changes
- a new file appears
- Git has a lot of new files to commit

### 3b — Install _(🧩 Build it)_

```bash
npm install lodash
git status
git check-ignore node_modules
```

### ✅ Checkpoint

- npm says `added 1 package`.
- `package.json` now has a `"dependencies"` section listing `lodash` and its version.
- A new file `package-lock.json` and a new folder `node_modules` appeared.
- `git status` lists `package.json` and `package-lock.json`, but **not** `node_modules`.
- `git check-ignore node_modules` prints `node_modules`, which is Git confirming that your `.gitignore` is doing its job.

Open the `node_modules` folder in the Explorer and look inside. That is lodash's real code.

> 🔎 **Why?** lodash is a long-established utility library. `package.json` records **that** the project needs it. `package-lock.json` pins the **exact** version, so a teammate who installs later gets the same code rather than whatever is newest that day.

### 3c — Use it _(🧩 Build it)_

In `index.js`, add this line directly under the `const fs = require("fs");` line:

```js
const _ = require("lodash");
```

Then, in `index.js`, **delete everything from `let goodCount = 0;` down to the end of the file**, and paste this in its place:

```js
const jobs = [];
let blankCount = 0;

for (const line of lines) {
  const job = line.trim();
  if (job === "") {
    blankCount = blankCount + 1;
  } else {
    jobs.push(_.capitalize(job));
  }
}

const uniqueJobs = _.uniq(jobs);

for (const job of uniqueJobs) {
  console.log("OK: " + job);
}

console.log("Checked " + fileName);
console.log(
  uniqueJobs.length +
    " jobs accepted, " +
    blankCount +
    " blank lines rejected, " +
    (jobs.length - uniqueJobs.length) +
    " duplicates removed.",
);
```

`jobs.push(...)` adds an item to the end of an array. `_.capitalize` makes the first letter big and the rest small. `_.uniq` returns the array without repeated items. The `_` is just a short variable name, the usual one for lodash.

Run `npm start`.

### ✅ Checkpoint

- `npm start` prints:

```text
OK: Walk the dogs
OK: Wash food bowls
OK: Greet visitors
OK: Fold laundry
OK: Sweep the lobby
Checked jobs.txt
5 jobs accepted, 3 blank lines rejected, 2 duplicates removed.
```

- No shouting, no repeats. Five jobs, three rejected blank lines, two duplicates removed.

### 3d — The "fresh clone" test _(🧩 Build it)_

This is what a teammate sees right after cloning your repository: the code, but no `node_modules`.

1. In the Explorer, right-click the `node_modules` folder and **Delete** it.
2. Run `npm start`. It fails with `Error: Cannot find module 'lodash'`.
3. Run:

```bash
npm install
```

4. Run `npm start` again. It works.

### ✅ Checkpoint

- Step 2 printed `Cannot find module 'lodash'` and a **Require stack** naming your `index.js`.
- `npm install` with no package name read `package.json` and `package-lock.json` and rebuilt the whole folder.

> 🔎 **Why?** That is the whole reason `node_modules` is ignored. Anyone can rebuild it in one command, with the identical versions, so Git never has to carry it.

💾 **Commit**

```bash
git add .
git commit -m "Add lodash to the Job List Checker"
```

---

## Step 4 — Split the code into modules _(Objective 7.3, about 30 min)_

The empty-job rule is still tangled up inside `index.js`. Marlene's nephew is right: the server she wants next will need exactly the same rule. So the rule becomes **a module**: one file's code, made available to other files.

### 4a — Write the module _(🧩 Build it)_

Create `validateTaskName.js` in the repository folder:

```js
// validateTaskName.js
function validateTaskName(name) {
  return name !== "";
}

module.exports = validateTaskName;
```

The function answers one question: _is this job name acceptable?_ The last line, `module.exports = validateTaskName;`, is what makes the function visible to other files. Anything you do **not** export stays private to this file.

### 4b — Load it _(🧩 Build it)_

In `index.js`, add this line under the lodash line:

```js
const validateTaskName = require("./validateTaskName");
```

Then **replace** the whole `if ... else ...` block inside the `for` loop (the one that starts `if (job === "")`) with this one:

```js
if (validateTaskName(job)) {
  jobs.push(_.capitalize(job));
} else {
  blankCount = blankCount + 1;
}
```

The question is turned around: a **true** answer now means "keep this job". Save and run `npm start`.

### ✅ Checkpoint

- The output is **exactly** the same as in Step 3c: five jobs, three blank lines, two duplicates. The behaviour did not change, only where the rule lives.

> 🔎 **Why?** The browser page still uses its own `taskName === ""` check. A browser has no `require`, you saw that in Step 1c. In Outcome 8, a server will load this same file.

### 4c — The dot matters _(🔮 Predict, then 🧩 Build it)_

**Predict:** in `index.js`, remove the `./` from `require("./validateTaskName")` so it reads `require("validateTaskName")`. Save and run `npm start`. What will Node say? Write your guess, then try it.

### ✅ Checkpoint

- Node prints `Error: Cannot find module 'validateTaskName'`, and a **Require stack** naming `index.js`.
- Put the `./` back, run `npm start` again, and the checker works.

> 🔎 **Why?** `./` means "a file next to this one". With no dot, `require` searches **`node_modules`** instead, the same place it looked for `require("lodash")`. One character decides: **your own code** on one side, **installed packages** on the other. And `require("fs")`, with no dot? Built-in modules ship with Node itself, so Node knows them without searching.

> 🔎 **Why (two systems)?** Node has two module systems: **ES modules** (`import` and `export`) and the older **CommonJS** (`require` and `module.exports`). This course uses CommonJS because it needs no extra setup. If a tutorial shows `import` and Node answers `Cannot use import statement outside a module`, that is why.

### 4d — A second user of the module _(🔮 Predict, then 🧩 Build it)_

A module is useful because **more than one file** can load it. Create `check.js`:

```js
// check.js: try validateTaskName on some tricky inputs
const validateTaskName = require("./validateTaskName");

const tests = ["Buy groceries", "", "   ", undefined];

for (const test of tests) {
  console.log(JSON.stringify(test) + " -> " + validateTaskName(test));
}
```

`JSON.stringify` prints a value the way you would write it in code, so you can see the quote marks and the spaces.

**Predict:** for each of the four inputs, will the module answer `true` or `false`? Write four answers, then run:

```bash
node check.js
```

### ✅ Checkpoint

You get:

```text
"Buy groceries" -> true
"" -> false
"   " -> true
undefined -> true
```

- The last two lines are **wrong**. A name made only of spaces, and a missing name, both pass.

> 🔎 **Why?** `validateTaskName` only compares with `""`. `index.js` got away with it because it **trims first**. A server cannot count on that: if a request arrives with no job name at all, the value is `undefined`, and `undefined !== ""` is `true`. A shared rule has to protect itself.

### 4e — Your turn _(✍️ You try)_

Fix `validateTaskName.js` so that `"Buy groceries"` gives `true` and the other three inputs give `false`. Keep the same function name and the same `module.exports` line. Then run `node check.js` and `npm start` again.

<details><summary>Hint</summary>

Two checks are needed. First, anything that is not a string must fail: `typeof name !== "string"` is true for `undefined`. Second, a string made only of spaces must fail: `name.trim()` removes the spaces before you compare with `""`.

</details>

<details><summary>Stuck? Open the solution</summary>

```js
// validateTaskName.js
function validateTaskName(name) {
  if (typeof name !== "string") {
    return false;
  }
  return name.trim() !== "";
}

module.exports = validateTaskName;
```

</details>

### ✅ Checkpoint

- `node check.js` prints:

```text
"Buy groceries" -> true
"" -> false
"   " -> false
undefined -> false
```

- `npm start` still prints the same five jobs as before. Only `check.js` can tell the old module from the new one.

💾 **Commit**

```bash
git add .
git commit -m "Move the empty-job rule into its own module"
```

**Part B is done.**

---

# PART C — Debugging a Node project (about 45 minutes)

## Step 5 — JS Rescue: the Volunteer Report 🔎 _(All objectives, about 35 min)_

Marlene's Volunteer Report lives in your `rescue` folder. It is its own small project, with its own `package.json`. A repository can hold more than one.

**The tool is supposed to do this:** read `volunteers.txt`, tidy every name (spaces removed, each word starting with a capital), drop repeated names, and print the list. It should print this:

```text
Volunteer report for volunteers.txt
- Amira Haddad
- Ben Tremblay
- Carlos Mendes
- Dana Lavoie
4 volunteers
```

Start it like this, from your repository folder:

```bash
cd rescue
npm install
npm start
```

**The project has six planted bugs.** They are in `package.json`, `report.js` and `helpers.js`. Find and fix them all.

### Your toolbox

- **Read the error from the top.** The first line says **what** went wrong. The next lines say **where**: a file name and a line number. Click the path in the terminal while holding **Ctrl**, and VS Code jumps there.
- **Ask who is speaking.** Is this a _Node_ problem or a _browser_ problem? Does this path start with `./`? What did that other file actually export?
- **`console.log`** and **`process.argv`**: what is in this variable right now?
- **Your notes from Steps 1 to 4.**

### What you know

- Fix them **one at a time**, run again after each fix. Fixing one reveals the next.
- Five bugs print a red error. One of them stops `npm start` **before any of your code runs**.
- One bug gives **no error at all**, but the list on the screen is wrong. When that happens, look at the data, not at the error.
- The fixes are small: a word, a character or a number.

### Your deliverable

Create a file `bug-report-7.md` in your repository with one row per bug:

```md
| #   | What I saw | Where I found it | Cause | Fix |
| --- | ---------- | ---------------- | ----- | --- |
| 1   |            |                  |       |     |
```

💾 **Commit** when all six are fixed. First check that `git status` does **not** list `rescue/node_modules`:

```bash
cd ..
git status
git add .
git commit -m "Fix the six Volunteer Report bugs"
```

---

## Step 6 — Wrap-up and show-and-tell _(about 10 min)_

1. **Run both projects one last time:**

```bash
npm start
cd rescue
npm start
cd ..
```

2. **Check that nothing huge is waiting to be committed:** `git status` should list only your own files, never `node_modules`.
3. **Push everything:**

```bash
git add .
git commit -m "Finish Class Activity 7"
git push -u origin nodejs
```

4. **Show your neighbour:** delete `node_modules`, run `npm install`, and run `npm start`.

### Self-check

- [ ] I can explain what Node has that a browser lacks (`process`, `fs`, no sandbox) and what a browser has that Node lacks (`document`, `window`).
- [ ] I can say why `.gitignore` is the first file in a Node project, and what `package-lock.json` is for.
- [ ] I can rebuild `node_modules` from `package.json` with one command.
- [ ] I know what `npm start` runs and where that is written.
- [ ] I can explain the difference between `require("./validateTaskName")` and `require("lodash")`.
- [ ] `validateTaskName` returns `false` for an empty name, a name made of spaces, and a missing name.
- [ ] The Volunteer Report works and `bug-report-7.md` lists all six bugs.

### Level up (optional)

- Make the checker **write** the clean list to a new file called `jobs-clean.txt`, using `fs.writeFileSync(fileName, text)`.
- Make `validateTaskName` also reject names longer than 60 characters.
- Run `npm install --save-dev nodemon`, add a script `"dev": "nodemon index.js"`, run `npm run dev` and save the file again. Look at where npm put `nodemon` in `package.json`. Outcome 8 uses it.

---

## 🎉 Debrief

> **Incoming message — Wednesday, 3:50 p.m.**
> **From:** Marlene Okafor
> **Subject:** It ran on the computer and nothing blew up
>
> "I dropped my messy list into the tool and it told me exactly which lines were no good. No browser, no page, no fuss. My nephew looked over my shoulder and said 'now it is a real project.'
>
> He also says the tool is only half of the story. A tool like this runs once and stops. What we need next is a program that **stays running**, waits for our page to ask it something, and answers. He calls it a _server_. He says you will need the new file you just made."

Everything you did today was JavaScript **outside the browser**: `process`, `fs`, a `package.json`, an installed package and your own module. **Outcome 8** builds the server on top of exactly this project: Express is installed with the same `npm install`, it starts with the same `npm start`, and `validateTaskName` is the file it will `require` to refuse an empty job. 🚀
