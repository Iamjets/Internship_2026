# Git notes: Programming Fundamentals (Duke, C)

Scope: init, add/commit, branching, merging, remotes. Example project: a small C program (`main.c`).

## 1. Init and first commit
| Command | Purpose |
|---|---|
| `git config --global user.name "Your Name"` | Set the author name stored in commits |
| `git config --global user.email "you@example.com"` | Set the author email stored in commits |
| `git init` | Turn the current folder into a repository (creates `.git/`) |
| `git status` | Show tracked, modified and untracked files |

```bash
mkdir c-practice && cd c-practice
git init
```

## 2. Add and commit
| Command | Purpose |
|---|---|
| `git add main.c` | Stage one file for the next commit |
| `git add .` | Stage all changes in the current directory |
| `git commit -m "Add hello world"` | Record the staged snapshot with a message |
| `git diff` | Show unstaged changes |
| `git diff --staged` | Show staged changes |
| `git log --oneline` | Compact commit history |
| `git restore --staged main.c` | Unstage a file, keeping the edits |

```bash
gcc -Wall -o main main.c
echo "main" > .gitignore        # keep the compiled binary out of the repo
git add main.c .gitignore
git commit -m "Add hello world and ignore binary"
git log --oneline
```
Flow: working tree -> `add` -> staging area -> `commit` -> history.

## 3. Branching
| Command | Purpose |
|---|---|
| `git branch` | List local branches |
| `git branch feature-loops` | Create a branch |
| `git switch feature-loops` | Move to a branch |
| `git switch -c feature-loops` | Create and move in one step |
| `git branch -d feature-loops` | Delete a merged branch |

```bash
git switch -c feature-loops
# edit main.c: add a for loop
git add main.c
git commit -m "Add loop exercise"
```

## 4. Merging
| Command | Purpose |
|---|---|
| `git switch main` | Go to the branch that receives the changes |
| `git merge feature-loops` | Bring the branch's commits into the current branch |
| `git merge --abort` | Cancel a merge that hit conflicts |
| `git branch -d feature-loops` | Clean up after merging |

```bash
git switch main
git merge feature-loops      # fast-forward if main has not moved, else a merge commit
git branch -d feature-loops
```
- Fast-forward: main had no new commits; the pointer just moves.
- Three-way merge: both branches changed; Git creates a merge commit.

Resolving a conflict:
1. `git merge other` reports `CONFLICT` in `main.c`.
2. Open the file; edit between `<<<<<<<`, `=======` and `>>>>>>>` to the final content, and delete the markers.
3. `git add main.c`
4. `git commit` (completes the merge)

## 5. Remotes
| Command | Purpose |
|---|---|
| `git remote add origin <url>` | Link the repo to a hosted remote (GitHub) |
| `git remote -v` | Show configured remotes |
| `git push -u origin main` | Upload `main` and set it as upstream |
| `git push` | Upload new commits (after upstream is set) |
| `git fetch` | Download remote changes without merging |
| `git pull` | Fetch and merge remote changes |
| `git clone <url>` | Copy a remote repository locally |

```bash
git remote add origin https://github.com/<user>/c-practice.git
git branch -M main
git push -u origin main
```

## Typical loop
```bash
git switch -c feature-x    # branch
# edit, compile, test
git add . && git commit -m "Describe the change"
git switch main && git merge feature-x
git push
```
