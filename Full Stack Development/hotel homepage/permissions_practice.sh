#!/bin/bash
# Practice: file permissions. Run: bash permissions_practice.sh
mkdir -p ~/perm_test && cd ~/perm_test || exit 1
touch notes.txt script.sh
echo "hello" > notes.txt

echo "--- default permissions"
ls -l

echo "--- chmod symbolic: owner +x on script.sh"
chmod u+x script.sh
ls -l script.sh

echo "--- chmod numeric: 640 on notes.txt (rw- r-- ---)"
chmod 640 notes.txt
ls -l notes.txt

echo "--- remove write for group/others, add read for all"
chmod go-w,a+r notes.txt
ls -l notes.txt

echo "--- change owner/group (needs sudo)"
sudo chown "$USER":"$USER" notes.txt
ls -l notes.txt

echo "--- umask (default permission mask)"
umask
