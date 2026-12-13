#!/usr/bin/env python3
"""StellarQuest local web server with themed Markdown viewer and catalog API."""

from __future__ import annotations

import argparse
import html
import http.server
import json
import mimetypes
import os
import posixpath
import re
import sys
import threading
import urllib.parse
import webbrowser
from pathlib import Path
from typing import Any

DEFAULT_PORT = 8848
DEFAULT_BIND = "127.0.0.1"

# Ordered metadata matching assets/project-nav.js and each subproject's theme CSS.
PROJECT_META: dict[str, dict[str, Any]] = {
    "NativeEnglishReader": {
        "name": "Native English Reader",
        "firstLesson": "lessons/0001-doc-skeleton.html",
        "accent": {
            "dark": "#7aa2e3",
            "darkSoft": "#1a2940",
            "light": "#2563eb",
            "lightSoft": "#dbeafe",
        },
    },
    "git-teach": {
        "name": "Git",
        "firstLesson": "lessons/0001-three-areas.html",
        "accent": {
            "dark": "#d99262",
            "darkSoft": "#3d2110",
            "light": "#c2410c",
            "lightSoft": "#ffedd5",
        },
    },
    "CppMemorySafety": {
        "name": "C++ Memory Safety",
        "firstLesson": "lessons/0001-descriptor-is-not-resource.html",
        "accent": {
            "dark": "#6bb8b2",
            "darkSoft": "#133836",
            "light": "#0f766e",
            "lightSoft": "#ccfbf1",
        },
    },
    "cppthread": {
        "name": "C++ Thread",
        "firstLesson": "lessons/0001-thread-object-vs-execution.html",
        "accent": {
            "dark": "#6ec4a3",
            "darkSoft": "#11382a",
            "light": "#059669",
            "lightSoft": "#d1fae5",
        },
    },
    "GrokingCppEngineering": {
        "name": "Grokking C++ Engineering",
        "firstLesson": "lessons/0001-design-seams-before-code.html",
        "accent": {
            "dark": "#a996e0",
            "darkSoft": "#281f47",
            "light": "#6d28d9",
            "lightSoft": "#ede9fe",
        },
    },
    "docker": {
        "name": "Docker",
        "firstLesson": "lessons/0001-why-docker.html",
        "accent": {
            "dark": "#6eb5d9",
            "darkSoft": "#0c354c",
            "light": "#0284c7",
            "lightSoft": "#e0f2fe",
        },
    },
    "google-cpp-style": {
        "name": "Google C++ Style",
        "firstLesson": "lessons/0001-self-contained-headers.html",
        "accent": {
            "dark": "#7baaf7",
            "darkSoft": "#1e3a5f",
            "light": "#1a73e8",
            "lightSoft": "#e8f0fe",
        },
    },
    "AgenticEngineering": {
        "name": "Agentic Engineering",
        "firstLesson": "lessons/0001-intent-and-boundaries.html",
        "accent": {
            "dark": "#38bdf8",
            "darkSoft": "#132a3a",
            "light": "#0284c7",
            "lightSoft": "#e0f2fe",
        },
    },
}

DEFAULT_ACCENT = {
    "dark": "#7aa2e3",
    "darkSoft": "#1a2940",
    "light": "#2563eb",
    "lightSoft": "#dbeafe",
}

DOC_PRIORITY = [
    "MISSION.md",
    "LEARNING-STATE.md",
    "NOTES.md",
    "RESOURCES.md",
    "LESSONS.md",
    "AGENTS.md",
]

EXTRA_DIRS = ["labs", "docs", "homework", "research", "materials", "tools"]
SKIP_DIRS = {"assets", "node_modules"}

UTF8_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".htm": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".mjs": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".md": "text/markdown; charset=utf-8",
    ".markdown": "text/markdown; charset=utf-8",
    ".txt": "text/plain; charset=utf-8",
    ".svg": "image/svg+xml; charset=utf-8",
    ".xml": "application/xml; charset=utf-8",
}

TITLE_RE = re.compile(r"<title[^>]*>(.*?)</title>", re.IGNORECASE | re.DOTALL)
H1_RE = re.compile(r"<h1[^>]*>(.*?)</h1>", re.IGNORECASE | re.DOTALL)
TAG_RE = re.compile(r"<[^>]+>")
MD_HEADING_RE = re.compile(r"^\s{0,3}#{1,6}\s+(.+?)\s*$", re.MULTILINE)
CLOSING_SCRIPT_RE = re.compile(r"</script", re.IGNORECASE)


