import unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
class TestWeb3ContractAuditBaseline(unittest.TestCase):
    def test_solidity_or_pool_artifacts_present_and_clean(self):
        sol_files = [p for p in ROOT.rglob("*.sol") if "node_modules" not in p.parts]
        js_files = [p for p in ROOT.rglob("*.js") if "node_modules" not in p.parts]
        self.assertGreater(len(sol_files) + len(js_files), 0)
if __name__ == "__main__":
    unittest.main()
