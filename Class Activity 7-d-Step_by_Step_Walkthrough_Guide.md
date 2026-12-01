# Operation Adoption Day, Part 5: Step-by-Step Walkthrough Guide

**Companion to:** Class Activity 7-a-Operation_Adoption_Day_Part5_Beyond_the_Browser
**Course:** CMP3321 Web Development I, Course Outcome 7 (Node.js, npm and modules)
**Use it when:** you are stuck, you missed a step, or you want click-by-click instructions instead of the short version in the activity sheet.

---

## How to use this guide

The activity sheet gives you the **code and the reasons**. This guide gives you **where to click, where the code goes, what you should see**, and the slips that most people make at each step.

- Keep **both documents open side by side**: the activity sheet for the code blocks, this guide for the walkthrough. To keep this guide short, the code blocks are _not_ repeated here. When you see "paste the block from the sheet", copy it from the same step in the activity sheet.
- Work **one step at a time**. Do not move on until the checkpoint matches what you see.
- If something does not match, read the **⚠️ Common slips** box at the end of that step first.
- When you ask for help, show a **screenshot of the whole VS Code window** with the **terminal visible and the full red message** in it.

### Eight habits that prevent most Node problems

1. **Check where the terminal is.** The prompt must end with `paws-haven`. Commands run from the folder the terminal is in.
2. **Save before you run.** A white dot on the file's tab means _unsaved_. Press **Ctrl+S**.
3. **Read the error from the top.** The first line says what is wrong. The lines below name the file and line number.
4. **Ctrl+click a path in the terminal** and VS Code opens that file at that line.
5. **`./` means "my own file".** No dot means "a package from `node_modules`, or something built into Node".
6. **`module.exports` is the only door out of a file.** If it is missing or misspelled, the other file gets an empty object.
7. **`.gitignore` first, `npm install` second.**
8. **Commit after every step.**

### Words you will see

| Word                    | Meaning                                                                      |
| ----------------------- | ---------------------------------------------------------------------------- |
| **Runtime**             | The place a program runs in, with everything it is given and allowed to do   |
| **Node.js**             | A runtime that runs JavaScript outside a browser (same V8 engine as Chrome)  |
| **Terminal**            | The text window where you type commands and where Node prints                |
| **REPL**                | Node's live prompt: type a line of JavaScript, see the answer                |
| **`process`**           | A Node-only object about the running program (`process.argv`, `process.env`) |
| **`fs`**                | Node's built-in file system module: read and write files                     |
| **npm**                 | The Node Package Manager: installs and tracks packages                       |
| **`package.json`**      | The project's manifest: name, scripts, dependencies                          |
| **`package-lock.json`** | Pins the exact version of every installed package                            |
| **`node_modules`**      | The folder where installed packages live; never committed                    |
| **npm script**          | A named command in `package.json`, run with `npm start` or `npm run <name>`  |
| **Module**              | One file's code, made available to other files                               |
| **CommonJS**            | Node's module system: `require` and `module.exports`                         |

---

# PART A: Node is JavaScript without the browser

## Step 0: Set up your workshop

