import subprocess
import os
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

try:
 subprocess.Popen([sys.executable, os.path.join(BASE_DIR, "auth_service","run.py")])
except Exception as e:
 print(f"Erro(auth_service): {e}")
try:
 subprocess.Popen([sys.executable, os.path.join(BASE_DIR, "user_service","run.py")])
except Exception as e:
 print(f"Erro(user_service): {e}")
try:
 subprocess.Popen([sys.executable, os.path.join(BASE_DIR, "guest_service","run.py")])
except Exception as e:
 print(f"Erro(guest_service): {e}")
try:
 subprocess.Popen([sys.executable, os.path.join(BASE_DIR, "checkin_service","run.py")])
except Exception as e:
 print(f"Erro(checkin_service): {e}")