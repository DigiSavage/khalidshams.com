import unittest
import xml.etree.ElementTree as ET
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

    def test_field_guide_is_linked_and_accessible(self):
        page = (ROOT / "dist/learn/rag-system/index.html").read_text()
        self.assertIn('id="field-guide"', page)
        self.assertIn('href="/rag/field-guide.svg"', page)
        self.assertIn('alt="RAG system field guide:', page)
        guide = ROOT / "dist/rag/field-guide.svg"
        self.assertTrue(guide.is_file())
        root = ET.parse(guide).getroot()
        self.assertEqual(root.attrib.get("viewBox"), "0 0 1600 1940")
        ns = {"svg": "http://www.w3.org/2000/svg"}
        self.assertIsNotNone(root.find("svg:title", ns))
        self.assertIsNotNone(root.find("svg:desc", ns))

    def test_azure_workshop_is_integrated_with_source_guides_and_proof_gates(self):
        page = (ROOT / "dist/learn/rag-system/index.html").read_text()
        self.assertIn('id="azure-build"', page)
        self.assertIn('href="/rag/workshop.css"', page)
        self.assertIn('src="/rag/workshop.js"', page)
        self.assertIn('value="knowledge"', page)
        self.assertIn('value="status"', page)
        self.assertIn('data-ws-check="mcp"', page)
        self.assertIn('https://learn.microsoft.com/azure/foundry/mcp/build-your-own-mcp-server', page)
        self.assertIn('https://learn.microsoft.com/azure/search/search-document-level-access-overview', page)
        self.assertEqual(page.count('data-ws-step="'), 8)
        self.assertEqual(page.count('data-ws-check="'), 8)
        self.assertTrue((ROOT / "dist/rag/workshop.css").is_file())
        self.assertTrue((ROOT / "dist/rag/workshop.js").is_file())

    def test_screen_walk_has_eight_configuration_views_and_source_links(self):
        page = (ROOT / "dist/learn/rag-system/index.html").read_text()
        self.assertIn('id="azure-screen-walk"', page)
        self.assertEqual(page.count('class="rag-screen-map"'), 8)
        self.assertIn('These are original screen maps, not Azure screenshots', page)
        self.assertIn('Import data', page)
        self.assertIn('/runtime/webhooks/mcp', page)
        self.assertIn('https://learn.microsoft.com/azure/app-service/configure-authentication-provider-aad', page)
        self.assertNotIn('{{SCREEN_WALK}}', page)

if __name__ == "__main__":
    unittest.main()
