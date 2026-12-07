"""Lightweight Python web server for The AI Agent Landscape."""

import argparse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
from urllib.parse import urlparse

from data.report_data import (
    AGENT_PRINCIPLE,
    CAPABILITY_MAP,
    EVALUATION_PROTOCOL,
    EXECUTIVE_SUMMARY,
    FINAL_CONCLUSIONS,
    PLATFORMS,
    PRACTICAL_COMBINATIONS,
    PRICE_SNAPSHOT,
    PRICE_WARNING,
    PROVIDERS,
    RANKING,
    REPORT_META,
    SAFEGUARDS,
    SOURCES,
    SPECIALIST_MEDIA,
    TIMELINE_MILESTONES,
    get_full_report,
)

STATIC_DIR = Path(__file__).resolve().parent / "static"

API_ROUTES = {
    "/api/report": get_full_report,
    "/api/meta": lambda: REPORT_META,
    "/api/executive-summary": lambda: EXECUTIVE_SUMMARY,
    "/api/principle": lambda: AGENT_PRINCIPLE,
    "/api/ranking": lambda: RANKING,
    "/api/providers": lambda: PROVIDERS,
    "/api/platforms": lambda: PLATFORMS,
    "/api/media": lambda: SPECIALIST_MEDIA,
    "/api/capabilities": lambda: CAPABILITY_MAP,
    "/api/combinations": lambda: PRACTICAL_COMBINATIONS,
    "/api/timeline": lambda: TIMELINE_MILESTONES,
    "/api/pricing": lambda: {"warning": PRICE_WARNING, "items": PRICE_SNAPSHOT},
    "/api/safeguards": lambda: SAFEGUARDS,
    "/api/evaluation": lambda: EVALUATION_PROTOCOL,
    "/api/conclusions": lambda: FINAL_CONCLUSIONS,
    "/api/sources": lambda: SOURCES,
}


class LandscapeHandler(SimpleHTTPRequestHandler):
    """Serve static frontend assets and JSON report API endpoints."""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(STATIC_DIR), **kwargs)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path in API_ROUTES:
            payload = API_ROUTES[parsed.path]()
            body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(body)
            return

        if parsed.path == "/":
            self.path = "/index.html"
        super().do_GET()

    def end_headers(self):
        if self.path.endswith((".html", ".css", ".js", "/")):
            self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def log_message(self, format, *args):
        if os.environ.get("QUIET_SERVER") != "1":
            super().log_message(format, *args)


def create_server(host: str = "127.0.0.1", port: int = 8000) -> ThreadingHTTPServer:
    """Create and return the HTTP server instance."""
    return ThreadingHTTPServer((host, port), LandscapeHandler)


def main():
    parser = argparse.ArgumentParser(description="Run The AI Agent Landscape web server.")
    parser.add_argument("--host", default="127.0.0.1", help="Bind host (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=8000, help="Bind port (default: 8000)")
    args = parser.parse_args()

    server = create_server(args.host, args.port)
    print(f"Serving The AI Agent Landscape at http://{args.host}:{args.port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
