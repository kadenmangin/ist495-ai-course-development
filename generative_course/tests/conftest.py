"""pytest configuration shared by every test in this folder.

pytest loads this file automatically before running the tests. Its only job is to make the site build
helpers (the modules in scripts/site) importable, so tests can write `import plan` or `import bank`."""
import os
import sys

# ROOT is the generative_course folder (one level above this tests folder).
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
# Put scripts/site first on the import path so its modules (plan, bank, flow, ...) are found by the tests.
sys.path.insert(0, os.path.join(ROOT, "scripts", "site"))
