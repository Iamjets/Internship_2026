# Linux Fundamentals:

# 

# Navigation and file operations

1. Show where you are and who you are.

```bash
   pwd; whoami; echo $HOME
   ```

   Screenshot: all three outputs.

2. Create a lab directory tree and enter it.

```bash
   cd \~ \&\& mkdir -p linux-lab/{projects,logs,backup} \&\& cd linux-lab
   ```

3. List with details, including hidden files.

```bash
   ls -la
   ```

4. Create files and write content.

```bash
   touch notes.txt report.txt
   echo "linux lab" > notes.txt
   cat notes.txt
   ```

5. Copy and move files, then show the tree.

```bash
   cp notes.txt backup/
   mv report.txt projects/
   ls -R
   ```



6. Copy a directory and remove it.

```bash
   cp -r projects projects\_copy
   rm -r projects\_copy
   ls
   ```



### Permissions and ownership

7. Inspect, then change, permissions.

```bash
   stat -c '%A %a %U %G %n' notes.txt
   chmod 600 notes.txt
   stat -c '%A %a %U %G %n' notes.txt
   chmod u+x notes.txt
   stat -c '%A %a %U %G %n' notes.txt
   chmod 755 projects
   stat -c '%A %a %n' projects
   ```





8. Change ownership. Needs `sudo`; skip the middle line if you do not have it.

```bash
   chown $USER:$(id -gn) notes.txt
   sudo chown root notes.txt
   ls -l notes.txt
   sudo chown $USER:$(id -gn) notes.txt
   ls -l notes.txt
   ```



9. Show the default permission mask.

```bash
   umask
   touch u.txt
   ls -l u.txt
   ```

### Processes

10. Start a background process, inspect it, stop it.

