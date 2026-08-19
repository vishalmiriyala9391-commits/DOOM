import urllib.request
import zipfile
import os
import subprocess

dest = r"C:\Users\karth\AppData\Local\MinGit"
zip_path = r"C:\Users\karth\AppData\Local\mingit.zip"

os.makedirs(dest, exist_ok=True)
url = "https://github.com/git-for-windows/git/releases/download/v2.44.0.windows.1/MinGit-2.44.0-64-bit.zip"

print(f"Downloading MinGit from {url}...")
urllib.request.urlretrieve(url, zip_path)
print("Download complete. Extracting...")

with zipfile.ZipFile(zip_path, 'r') as zip_ref:
    zip_ref.extractall(dest)

if os.path.exists(zip_path):
    os.remove(zip_path)

git_exe = os.path.join(dest, "cmd", "git.exe")
print(f"MinGit ready at: {git_exe}")

# Test git version
res = subprocess.run([git_exe, "--version"], capture_output=True, text=True)
print("Git output:", res.stdout.strip())
