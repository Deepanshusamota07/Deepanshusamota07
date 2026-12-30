# Contribution snake

[snake.py](snake.py) reads the public GitHub contribution calendar and writes
[snake.svg](../snake.svg). Run `python3 scripts/snake.py` from the repository
root to preview a fresh animation. It needs internet access and the Python
standard library.

The [refresh workflow](../.github/workflows/snake.yml) is scheduled daily
at 04:17 UTC. GitHub may delay scheduled runs. To refresh sooner, open
**Actions → Refresh contribution snake → Run workflow**.

The workflow commits only when the SVG changes. GitHub credits those commits
to the Actions bot, so they do not increase your personal contribution count.