&#x20;   ```bash
    sleep 300 \&
    jobs
    ps -o pid,ppid,stat,etime,cmd -p $!
    ps aux | grep '\[s]leep'
    kill $!
    jobs
    ```



11. Pause and resume with signals.

&#x20;   ```bash
    sleep 600 \&
    kill -STOP $!
    ps -o pid,stat,cmd -p $!
    kill -CONT $!
    ps -o pid,stat,cmd -p $!
    kill -TERM $!
    ```

12. Live process view.

&#x20;   ```bash
    top -bn1 | head -15
    ```





### Pipes, redirection and grep

13. Create a sample log.

&#x20;   ```bash
    cat > logs/app.log <<'EOF'
    2026-12-01 10:00:01 INFO  server started
    2026-12-01 10:00:05 WARN  disk usage 85%
    2026-12-01 10:01:12 ERROR db connection failed
    2026-12-01 10:01:15 INFO  retrying
    2026-12-01 10:01:20 ERROR db connection failed
    2026-12-01 10:02:00 INFO  connected
    2026-12-01 10:03:30 ERROR timeout on /api/rooms
    EOF
    cat logs/app.log
    ```

14. Search with grep.

&#x20;   ```bash
    grep ERROR logs/app.log
    grep -c ERROR logs/app.log
    grep -i -n db logs/app.log
    grep -v INFO logs/app.log
    ```



15. Build pipelines.

&#x20;   ```bash
    awk '{print $3}' logs/app.log | sort | uniq -c | sort -nr
    grep ERROR logs/app.log | wc -l
    ```



16. Redirect stdout and stderr.

&#x20;   ```bash
    grep ERROR logs/app.log > logs/errors.txt
    echo "extra" >> logs/errors.txt
    ls nofile 2> logs/err.out
    cat logs/errors.txt logs/err.out
    ```







### Shell script



17. Create `logsummary.sh`.

&#x20;   ```bash
    cat > logsummary.sh <<'EOF'
    #!/usr/bin/env bash
    # Usage: ./logsummary.sh <logfile>
    set -u
    if \[ $# -ne 1 ]; then echo "Usage: $0 <logfile>" >\&2; exit 1; fi
    file=$1
    if \[ ! -f "$file" ]; then echo "Error: $file not found" >\&2; exit 2; fi
    echo "Summary for $file"
    for level in INFO WARN ERROR; do
      count=$(grep -c " $level " "$file")
      echo "$level: $count"
    done
    echo "Total lines: $(wc -l < "$file")"
    EOF
    ```







18. Make it executable and run it, including both error paths.

&#x20;   ```bash
    ls -l logsummary.sh
    chmod +x logsummary.sh
    ls -l logsummary.sh
    ./logsummary.sh logs/app.log
    ./logsummary.sh; echo "exit=$?"
    ./logsummary.sh missing.log; echo "exit=$?"
    ```





19. Capture your session.

&#x20;   ```bash
    history | tail -40
    ```



## 

## Command log 

|#|Command|Purpose|
|-|-|-|
|1|`pwd`|Print current directory|
|2|`whoami`|Print current user|
|3|`mkdir -p linux-lab/{projects,logs,backup}`|Create directory tree in one command|
|4|`ls -la`|List all files with details|
|5|`touch notes.txt report.txt`|Create empty files|
|6|`echo "linux lab" > notes.txt`|Overwrite a file with text|
|7|`cat notes.txt`|Display file contents|
|8|`cp notes.txt backup/`|Copy a file|
|9|`mv report.txt projects/`|Move a file|
|10|`ls -R`|List recursively|
|11|`cp -r projects projects\\\\\\\_copy`|Copy a directory|
|12|`rm -r projects\\\\\\\_copy`|Remove a directory and its contents|
|13|`stat -c '%A %a %U %G %n' notes.txt`|Show permissions and owner|
|14|`chmod 600 notes.txt`|Set owner-only read/write|
|15|`chmod u+x notes.txt`|Add execute for the owner|
|16|`chmod 755 projects`|Set rwxr-xr-x on a directory|
|17|`sudo chown root notes.txt`|Change file owner to root|
|18|`sudo chown $USER:$(id -gn) notes.txt`|Restore owner and group|
|19|`umask`|Show default permission mask|
|20|`sleep 300 \\\\\\\&`|Start a background process|
|21|`jobs`|List shell jobs|
|22|`ps -o pid,ppid,stat,etime,cmd -p $!`|Inspect the last background process|
|23|`ps aux \| grep '\\\\\\\[s]leep'`|Find a process by name, excluding grep itself|
|24|`kill $!`|Send SIGTERM to the process|
|25|`kill -STOP $!` / `kill -CONT $!`|Pause / resume a process|
|26|`top -bn1 \| head -15`|Snapshot of system and process load|
|27|`cat > logs/app.log <<'EOF' ... EOF`|Create the sample log with a heredoc|
|28|`grep ERROR logs/app.log`|Show lines matching a pattern|
|29|`grep -c ERROR logs/app.log`|Count matching lines|
|30|`grep -i -n db logs/app.log`|Case-insensitive match with line numbers|
|31|`grep -v INFO logs/app.log`|Show lines not matching|
|32|`awk '{print $3}' logs/app.log \| sort \| uniq -c \| sort -nr`|Count log levels, most frequent first|
|33|`grep ERROR logs/app.log \| wc -l`|Count errors via a pipe|
|34|`grep ERROR logs/app.log > logs/errors.txt`|Redirect stdout to a file|
|35|`echo "extra" >> logs/errors.txt`|Append to a file|
|36|`ls nofile 2> logs/err.out`|Redirect stderr to a file|
|37|`chmod +x logsummary.sh`|Make the script executable|
|38|`./logsummary.sh logs/app.log`|Run the script on the log|
|39|`./logsummary.sh; echo "exit=$?"`|Trigger the usage error and read the exit code|
|40|`./logsummary.sh missing.log; echo "exit=$?"`|Trigger the not-found error and read the exit code|
|41|`history \| tail -40`|Show recent commands as proof of session|



