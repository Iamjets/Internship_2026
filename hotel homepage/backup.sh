#!/bin/bash
# Usage: ./backup.sh <source_dir> [destination_dir]
# Creates a timestamped .tar.gz backup of a folder.

if [ $# -lt 1 ]; then
  echo "Usage: $0 <source_dir> [destination_dir]"
  exit 1
fi

SRC="$1"
DEST="${2:-$HOME/backups}"

if [ ! -d "$SRC" ]; then
  echo "Error: '$SRC' is not a directory."
  exit 1
fi

mkdir -p "$DEST"
STAMP=$(date +%Y%m%d_%H%M%S)
FILE="$DEST/$(basename "$SRC")_$STAMP.tar.gz"

if tar -czf "$FILE" -C "$(dirname "$SRC")" "$(basename "$SRC")"; then
  echo "Backup created: $FILE"
else
  echo "Backup failed."
  exit 1
fi

# keep only the 5 newest backups of this folder
ls -1t "$DEST"/"$(basename "$SRC")"_*.tar.gz | tail -n +6 | while read -r old; do
  rm -- "$old" && echo "Removed old backup: $old"
done
