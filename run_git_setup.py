import subprocess
import os

git_cmd = r"C:\Users\karth\AppData\Local\MinGit\cmd\git.exe"

def run_git(args):
    res = subprocess.run([git_cmd] + args, capture_output=True, text=True, cwd=r"c:\Users\karth\OneDrive\Desktop\MERN")
    print(f">> git {' '.join(args)}")
    if res.stdout:
        print(res.stdout.strip())
    if res.stderr:
        print("ERR:", res.stderr.strip())
    return res

# 1. git init
run_git(["init"])

# 2. Check current remotes
res = run_git(["remote", "-v"])
if "origin" in res.stdout:
    run_git(["remote", "set-url", "origin", "https://github.com/vishalmiriyala9391-commits/DOOM.git"])
else:
    run_git(["remote", "add", "origin", "https://github.com/vishalmiriyala9391-commits/DOOM.git"])

# 3. Verify remote
run_git(["remote", "-v"])
