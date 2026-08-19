import subprocess

git_cmd = r"C:\Users\karth\AppData\Local\MinGit\cmd\git.exe"

def run_git(args):
    res = subprocess.run([git_cmd] + args, capture_output=True, text=True, cwd=r"c:\Users\karth\OneDrive\Desktop\MERN")
    print(f">> git {' '.join(args)}")
    if res.stdout:
        print(res.stdout.strip())
    if res.stderr:
        print(res.stderr.strip())
    return res

run_git(["config", "user.name", "DOOMEDIC Developer"])
run_git(["config", "user.email", "dev@doomedic.ai"])
run_git(["add", "."])
run_git(["commit", "-m", "feat: DOOMEDIC Intelligence for Life - 10-screen ultra-futuristic platform"])
run_git(["branch", "-M", "main"])
run_git(["status"])
