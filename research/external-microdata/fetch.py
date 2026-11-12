"""Download the source files into a directory outside the repository.

    python fetch.py /tmp/microdata

Each source lands in its own subdirectory. Archives are unpacked there. Nothing
is written inside the repository, and nothing downloaded is executed: the
files are data, read with ``pyreadstat``.
"""

from __future__ import annotations

import json
import sys
import urllib.request
import zipfile
from pathlib import Path

TALIS_TEACHERS = (
    "https://webfs.oecd.org/talis/2024/core/TALIS2024_teachers_NoESE_SPSS.zip"
)
TOWS_RECORD = "https://zenodo.org/api/records/22081410"


def _download(url: str, target: Path) -> None:
    if target.exists():
        print(f"have {target}")
        return
    print(f"get  {url}")
    with urllib.request.urlopen(url, timeout=600) as response, target.open("wb") as out:
        while chunk := response.read(1 << 20):
            out.write(chunk)


def _unpack(archive: Path, into: Path) -> None:
    with zipfile.ZipFile(archive) as bundle:
        for member in bundle.namelist():
            # Refuse a member that would land outside its directory.
            resolved = (into / member).resolve()
            if not str(resolved).startswith(str(into.resolve())):
                raise ValueError(f"{archive}: unsafe member {member}")
        bundle.extractall(into)


def fetch(root: Path) -> None:
    talis = root / "talis2024"
    talis.mkdir(parents=True, exist_ok=True)
    archive = talis / "teachers_spss.zip"
    _download(TALIS_TEACHERS, archive)
    _unpack(archive, talis / "x")

    tows = root / "tows"
    tows.mkdir(parents=True, exist_ok=True)
    with urllib.request.urlopen(TOWS_RECORD, timeout=60) as response:
        record = json.load(response)
    for entry in record["files"]:
        name = entry["key"].replace(" ", "_")
        _download(entry["links"]["self"], tows / name)
        if name.endswith(".zip"):
            _unpack(tows / name, tows / "x" / name[: -len(".zip")])


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("usage: fetch.py <download-directory>")
    fetch(Path(sys.argv[1]))
