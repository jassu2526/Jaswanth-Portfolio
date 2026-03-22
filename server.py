import os
import socket
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

ROOT = os.path.dirname(os.path.abspath(__file__))
os.chdir(ROOT)

def pick_port(preferred: int) -> int:
    candidates = [preferred] + list(range( preferred + 1, preferred + 30)) + [0]
    for p in candidates:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(("", p))
                return s.getsockname()[1]
            except OSError:
                continue
    raise RuntimeError("No available port found")

preferred = int(os.environ.get("PORT", 5500))
port = pick_port(preferred)

class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        return

httpd = ThreadingHTTPServer(("", port), QuietHandler)
print(f"Serving on http://localhost:{port}/")
try:
    httpd.serve_forever()
except KeyboardInterrupt:
    pass
finally:
    httpd.server_close()
