"""Run the integration page in isolated headless Chromium without WebDriver."""
import argparse
import subprocess
import tempfile
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread, Event
import json

project = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--browser', required=True)
parser.add_argument('--suite', choices=['journey', 'exam-journey', 'revision-journey'], default='journey')
parser.add_argument('--browser-arg', action='append', default=[])
args = parser.parse_args()

finished = Event()
result = {}
report_script = b'''<script>
const resultNode = document.querySelector('output');
function reportResult() {
    const status = resultNode.dataset.status;
    if (status === 'passed' || status === 'failed') {
        fetch('/_result', {method:'POST',body:JSON.stringify({status, message:resultNode.textContent})});
    }
}
new MutationObserver(reportResult).observe(resultNode,{attributes:true,childList:true,subtree:true});
reportResult();
</script>'''

class TestServer(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/api/progress':
            self.send_response(503)
            self.send_header('Content-Type','application/json')
            self.end_headers()
            try:
                self.wfile.write(b'{"error":"not_configured"}')
            except ConnectionError:
                pass
        elif self.path == '/_test':
            body = (project / 'tests' / (args.suite+'.html')).read_bytes() + report_script
            self.send_response(200)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
        else:
            super().do_GET()

    def do_POST(self):
        if self.path != '/_result':
            self.send_error(404)
            return
        result.update(json.loads(self.rfile.read(int(self.headers['Content-Length']))))
        self.send_response(204)
        self.end_headers()
        finished.set()

    def log_message(self, *args):
        pass

with ThreadingHTTPServer(('127.0.0.1', 0), partial(TestServer, directory=project/'dist')) as server:
    Thread(target=server.serve_forever, daemon=True).start()
    with tempfile.TemporaryDirectory() as profile:
        command = [args.browser, '--headless', '--disable-gpu', '--disable-background-networking',
                   '--user-data-dir='+profile, *args.browser_arg,
                   'http://127.0.0.1:'+str(server.server_port)+'/_test']
        with subprocess.Popen(command, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL) as browser:
            try:
                for _ in range(120):
                    if finished.wait(0.5) or browser.poll() is not None:
                        break
                if not result:
                    result['message'] = f'Browser stopped or timed out before reporting (exit {browser.poll()}).'
            finally:
                if browser.poll() is None:
                    browser.terminate()
                browser.wait(timeout=10)
    server.shutdown()
print(result['message'])
raise SystemExit(0 if result.get('status') == 'passed' else 1)
