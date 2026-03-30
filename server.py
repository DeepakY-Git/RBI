#!/usr/bin/env python3
import json
import mimetypes
import sqlite3
from datetime import datetime
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

ROOT = Path(__file__).resolve().parent
DB_DIR = ROOT / "data"
DB_PATH = DB_DIR / "prep.db"


def init_db() -> None:
    DB_DIR.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS plans (
            date TEXT PRIMARY KEY,
            block1 TEXT NOT NULL,
            block2 TEXT NOT NULL,
            block3 TEXT NOT NULL,
            updated_at TEXT NOT NULL
        )
        """
    )
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS mocks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            subject TEXT NOT NULL,
            score INTEGER NOT NULL,
            total INTEGER NOT NULL,
            taken_at TEXT NOT NULL
        )
        """
    )
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS exam_attempts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            mode TEXT NOT NULL,
            score REAL NOT NULL,
            correct INTEGER NOT NULL,
            wrong INTEGER NOT NULL,
            unattempted INTEGER NOT NULL,
            total INTEGER NOT NULL,
            section_breakdown TEXT,
            taken_at TEXT NOT NULL
        )
        """
    )
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS reported_questions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            source TEXT NOT NULL,
            question TEXT NOT NULL,
            selected TEXT,
            correct TEXT,
            created_at TEXT NOT NULL
        )
        """
    )
    cols = [r[1] for r in conn.execute("PRAGMA table_info(exam_attempts)").fetchall()]
    if "section_breakdown" not in cols:
        conn.execute("ALTER TABLE exam_attempts ADD COLUMN section_breakdown TEXT")
    conn.commit()
    conn.close()


def db_conn() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/api/health":
            return self.send_json({"ok": True, "db": str(DB_PATH)})

        if path == "/api/progress/plan":
            date = parse_qs(parsed.query).get("date", [datetime.utcnow().date().isoformat()])[0]
            conn = db_conn()
            row = conn.execute(
                "SELECT date, block1, block2, block3, updated_at FROM plans WHERE date = ?",
                (date,),
            ).fetchone()
            conn.close()
            return self.send_json({"plan": dict(row) if row else None})

        if path == "/api/progress/mocks":
            conn = db_conn()
            rows = conn.execute(
                "SELECT subject, score, total, taken_at FROM mocks ORDER BY id DESC LIMIT 20"
            ).fetchall()
            conn.close()
            return self.send_json({"mocks": [dict(r) for r in rows]})

        if path == "/api/progress/exam-attempts":
            conn = db_conn()
            rows = conn.execute(
                """
                SELECT mode, score, correct, wrong, unattempted, total, section_breakdown, taken_at
                FROM exam_attempts
                ORDER BY id DESC
                LIMIT 20
                """
            ).fetchall()
            conn.close()
            return self.send_json({"attempts": [dict(r) for r in rows]})

        if path == "/api/progress/reported-questions":
            conn = db_conn()
            rows = conn.execute(
                """
                SELECT source, question, selected, correct, created_at
                FROM reported_questions
                ORDER BY id DESC
                LIMIT 30
                """
            ).fetchall()
            conn.close()
            return self.send_json({"reports": [dict(r) for r in rows]})

        return self.serve_static(path)

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path
        body = self.read_json_body()
        if body is None:
            return

        if path == "/api/progress/plan":
            required = ["date", "block1", "block2", "block3"]
            if any(k not in body for k in required):
                return self.send_json({"error": "Missing fields"}, status=400)

            now = datetime.utcnow().isoformat(timespec="seconds")
            conn = db_conn()
            conn.execute(
                """
                INSERT INTO plans(date, block1, block2, block3, updated_at)
                VALUES(?, ?, ?, ?, ?)
                ON CONFLICT(date) DO UPDATE SET
                  block1 = excluded.block1,
                  block2 = excluded.block2,
                  block3 = excluded.block3,
                  updated_at = excluded.updated_at
                """,
                (body["date"], body["block1"], body["block2"], body["block3"], now),
            )
            conn.commit()
            conn.close()
            return self.send_json({"ok": True})

        if path == "/api/progress/mock":
            required = ["subject", "score", "total"]
            if any(k not in body for k in required):
                return self.send_json({"error": "Missing fields"}, status=400)

            conn = db_conn()
            conn.execute(
                "INSERT INTO mocks(subject, score, total, taken_at) VALUES(?, ?, ?, ?)",
                (
                    str(body["subject"]),
                    int(body["score"]),
                    int(body["total"]),
                    datetime.utcnow().isoformat(timespec="seconds"),
                ),
            )
            conn.commit()
            conn.close()
            return self.send_json({"ok": True})

        if path == "/api/progress/exam-attempt":
            required = ["mode", "score", "correct", "wrong", "unattempted", "total"]
            if any(k not in body for k in required):
                return self.send_json({"error": "Missing fields"}, status=400)

            conn = db_conn()
            conn.execute(
                """
                INSERT INTO exam_attempts(mode, score, correct, wrong, unattempted, total, section_breakdown, taken_at)
                VALUES(?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    str(body["mode"]),
                    float(body["score"]),
                    int(body["correct"]),
                    int(body["wrong"]),
                    int(body["unattempted"]),
                    int(body["total"]),
                    json.dumps(body.get("sectionBreakdown", {})),
                    datetime.utcnow().isoformat(timespec="seconds"),
                ),
            )
            conn.commit()
            conn.close()
            return self.send_json({"ok": True})

        if path == "/api/progress/report-question":
            required = ["source", "question", "selected", "correct"]
            if any(k not in body for k in required):
                return self.send_json({"error": "Missing fields"}, status=400)

            conn = db_conn()
            conn.execute(
                """
                INSERT INTO reported_questions(source, question, selected, correct, created_at)
                VALUES(?, ?, ?, ?, ?)
                """,
                (
                    str(body["source"]),
                    str(body["question"]),
                    str(body["selected"]),
                    str(body["correct"]),
                    datetime.utcnow().isoformat(timespec="seconds"),
                ),
            )
            conn.commit()
            conn.close()
            return self.send_json({"ok": True})

        return self.send_json({"error": "Not found"}, status=404)

    def serve_static(self, path: str):
        if path == "/":
            path = "/index.html"

        safe_path = path.lstrip("/")
        file_path = (ROOT / safe_path).resolve()

        if not str(file_path).startswith(str(ROOT)) or not file_path.exists() or not file_path.is_file():
            return self.send_json({"error": "Not found"}, status=404)

        mime, _ = mimetypes.guess_type(str(file_path))
        content_type = mime or "application/octet-stream"
        raw = file_path.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def read_json_body(self):
        try:
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length) if length > 0 else b"{}"
            return json.loads(raw.decode("utf-8"))
        except Exception:
            self.send_json({"error": "Invalid JSON"}, status=400)
            return None

    def send_json(self, payload, status=200):
        raw = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def log_message(self, fmt, *args):
        # Keep terminal output concise.
        return


def main():
    init_db()
    server = HTTPServer(("0.0.0.0", 5500), Handler)
    print("RBI Prep server running at http://localhost:5500")
    server.serve_forever()


if __name__ == "__main__":
    main()
