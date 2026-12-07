import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

class RagCourseIntegration(unittest.TestCase):
    def test_built_route_is_discoverable_and_has_no_placeholders(self):
        page = (ROOT / "dist/learn/rag-system/index.html").read_text()
        self.assertIn("Build the answer.", page)
        self.assertIn("/rag/engine.js", page)
        self.assertIn("data-rag-panel=\"7\"", page)
        self.assertNotIn("{{", page)
        self.assertIn("https://khalidshams.com/learn/rag-system/", (ROOT / "dist/sitemap.xml").read_text())
        self.assertIn("/learn/rag-system/", (ROOT / "dist/search.json").read_text())
        self.assertIn("/learn/rag-system/", (ROOT / "dist/learn/index.html").read_text())
        self.assertEqual((ROOT / "templates/masthead.html").read_text().count('href="/learn/rag-system/"'), 2)

if __name__ == "__main__":
    unittest.main()
