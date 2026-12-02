# Concept notes: Linux Fundamentals (LearnQuest)

## 1. Filesystem
- Single tree rooted at `/`; no drive letters.
- Key directories:

| Path | Contents |
|---|---|
| `/home/<user>` (`~`) | User files |
| `/etc` | System configuration |
| `/var` | Variable data, logs (`/var/log`) |
| `/tmp` | Temporary files |
| `/usr`, `/bin` | Programs and libraries |
| `/dev`, `/proc` | Devices and process information (virtual) |

- Absolute path starts with `/`; relative path starts from the current directory. `.` is here, `..` is the parent.
- Everything is a file; names are case-sensitive.
- Core commands: `pwd`, `ls -la`, `cd`, `mkdir -p`, `touch`, `cp -r`, `mv`, `rm -r`, `cat`, `less`, `head`, `tail`, `find`, `stat`.

## 2. Permissions and ownership
- Each file has an owner, a group and three permission sets: user, group, other.
- `-rwxr-xr--`: type (`-` file, `d` directory), then `rwx` (user), `r-x` (group), `r--` (other).
- r = 4, w = 2, x = 1; `755` = `rwxr-xr-x`, `644` = `rw-r--r--`, `600` = `rw-------`.
- On directories: `r` list, `w` create/delete entries, `x` enter.
- `chmod 644 f`, `chmod u+x f`, `chmod go-w f`; `chown user:group f` (usually needs `sudo`); `umask` sets default permissions removed from new files.
- `sudo` runs one command as root; use sparingly.

## 3. Processes
- A process has a PID, a parent (PPID), a state and an owner.
- States (`ps` STAT): `R` running, `S` sleeping, `T` stopped, `Z` zombie.
- Tools: `ps aux`, `ps -o pid,ppid,stat,cmd -p <pid>`, `top`/`htop`, `pgrep`.
- Job control: `cmd &` runs in the background, `jobs`, `fg`, `bg`, `Ctrl+C` (SIGINT), `Ctrl+Z` (SIGTSTP).
- Signals: `kill <pid>` sends SIGTERM (polite stop); `kill -9 <pid>` sends SIGKILL (cannot be caught, last resort); `kill -STOP` / `-CONT` pause/resume.

## 4. Pipes, redirection and grep
- Standard streams: stdin (0), stdout (1), stderr (2).
- Redirection: `>` overwrite, `>>` append, `2>` stderr, `2>&1` merge, `<` input.
- Pipe: `cmd1 | cmd2` sends stdout of cmd1 to stdin of cmd2.
- `grep PATTERN file`: `-i` ignore case, `-n` line numbers, `-v` invert, `-c` count, `-r` recursive.
- Companions: `sort`, `uniq -c`, `wc -l`, `cut`, `awk '{print $3}'`, `head`, `tail`.
- Example: `awk '{print $3}' app.log | sort | uniq -c | sort -nr` counts log levels.

## 5. Shell scripting (bash)
- Shebang `#!/usr/bin/env bash`, then `chmod +x script.sh`, run with `./script.sh`.
- Variables: `name=value`, use `"$name"`; command substitution `$(cmd)`.
- Arguments: `$1 $2`, `$#` count, `$@` all, `$0` script name.
- Conditions: `if [ -f "$f" ]; then ...; fi` (`-f` file, `-d` dir, `-z` empty string, `-eq`/`-lt` numbers).
- Loops: `for x in a b c; do ...; done`, `while read line; do ...; done < file`.
- Exit codes: `exit 0` success, non-zero failure; `$?` holds the last status; `set -u` errors on unset variables.
- Always quote variables; send error messages to stderr (`>&2`).
