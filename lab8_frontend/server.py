"""Локальный стенд для проверки POST без сохранения полей."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
os.chdir(Path(__file__).parent)
class Demo(SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path != '/demo':
            return self.send_error(404)
        size = int(self.headers.get('Content-Length', 0))
        if not 0 < size <= 5_000_000:
            return self.send_error(413)
        self.rfile.read(size)
        body = 'Проверка POST пройдена. Данные не сохранены.'.encode()
        self.send_response(200)
        self.send_header('Content-Type', 'text/plain; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)
print('Откройте http://127.0.0.1:8000/')
ThreadingHTTPServer(('127.0.0.1', 8000), Demo).serve_forever()
