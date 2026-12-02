#!/bin/bash
# Loops, conditions and pipes practice.

echo "--- for loop: list file sizes"
for f in *; do
  [ -f "$f" ] && echo "$f: $(wc -c < "$f") bytes"
done

echo "--- while loop: countdown"
n=3
while [ $n -gt 0 ]; do
  echo "$n"
  n=$((n - 1))
done

echo "--- pipes: 5 largest files here"
ls -lS | head -n 6

echo "--- pipes: count .sh files"
ls | grep -c '\.sh$'

echo "--- redirection: save listing to a file"
ls -l > listing.txt
cat listing.txt | wc -l