1. Open your **own** `paws-haven` folder in VS Code (**File → Open Folder…**), not the unzipped starter folder.
2. Open the terminal (**Terminal → New Terminal**, or **Ctrl+\`**). The prompt must end with `paws-haven`. Run:

```bash
git status
```

You want **nothing to commit, working tree clean**.

> ⚠️ **Common slip: uncommitted work.** If files are listed, commit them first: `git add .` then `git commit -m "Save earlier work"`.
>
> ⚠️ **Common slip: the terminal is in the wrong folder.** If the prompt shows `C:\Users\YourName>`, close the terminal, use **File → Open Folder** to open `paws-haven`, then open a new terminal.

3. Create the branch:

```bash
git switch -c nodejs
```

The bottom-left corner of VS Code now says `nodejs`.

4. Check Node and npm:

```bash
node --version
npm --version
```

> ⚠️ **Common slip: `'node' is not recognized` or `command not found`.** Node is not installed, or the terminal was open before the install. Install the **LTS** version from nodejs.org, then **close VS Code completely** and open it again.
>
> ⚠️ **Common slip: PowerShell says `running scripts is disabled on this system` when you type `npm`.** Click the **▾** next to the **+** in the terminal panel, choose **Command Prompt**, and run the command there.

5. Unzip **Class Activity 7-b-Starter_Files.zip**. Open the folder `paws-haven-part5`. Copy `jobs.txt` and the whole `rescue` folder into your `paws-haven` folder, next to `index.html`.

✅ **Checkpoint:** you are on `nodejs`, both version commands print numbers, and `jobs.txt` and `rescue/` are in the Explorer.

> ⚠️ **Common slip: you copied the whole `paws-haven-part5` folder.** You want the two items inside it.
>
> ⚠️ **Common slip: `jobs.txt` ended up inside `rescue/` or `images/`.** It goes next to `index.html`.

---

## Step 1: The same language, a different place

### 1a: Your first Node script

1. In the Explorer, right-click an empty spot → **New File** → `hello.js`.
2. Paste the one line from **1a**. Save with **Ctrl+S**.
3. In the terminal run `node hello.js`. You should see `Hello from Node!`.

> ⚠️ **Common slip: `Cannot find module '...hello.js'`.** The file is saved in another folder, or the terminal is in another folder. The file must sit next to `index.html`, and the prompt must end with `paws-haven`.
>
> ⚠️ **Common slip: the file is called `hello.js.txt`.** Turn on **File name extensions** in File Explorer's **View** menu, or rename it in VS Code.

### 1b: The REPL

1. Type `node` and press Enter. The prompt changes to `>`.
2. Type each of the three lines from the sheet, pressing Enter after each.
3. Type `.exit` and press Enter.

> ⚠️ **Common slip: you typed `node hello.js` inside the REPL.** The REPL expects JavaScript, not terminal commands. Type `.exit` first.
>
> ⚠️ **Common slip: the prompt did not come back.** Press **Ctrl+C** twice.

### 1c: What disappears

1. Write your prediction on paper first.
2. Create `no-document.js`, paste the block from **1c**, save, run `node no-document.js`.
3. You see `Before`, then a red error with `ReferenceError: document is not defined`, and the file path with `:2` at the end. `After` never appears.
4. Right-click `index.html` → **Open with Live Server**. Press **F12**, click **Console**, type `typeof process` and Enter, then `typeof require` and Enter. Both print `"undefined"`.

> ⚠️ **Common slip: no `Before` line.** You ran the wrong file. Check the file name in your command.
>
> ⚠️ **Common slip: no "Open with Live Server".** Click **Manage** in VS Code's yellow **Restricted Mode** banner, then **Trust**. If the entry is still missing, install the **Live Server** extension. (In DevTools, hover over the icons to find **Console**.)

### 1d: What appears: `process`

1. Create `explore.js` and paste the block from **1d**.
2. Run `node explore.js`, then `node explore.js paws 2026`.
3. Compare the two **Arguments** lists. The second one is longer by exactly the words you typed.

> ⚠️ **Common slip: the second run has no `paws`.** You pressed the up arrow and re-ran the first command. Type the whole line.

### 1e: What appears: `fs`

1. Create `read-file.js` and paste the block from **1e**.
2. Run `node read-file.js`. You see the file, and `That file has 112 characters.`
3. Do the wrong-place test: `cd rescue`, then `node ../read-file.js`, then `cd ..`. Read the `ENOENT` message.

> ⚠️ **Common slip: `ENOENT` on the first run.** The terminal is not in the repository folder, or `jobs.txt` is not next to `index.html`.
>
> ⚠️ **Common slip: the count is not 112.** You edited `jobs.txt`, or your computer changed its line endings. As long as the file prints, carry on.
>
> ⚠️ **Common slip: you forgot `cd ..`.** Your next command then runs from `rescue`. Check the prompt.

💾 **Commit:** `git add .` then `git commit -m "Run first scripts with Node"`.

✅ **Checkpoint:** Part A is committed.

---

# PART B: A real project

## Step 2: Start a real project

### 2a: `.gitignore`

1. New file named exactly `.gitignore` (dot at the start, no extension) in the repository folder.
2. One line: `node_modules/`. Save.

> ⚠️ **Common slip: the file is `gitignore.txt` or has no dot.** Rename it.
>
> ⚠️ **Common slip: it is inside a subfolder.** It goes next to `index.html`.

### 2b: `package.json`

1. In the terminal run `npm init -y`.
2. Open `package.json` and look: `name`, `version`, `main`, `scripts`.

> ⚠️ **Common slip: `npm init` asks questions.** You left out `-y`. Press **Ctrl+C** and run it again with `-y`.

### 2c: The Job List Checker

1. Write your prediction for `process.argv[2]` first.
2. Create `index.js`, paste the block from **2c**, save.
3. Run `node index.js`, then `node index.js rescue/volunteers.txt`.

> ⚠️ **Common slip: `Cannot find module '...index.js'`.** The terminal is in the wrong folder, or the file name has a typo.
>
> ⚠️ **Common slip: `rescue/volunteers.txt` not found on Windows.** Use `rescue\volunteers.txt`, or check that you are in the repository folder.
>
> ⚠️ **Common slip: seven jobs but zero blank lines.** The `.trim()` is missing from `line.trim()`.

### 2d: `npm start`

1. Open `package.json`. Under `"scripts": {`, click at the start of the `"test"` line and add a new line above it.
2. Type `"start": "node index.js",` **with the comma**.
3. Save. In the terminal run `npm start`.

> ⚠️ **Common slip: `Unexpected token` or `JSON` error.** A comma is missing, or one too many. Every line in the block ends with a comma except the last.
>
> ⚠️ **Common slip: `Missing script: "start"`.** You did not save `package.json`, or you put the line outside `"scripts"`.

💾 **Commit.**

✅ **Checkpoint:** `npm start` prints the same result as `node index.js`, preceded by two lines starting with `>`.

---

## Step 3: Bring in a package

1. **Write your prediction** for `npm install lodash` first.
2. Run `npm install lodash`, then `git status`, then `git check-ignore node_modules`.
3. Open `package.json` and find `"dependencies"`. Open `node_modules` in the Explorer.
4. In `index.js`, add the lodash line under the `fs` line. Then select everything from `let goodCount = 0;` to the end of the file, delete it, and paste the block from **3c**.
5. Run `npm start`. You should see five jobs and the summary line with duplicates.
6. **Fresh clone test:** delete `node_modules` (right-click → **Delete**), run `npm start` (it fails), run `npm install`, run `npm start` (it works).

> ⚠️ **Common slip: `npm ERR! code ENOENT ... package.json`.** You ran npm in the wrong folder. Check the prompt.
>
> ⚠️ **Common slip: `git status` lists `node_modules`.** `.gitignore` is missing, misspelled, or contains `node_modules` with a typo. Fix it, then run `git rm -r --cached node_modules` if Git already tracked it, and ask for help if it still shows.
>
> ⚠️ **Common slip: `_ is not defined`.** The `const _ = require("lodash");` line is missing or is below the code that uses it.
>
> ⚠️ **Common slip: `Identifier 'blankCount' has already been declared`.** You pasted the new block without deleting the old one. Remove the old `let goodCount` and `let blankCount` lines.
>
> ⚠️ **Common slip: `goodCount is not defined`.** The old `console.log(goodCount ...)` line is still at the bottom. The new block replaces it.

💾 **Commit.**

✅ **Checkpoint:** five jobs, `3 blank lines rejected, 2 duplicates removed`.

---

## Step 4: Split the code into modules

### 4a and 4b: Write and load the module

1. Create `validateTaskName.js` and paste the block from **4a**. Check that the last line is `module.exports = validateTaskName;`.
2. In `index.js`, add the `require("./validateTaskName")` line under the lodash line.
3. Replace the old `if (job === "") { ... } else { ... }` block with the one from **4b**. Keep the `for` loop's own braces.
4. Run `npm start`. The output must be identical to Step 3.

> ⚠️ **Common slip: `validateTaskName is not a function`.** The `module.exports` line is missing or misspelled (`module.export` is the classic). Check the module file.
>
> ⚠️ **Common slip: every job is rejected.** You kept the old `if` condition (`job === ""`) with the new function. The new condition is `if (validateTaskName(job))`.
>
> ⚠️ **Common slip: `Cannot find module './validateTaskName'`.** The module file is in another folder, or the name's capital letters differ.

### 4c: The dot matters

1. Change `"./validateTaskName"` to `"validateTaskName"`, save, run `npm start`. Read the message.
2. Put the `./` back. Run again.

> ⚠️ **Common slip: you forgot to put the dot back.** Everything after this step then fails.

### 4d: A second user of the module

1. Write four predictions first.
2. Create `check.js`, paste the block, run `node check.js`.
3. The third and fourth lines say `true`. That is the point.

### 4e: Your turn

1. In `validateTaskName.js`, add an `if` that returns `false` when `typeof name !== "string"`.
2. Change the last comparison to `name.trim() !== ""`.
3. Run `node check.js`, then `npm start`.

> ⚠️ **Common slip: `Cannot read properties of undefined (reading 'trim')`.** The `typeof` check is below the `trim()` call. It must come first.
>
> ⚠️ **Common slip: you changed the function name.** Keep it `validateTaskName`, and keep the `module.exports` line.

💾 **Commit.**

✅ **Checkpoint:** `check.js` prints `true`, `false`, `false`, `false`. Part B is committed.

---

# PART C: Debugging a Node project

## Step 5: JS Rescue: the Volunteer Report

1. In the terminal: `cd rescue`, then `npm install`, then `npm start`.
2. **Work one bug at a time.** Read the first line of the red message, then the file and line number. Ctrl+click the path.
3. Fix one thing, save, run `npm start` again.
4. For each bug write a row in `bug-report-7.md`: what you saw, where you found it, the cause, the fix.
5. When the output matches the sheet, go back with `cd ..` and check `git status`.

> ⚠️ **Common slip: you edited a file in the repository root instead of `rescue/`.** Both folders have files called `package.json`. Check the path above the editor tab.
>
> ⚠️ **Common slip: `npm start` runs the wrong project.** The prompt must end with `rescue`.
>
> ⚠️ **Common slip: the list looks fine but is full of strange lines.** Your names are coming from the wrong file. What does the script read, and where does it get the file name?
>
> ⚠️ **Common slip: you fixed a bug but the error is the same.** You did not save, or you fixed a different line.
>
> ⚠️ **Common slip: `git status` lists `rescue/node_modules`.** `.gitignore` is missing from the repository root, or misspelled.

Do not use anyone else's answers. Ask for a hint, not for the fix.

---

## Step 6: Wrap-up and show-and-tell

1. Run `npm start` in the root, then in `rescue`.
2. Run `git status`. If `node_modules` appears, fix `.gitignore` first.
3. `git add .`, `git commit -m "Finish Class Activity 7"`, `git push -u origin nodejs`.
4. Show your neighbour the delete-`node_modules`, `npm install`, `npm start` trick.

> ⚠️ **Common slip: `git push` asks you to set an upstream branch.** Use the full command with `-u origin nodejs`.
>
> ⚠️ **Common slip: push is very slow or huge.** `node_modules` got committed. Ask your instructor before you do anything else.

---

## Quick troubleshooting table

| What you see                                                | Most likely cause                                                | What to try                                           |
| ----------------------------------------------------------- | ---------------------------------------------------------------- | ----------------------------------------------------- |
| `'node' is not recognized`                                  | Node is not installed, or the terminal opened before the install | Install the LTS version, close and reopen VS Code     |
| `running scripts is disabled on this system`                | PowerShell's safety setting                                      | Use **Command Prompt** from the terminal's **▾** menu |
| `Cannot find module '...\\something.js'`                    | Wrong folder, or a typo in the file name                         | Check the prompt and the file name                    |
| `Cannot find module 'lodash'`                               | `node_modules` is missing                                        | Run `npm install`                                     |
| `Cannot find module './something'`                          | The file is missing, or in another folder                        | Check the path and the capital letters                |
| `ReferenceError: document is not defined`                   | Browser code in a Node file                                      | Use `console.log` instead of the page                 |
| `TypeError: x is not a function`                            | The other file's `module.exports` is wrong or missing            | Check the exporting file                              |
| `TypeError: x.split is not a function`                      | `readFileSync` gave a Buffer, not text                           | Add `"utf8"` as the second argument                   |
| `ENOENT: no such file or directory`                         | The file is not in the folder where you ran the command          | Check the prompt and the file name                    |
| `Missing script: "start"`                                   | `package.json` was not saved, or the line is outside `scripts`   | Check the file                                        |
| `Unexpected token` in `package.json`                        | A missing or extra comma                                         | Compare it with the sheet                             |
| `SyntaxError: Cannot use import statement outside a module` | A tutorial's `import` in a CommonJS project                      | Use `require`                                         |
| `git status` lists `node_modules`                           | `.gitignore` is missing or misspelled                            | Fix `.gitignore` first                                |
| `git push` fails for the new branch                         | Needs `-u origin nodejs` once                                    | Run the full command from Step 6                      |

---

## A note on asking for help

The fastest way to get help is a screenshot that shows:

1. the **whole VS Code window** (the file, the Explorer, and the **terminal with the full red message**), and
2. the **folder the terminal is in** (the end of the prompt).

Tell us **which step** you are on and **what you expected** to see. That is usually enough to find the problem in under a minute.
