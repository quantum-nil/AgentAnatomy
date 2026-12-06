"""Unit and HTTP integration tests for The AI Agent Landscape."""

import json
import os
import threading
import unittest
from urllib.request import urlopen

os.environ["QUIET_SERVER"] = "1"

from app import create_server
from data.report_data import get_full_report


class TestReportData(unittest.TestCase):
    """Verify exact data counts and integrity from the research report."""

    def setUp(self):
        self.report = get_full_report()

    def test_ranking_count_and_scores(self):
        items = self.report["ranking"]["items"]
        self.assertEqual(len(items), 16)
        self.assertEqual(items[0]["rank"], 1)
        self.assertEqual(items[0]["agent"], "ChatGPT Work + Codex / GPT-6.2 Sol")
        self.assertAlmostEqual(items[0]["weighted_score"], 9.56, places=2)
        for item in items:
            expected = round(0.60 * item["importance"] + 0.40 * item["value_for_cost"], 2)
            self.assertAlmostEqual(item["weighted_score"], expected, places=2)

    def test_sections_completeness(self):
        self.assertEqual(len(self.report["agent_principle"]["layers"]), 4)
        self.assertEqual(len(self.report["providers"]), 6)
        total_models = sum(len(p["models"]) for p in self.report["providers"])
        self.assertEqual(total_models, 25)
        self.assertEqual(len(self.report["platforms"]), 14)
        self.assertEqual(len(self.report["specialist_media"]), 3)
        self.assertEqual(len(self.report["capability_map"]), 12)
        self.assertEqual(len(self.report["practical_combinations"]), 6)
        self.assertEqual(len(self.report["timeline"]), 29)
        self.assertEqual(len(self.report["price_snapshot"]["items"]), 19)
        self.assertEqual(len(self.report["safeguards"]), 7)
        self.assertEqual(len(self.report["evaluation_protocol"]), 7)
        self.assertEqual(len(self.report["sources"]), 38)


class TestServerEndpoints(unittest.TestCase):
    """Verify HTTP server serves HTML and JSON API endpoints."""

    @classmethod
    def setUpClass(cls):
        cls.server = create_server("127.0.0.1", 0)
        cls.port = cls.server.server_address[1]
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()

    def test_api_report_endpoint(self):
        with urlopen(f"http://127.0.0.1:{self.port}/api/report") as resp:
            self.assertEqual(resp.status, 200)
            self.assertIn("application/json", resp.headers["Content-Type"])
            data = json.loads(resp.read().decode("utf-8"))
            self.assertEqual(data["meta"]["title"], "AGENATOMY")
            self.assertEqual(data["meta"]["subtitle"], "The Agent Anatomy that builds future.")
            self.assertEqual(len(data["ranking"]["items"]), 16)

    def test_root_serves_html(self):
        with urlopen(f"http://127.0.0.1:{self.port}/") as resp:
            self.assertEqual(resp.status, 200)
            html = resp.read().decode("utf-8")
            self.assertIn("AGENATOMY", html)


if __name__ == "__main__":
    unittest.main()
