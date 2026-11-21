"""Run with python tests/test_site.py from any working directory."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import unittest

ROOT = Path(__file__).resolve().parents[1]
PAGES = ("index.html", "about.html", "admission.html", "courses.html", "prinncipal.html")

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.elements = []
    def handle_starttag(self, tag, attrs):
        self.elements.append((tag, dict(attrs)))

class CollegePages(unittest.TestCase):
    def test_page_navigation_and_resources(self):
        for filename in PAGES:
            with self.subTest(page=filename):
                page = Page()
                page.feed((ROOT / filename).read_text(encoding="utf-8-sig"))
                ids = [a["id"] for _, a in page.elements if "id" in a]
                self.assertEqual(len(ids), len(set(ids)), "Duplicate HTML id")
                current = [a.get("href") for _, a in page.elements if a.get("aria-current") == "page"]
                self.assertEqual(current, [filename])
                for _, attrs in page.elements:
                    for attr in ("src", "href", "data-bs-target"):
                        value = (attrs.get(attr) or "").strip()
                        parsed = urlsplit(value)
                        if parsed.scheme or parsed.netloc:
                            continue
                        if parsed.path:
                            self.assertTrue((ROOT / unquote(parsed.path)).is_file(), value)
                        elif parsed.fragment:
                            self.assertIn(parsed.fragment, ids, value)

if __name__ == "__main__":
    unittest.main()
