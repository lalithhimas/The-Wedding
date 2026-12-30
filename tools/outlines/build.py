"""Write outlines.js: the outlines of the people in each slide photo, traced by gold sparks on phones.

Run from the repository root on macOS 14 or later, naming every slide photo; each run rewrites the whole file:

    python3 tools/outlines/build.py images/album/cover.jpg images/album/invite.jpg images/album/date.jpg \
        images/album/lake-1.jpg images/album/muhurtham.jpg images/album/venue.jpg images/album/back.jpg

Rerun it after swapping a slide photo; a photo missing from the file simply gets no spark.
"""

from __future__ import annotations

import json
import math
import subprocess
import sys
from collections.abc import Sequence
from pathlib import Path
from typing import TypedDict

Point = tuple[float, float]


class Line(TypedDict):
    closed: bool
    points: list[int]  # x, y pairs in thousandths of the photo's width and height


class Traced(TypedDict):
    ratio: float  # width / height
    lines: list[Line]

TOOL = Path(__file__).with_name("outline.swift")
OUTPUT = Path("outlines.js")
EDGE = 0.01  # points this close to the photo's border belong to the border, not to a person
STEP = 0.008  # spacing of the saved points, in photo heights (about 7 px on a phone)
SMOOTH = 3  # points averaged on each side, to round off the polygon's corners
MIN_AREA = 0.004  # outlines enclosing less of the photo than this are specks, not people
MIN_LENGTH = 0.15  # in photo heights; shorter stretches are too brief for a spark to travel
MAX_LINES = 2  # one spark per person at most, for a couple standing apart


def on_edge(point: Point) -> bool:
    x, y = point
    return x < EDGE or x > 1 - EDGE or y < EDGE or y > 1 - EDGE


def area(polygon: Sequence[Point]) -> float:
    """Shoelace area in normalised units, which is the fraction of the photo the polygon covers."""
    pairs = zip(polygon, [*polygon[1:], polygon[0]])
    return abs(sum(x0 * y1 - x1 * y0 for (x0, y0), (x1, y1) in pairs)) / 2


def split_off_edges(polygon: Sequence[Point]) -> list[tuple[list[Point], bool]]:
    """Cut the stretches that run along the photo's border out of a closed outline.

    A person cropped by the frame should be traced along their body only, so each part between two border
    stretches becomes an open run. Returns (points, closed) pairs; an outline that never touches the border
    comes back whole and closed.
    """
    flags = [on_edge(p) for p in polygon]
    if not any(flags):
        return [(list(polygon), True)]
    start = flags.index(True)  # begin on the border, so no run wraps past the end of the list
    points, flags = [*polygon[start:], *polygon[:start]], [*flags[start:], *flags[:start]]
    runs: list[tuple[list[Point], bool]] = []
    current: list[Point] = []
    for point, edge in [*zip(points, flags), (points[0], True)]:
        if not edge:
            current.append(point)
            continue
        if len(current) > 1:
            runs.append((current, False))
        current = []
    return runs


def resample(points: Sequence[Point], closed: bool, step: float) -> list[Point]:
    """Points spaced evenly along the line, so a spark moving at a steady rate looks steady."""
    path = [*points, points[0]] if closed else list(points)
    out = [path[0]]
    need = step
    for (x0, y0), (x1, y1) in zip(path, path[1:]):
        length = math.hypot(x1 - x0, y1 - y0)
        travelled = 0.0
        while length - travelled >= need:
            travelled += need
            t = travelled / length
            out.append((x0 + (x1 - x0) * t, y0 + (y1 - y0) * t))
            need = step
        need -= length - travelled
    if closed and len(out) > 1 and math.dist(out[0], out[-1]) < step / 2:
        out.pop()
    return out


def smooth(points: Sequence[Point], closed: bool) -> list[Point]:
    n = len(points)
    out = []
    for i in range(n):
        window = [points[(i + k) % n] if closed else points[min(n - 1, max(0, i + k))] for k in range(-SMOOTH, SMOOTH + 1)]
        out.append((sum(x for x, _ in window) / len(window), sum(y for _, y in window) / len(window)))
    return out


def length(points: Sequence[Point], closed: bool) -> float:
    path = [*points, points[0]] if closed else list(points)
    return sum(math.dist(a, b) for a, b in zip(path, path[1:]))


def lines_for(ratio: float, outlines: Sequence[Sequence[Point]]) -> list[Line]:
    """Turn raw outlines (normalised photo coordinates) into the sparks' lines, longest first."""
    lines: list[tuple[float, bool, list[Point]]] = []
    for outline in outlines:
        if area(outline) < MIN_AREA:
            continue
        for run, closed in split_off_edges(outline):
            # Work in units of the photo's height, so spacing is even across and down the photo.
            even = resample([(x * ratio, y) for x, y in run], closed, STEP)
            if len(even) < 2 * SMOOTH + 2 or length(even, closed) < MIN_LENGTH:
                continue
            lines.append((length(even, closed), closed, smooth(even, closed)))
    lines.sort(key=lambda line: line[0], reverse=True)
    return [
        Line(closed=closed, points=[round(v * 1000) for x, y in points for v in (x / ratio, y)])
        for _, closed, points in lines[:MAX_LINES]
    ]


def trace(photo: Path) -> Traced:
    try:
        result = subprocess.run(["swift", str(TOOL), str(photo)], capture_output=True, text=True, check=True)
    except subprocess.CalledProcessError as error:
        raise SystemExit(f"{photo}: outline tool failed\n{error.stderr}") from error
    data = json.loads(result.stdout)
    outlines = [[(x, y) for x, y in outline] for outline in data["outlines"]]
    return Traced(ratio=round(data["ratio"], 4), lines=lines_for(data["ratio"], outlines))


def main(photos: Sequence[str]) -> None:
    if not photos:
        raise SystemExit(__doc__)
    found: dict[str, Traced] = {}
    for name in photos:
        photo = Path(name)
        if not photo.is_file():
            raise SystemExit(f"{photo}: no such photo")
        traced = trace(photo)
        found[photo.as_posix()] = traced
        print(f"{photo}: {len(traced['lines'])} line(s)")
    OUTPUT.write_text(
        "// Generated by tools/outlines/build.py; rerun it rather than editing by hand. The outlines of the people in\n"
        "// each slide photo, for the gold sparks that trace them on phones: x, y pairs in thousandths of the photo.\n"
        f"window.OUTLINES = {json.dumps(found, separators=(',', ':'))};\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main(sys.argv[1:])