def strip_md_inline(text: str) -> str:
    text = re.sub(r"!\[([^\]]*)\]\([^)]+\)", r"\1", text)
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    text = re.sub(r"[`*_~]+", "", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def extract_html_title(path: Path) -> str:
    try:
        chunk = path.read_text(encoding="utf-8", errors="replace")[:8192]
    except OSError:
        return path.stem
    for pattern in (TITLE_RE, H1_RE):
        match = pattern.search(chunk)
        if match:
            raw = TAG_RE.sub("", match.group(1))
            title = html.unescape(re.sub(r"\s+", " ", raw)).strip()
            if title:
                return title
    return path.stem


def extract_md_title(path: Path) -> str:
    try:
        chunk = path.read_text(encoding="utf-8", errors="replace")[:4096]
    except OSError:
        return path.name
    match = MD_HEADING_RE.search(chunk)
    if match:
        title = strip_md_inline(match.group(1))
        if title:
            return title
    return path.stem


def extract_file_title(path: Path) -> str:
    suffix = path.suffix.lower()
    if suffix in {".html", ".htm"}:
        return extract_html_title(path)
    if suffix in {".md", ".markdown"}:
        return extract_md_title(path)
    return path.name


def extract_mission_summary(project_dir: Path) -> str:
    mission = project_dir / "MISSION.md"
    if not mission.is_file():
        return ""
    try:
        text = mission.read_text(encoding="utf-8", errors="replace")
    except OSError:
        return ""

    mission_title = ""
    why_lines: list[str] = []
    in_why = False
    for raw_line in text.splitlines():
        line = raw_line.strip()
        if not mission_title and line.startswith("# "):
            mission_title = re.sub(r"^#\s*Mission\s*[:：]\s*", "", line, flags=re.IGNORECASE)
            mission_title = strip_md_inline(mission_title.lstrip("# ").strip())
            continue
        if re.match(r"^##\s+Why\b", line, re.IGNORECASE):
            in_why = True
            continue
        if in_why:
            if line.startswith("#"):
                break
            if not line:
                if why_lines:
                    break
                continue
            why_lines.append(line)

    summary = strip_md_inline(" ".join(why_lines)) if why_lines else mission_title
    if len(summary) > 96:
        summary = summary[:93].rstrip(" ，,。.;；:：") + "…"
    return summary


def list_dir_items(directory: Path, project_id: str, subdir: str) -> list[dict[str, str]]:
    if not directory.is_dir():
        return []
    items = []
    for entry in sorted(directory.iterdir(), key=lambda p: p.name.lower()):
        if entry.name.startswith(".") or not entry.is_file():
            continue
        if entry.suffix.lower() not in {".html", ".htm", ".md", ".markdown"}:
            continue
        items.append(
            {
                "name": entry.name,
                "path": f"{project_id}/{subdir}/{entry.name}",
                "title": extract_file_title(entry),
            }
        )
    return items


def build_catalog(root_dir: Path) -> dict[str, Any]:
    ordered_ids = list(PROJECT_META.keys())
    discovered = []
    for entry in sorted(root_dir.iterdir(), key=lambda p: p.name.lower()):
        if not entry.is_dir():
            continue
        if entry.name.startswith(".") or entry.name in SKIP_DIRS or entry.name in PROJECT_META:
            continue
        if (entry / "lessons").is_dir() or (entry / "MISSION.md").is_file():
            discovered.append(entry.name)

    projects = []
    for project_id in ordered_ids + discovered:
        project_dir = root_dir / project_id
        if not project_dir.is_dir():
            continue

        meta = PROJECT_META.get(project_id, {})
        lessons = list_dir_items(project_dir / "lessons", project_id, "lessons")
        first_lesson = meta.get("firstLesson", "")
        if first_lesson and not (project_dir / first_lesson).is_file():
            first_lesson = ""
        if not first_lesson and lessons:
            first_lesson = f"lessons/{lessons[0]['name']}"

        top_md = [
            p
            for p in project_dir.iterdir()
            if p.is_file() and not p.name.startswith(".") and p.suffix.lower() in {".md", ".markdown"}
        ]
        priority_rank = {name.lower(): idx for idx, name in enumerate(DOC_PRIORITY)}
        top_md.sort(key=lambda p: (priority_rank.get(p.name.lower(), 999), p.name.lower()))
        docs = [
            {
                "name": p.name,
                "path": f"{project_id}/{p.name}",
                "title": extract_md_title(p),
            }
            for p in top_md
        ]

        reference = list_dir_items(project_dir / "reference", project_id, "reference")
        records = list_dir_items(project_dir / "learning-records", project_id, "learning-records")

        extras = []
        for extra_name in EXTRA_DIRS:
            extra_dir = project_dir / extra_name
            if extra_dir.is_dir():
                count = sum(1 for p in extra_dir.iterdir() if not p.name.startswith("."))
                if count > 0:
                    extras.append(
                        {
                            "name": extra_name,
                            "path": f"{project_id}/{extra_name}/",
                            "count": count,
                        }
                    )

        projects.append(
            {
                "id": project_id,
                "name": meta.get("name", project_id),
                "firstLesson": f"{project_id}/{first_lesson}" if first_lesson else "",
                "accent": meta.get("accent", DEFAULT_ACCENT),
                "description": extract_mission_summary(project_dir),
                "lessons": lessons,
                "docs": docs,
                "reference": reference,
                "records": records,
                "extras": extras,
            }
        )

    return {"projects": projects}


def format_size(size: int) -> str:
    if size < 1024:
        return f"{size} B"
    for unit in ("KB", "MB", "GB"):
        size_f = size / 1024.0
        if size_f < 1024.0 or unit == "GB":
            return f"{size_f:.1f} {unit}" if unit != "KB" or size_f < 10 else f"{int(round(size_f))} KB"
        size = int(size_f)
    return f"{size} B"


def build_breadcrumbs(rel_parts: list[str], is_dir: bool) -> str:
    crumbs = ['<a href="/">StellarQuest</a>']
    acc: list[str] = []
    for idx, part in enumerate(rel_parts):
        acc.append(urllib.parse.quote(part))
        is_last = idx == len(rel_parts) - 1
        label = html.escape(part)
        if is_last and not is_dir:
            crumbs.append(f'<span class="md-crumb-current">{label}</span>')
        else:
            href = "/" + "/".join(acc) + "/"
            crumbs.append(f'<a href="{href}">{label}</a>')
    return '<span class="md-crumb-sep" aria-hidden="true">/</span>'.join(crumbs)


def accent_style_for_parts(rel_parts: list[str]) -> str:
    if not rel_parts:
        return ""
    meta = PROJECT_META.get(rel_parts[0])
    if not meta:
        return ""
    accent = meta["accent"]
    return (
        "<style>"
        f":root{{--accent:{accent['dark']};--accent-soft:{accent['darkSoft']};}}"
        f"html[data-theme='light']{{--accent:{accent['light']};--accent-soft:{accent['lightSoft']};}}"
        "</style>"
    )


def render_markdown_shell(file_path: Path, rel_parts: list[str]) -> bytes:
    source = file_path.read_text(encoding="utf-8", errors="replace")
    safe_source = CLOSING_SCRIPT_RE.sub(r"<\/script", source)
    title = extract_md_title(file_path) or file_path.name
    project_name = PROJECT_META.get(rel_parts[0], {}).get("name", "") if rel_parts else ""
    page_title = f"{title} · {project_name}" if project_name else f"{title} · StellarQuest"
    breadcrumbs = build_breadcrumbs(rel_parts, is_dir=False)
    accent_style = accent_style_for_parts(rel_parts)

    document = f"""<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{html.escape(page_title)}</title>
  <link rel="stylesheet" href="/assets/lesson-base.css">
  <link rel="stylesheet" href="/assets/theme-toggle.css">
  <link rel="stylesheet" href="/assets/md-viewer.css">
  {accent_style}
  <script src="/assets/theme.js" defer></script>
  <script src="/assets/md-viewer.js" defer></script>
</head>
<body>
  <main class="wrap md-shell">
    <header class="md-topbar">
      <nav class="md-breadcrumbs" aria-label="路径导航">{breadcrumbs}</nav>
      <div class="md-actions">
        <button type="button" id="sq-md-toggle" class="md-btn" aria-pressed="false">查看原文</button>
        <a class="md-btn md-btn--ghost" href="?raw=1" target="_blank" rel="noopener">Raw UTF-8</a>
      </div>
    </header>
    <nav id="sq-md-toc" class="md-toc" hidden></nav>
    <article id="sq-md-content" class="md-body"></article>
    <pre id="sq-md-raw" class="md-raw" hidden></pre>
  </main>
  <script type="text/plain" id="sq-md-source">{safe_source}</script>
</body>
</html>
"""
    return document.encode("utf-8")


def file_badge(path: Path) -> str:
    if path.is_dir():
        return "DIR"
    ext = path.suffix.lower().lstrip(".")
    return (ext[:5] if ext else "FILE").upper()


def render_directory_listing(dir_path: Path, rel_parts: list[str]) -> bytes:
    entries = [p for p in dir_path.iterdir() if not p.name.startswith(".")]
    entries.sort(key=lambda p: (not p.is_dir(), p.name.lower()))

    title = "/" + "/".join(rel_parts) + "/" if rel_parts else "StellarQuest"
    breadcrumbs = build_breadcrumbs(rel_parts, is_dir=True)
    accent_style = accent_style_for_parts(rel_parts)

    rows: list[str] = []
    if rel_parts:
        parent_href = "/" + "/".join(urllib.parse.quote(p) for p in rel_parts[:-1])
        if parent_href != "/":
            parent_href += "/"
        rows.append(
            '<li class="dir-item dir-item--parent">'
            f'<a class="dir-link" href="{parent_href}">'
            '<span class="dir-badge">UP</span>'
            '<span class="dir-name">返回上一级 (..)</span>'
            '<span class="dir-meta"></span>'
            "</a></li>"
        )

    for entry in entries:
        is_dir = entry.is_dir()
        href = urllib.parse.quote(entry.name) + ("/" if is_dir else "")
        badge = file_badge(entry)
        try:
            meta = "目录" if is_dir else format_size(entry.stat().st_size)
        except OSError:
            meta = ""
        title_hint = ""
        if not is_dir and entry.suffix.lower() in {".html", ".htm", ".md", ".markdown"}:
            extracted = extract_file_title(entry)
            if extracted and extracted != entry.stem and extracted != entry.name:
                title_hint = f'<span class="dir-sub">{html.escape(extracted)}</span>'

        rows.append(
            f'<li class="dir-item {"dir-item--dir" if is_dir else ""}">'
            f'<a class="dir-link" href="{href}">'
            f'<span class="dir-badge">{html.escape(badge)}</span>'
            f'<span class="dir-main"><span class="dir-name">{html.escape(entry.name)}{"/" if is_dir else ""}</span>{title_hint}</span>'
            f'<span class="dir-meta">{html.escape(meta)}</span>'
            "</a></li>"
        )

    rows_html = "\n".join(rows) if rows else '<li class="dir-empty">该目录为空</li>'
    document = f"""<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{html.escape(title)} · StellarQuest</title>
  <link rel="stylesheet" href="/assets/lesson-base.css">
  <link rel="stylesheet" href="/assets/theme-toggle.css">
  <link rel="stylesheet" href="/assets/md-viewer.css">
  {accent_style}
  <script src="/assets/theme.js" defer></script>
</head>
<body>
  <main class="wrap md-shell">
    <header class="md-topbar">
      <nav class="md-breadcrumbs" aria-label="路径导航">{breadcrumbs}</nav>
      <div class="md-actions">
        <a class="md-btn md-btn--ghost" href="/">返回首页</a>
      </div>
    </header>
    <h1 class="dir-heading">{html.escape(rel_parts[-1] if rel_parts else "StellarQuest")}</h1>
    <ul class="dir-list">
      {rows_html}
    </ul>
  </main>
</body>
</html>
"""
    return document.encode("utf-8")


class StellarQuestServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = True

    def __init__(self, server_address: tuple[str, int], handler_cls: type, root_dir: Path) -> None:
        self.root_dir = root_dir.resolve()
        super().__init__(server_address, handler_cls)


class StellarQuestHandler(http.server.BaseHTTPRequestHandler):
    server: StellarQuestServer

    def log_message(self, format: str, *args: Any) -> None:
        # Concise request logging; flush promptly.
        sys.stderr.write(f"[{self.log_date_time_string()}] {format % args}\n")

    def send_bytes(self, status: int, content_type: str, body: bytes, head_only: bool = False) -> None:
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        if not head_only and body:
            self.wfile.write(body)

    def send_error_text(self, status: int, message: str, head_only: bool = False) -> None:
        body = f"{status} {message}\n".encode("utf-8")
        self.send_bytes(status, "text/plain; charset=utf-8", body, head_only=head_only)

    def resolve_safe_path(self, raw_path: str) -> tuple[Path | None, list[str]]:
        decoded = urllib.parse.unquote(raw_path)
        if "\x00" in decoded:
            return None, []
        normalized = posixpath.normpath(decoded)
        # Reject traversal attempts if the raw request tried to climb above root.
        raw_parts = [p for p in decoded.split("/") if p]
        if ".." in raw_parts:
            return None, []

        rel_parts = [p for p in normalized.split("/") if p and p != "."]
        root = self.server.root_dir
        target = (root.joinpath(*rel_parts) if rel_parts else root).resolve()
        if not target.is_relative_to(root):
            return None, []
        return target, rel_parts

    def handle_request(self, head_only: bool = False) -> None:
        parsed = urllib.parse.urlsplit(self.path)
        query = urllib.parse.parse_qs(parsed.query)

        if parsed.path == "/_sq/catalog.json":
            payload = json.dumps(build_catalog(self.server.root_dir), ensure_ascii=False).encode("utf-8")
            self.send_bytes(200, "application/json; charset=utf-8", payload, head_only=head_only)
            return

        target, rel_parts = self.resolve_safe_path(parsed.path)
        if target is None:
            self.send_error_text(403, "Forbidden", head_only=head_only)
            return

        if not target.exists():
            self.send_error_text(404, "Not Found", head_only=head_only)
            return

        if target.is_dir():
            if not parsed.path.endswith("/"):
                self.send_response(301)
                self.send_header("Location", parsed.path + "/" + ("?" + parsed.query if parsed.query else ""))
                self.end_headers()
                return

            index_file = target / "index.html"
            if index_file.is_file():
                body = index_file.read_bytes()
                self.send_bytes(200, "text/html; charset=utf-8", body, head_only=head_only)
                return

            body = render_directory_listing(target, rel_parts)
            self.send_bytes(200, "text/html; charset=utf-8", body, head_only=head_only)
            return

        suffix = target.suffix.lower()
        if suffix in {".md", ".markdown"}:
            if query.get("raw") == ["1"]:
                body = target.read_bytes()
                self.send_bytes(200, "text/markdown; charset=utf-8", body, head_only=head_only)
                return
            body = render_markdown_shell(target, rel_parts)
            self.send_bytes(200, "text/html; charset=utf-8", body, head_only=head_only)
            return

        content_type = UTF8_TYPES.get(suffix)
        if not content_type:
            guessed, _ = mimetypes.guess_type(target.name)
            if guessed and guessed.startswith("text/"):
                content_type = f"{guessed}; charset=utf-8"
            else:
                content_type = guessed or "application/octet-stream"

        try:
            body = target.read_bytes()
        except OSError:
            self.send_error_text(500, "Read Error", head_only=head_only)
            return
        self.send_bytes(200, content_type, body, head_only=head_only)

    def do_GET(self) -> None:
        self.handle_request(head_only=False)

    def do_HEAD(self) -> None:
        self.handle_request(head_only=True)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    default_root = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(description="Start the StellarQuest local learning portal.")
    parser.add_argument("-p", "--port", type=int, default=DEFAULT_PORT, help=f"Port to listen on (default: {DEFAULT_PORT})")
    parser.add_argument("-b", "--bind", default=DEFAULT_BIND, help=f"Bind address (default: {DEFAULT_BIND})")
    parser.add_argument("-d", "--directory", type=Path, default=default_root, help="Repository root directory")
    parser.add_argument("--no-open", action="store_true", help="Do not automatically open the browser")
    parser.add_argument(
        "--export-catalog",
        nargs="?",
        const="assets/catalog.json",
        default=None,
        help="Export static catalog JSON to the given path (default: assets/catalog.json) and exit",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv)
    root_dir = args.directory.resolve()
    if not root_dir.is_dir():
        print(f"Error: directory not found: {root_dir}", file=sys.stderr)
        return 1

    if args.export_catalog is not None:
        out_path = Path(args.export_catalog)
        if not out_path.is_absolute():
            out_path = root_dir / out_path
        out_path.parent.mkdir(parents=True, exist_ok=True)
        payload = json.dumps(build_catalog(root_dir), ensure_ascii=False, indent=2) + "\n"
        out_path.write_text(payload, encoding="utf-8")
        print(f"Exported catalog to {out_path}")
        return 0

    try:
        server = StellarQuestServer((args.bind, args.port), StellarQuestHandler, root_dir)
    except OSError as exc:
        print(f"Error: could not bind {args.bind}:{args.port} ({exc})", file=sys.stderr)
        return 1

    host_for_url = "localhost" if args.bind in {"127.0.0.1", "0.0.0.0", "::"} else args.bind
    url = f"http://{host_for_url}:{args.port}/"
    print(f"StellarQuest portal running at {url}")
    print(f"Serving directory: {root_dir}")
    print("Press Ctrl+C to stop.")

    if not args.no_open:
        timer = threading.Timer(0.25, webbrowser.open, args=(url,))
        timer.daemon = True
        timer.start()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down StellarQuest server.")
    finally:
        server.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
