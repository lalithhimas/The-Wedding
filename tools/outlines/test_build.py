"""Checks for the outline clean-up in build.py. Run: python3 -m pytest tools/outlines"""

import math

from build import lines_for, resample, split_off_edges

SQUARE = [(0.3, 0.3), (0.7, 0.3), (0.7, 0.7), (0.3, 0.7)]


def test_outline_clear_of_the_border_stays_whole_and_closed() -> None:
    assert split_off_edges(SQUARE) == [(SQUARE, True)]


def test_border_stretch_is_cut_out_of_a_cropped_figure() -> None:
    # A figure cut off by the bottom of the photo: its two bottom corners sit on the border.
    cropped = [(0.3, 1.0), (0.3, 0.4), (0.5, 0.2), (0.7, 0.4), (0.7, 1.0)]
    assert split_off_edges(cropped) == [([(0.3, 0.4), (0.5, 0.2), (0.7, 0.4)], False)]


def test_resampled_points_are_evenly_spaced() -> None:
    points = resample([(0.0, 0.0), (1.0, 0.0), (1.0, 0.5)], closed=False, step=0.1)
    gaps = [math.dist(a, b) for a, b in zip(points, points[1:])]
    assert len(points) == 16
    assert all(abs(g - 0.1) < 1e-9 for g in gaps[:9])  # the corner gap cuts across, so it is shorter


def test_specks_are_dropped_and_lines_come_back_in_thousandths() -> None:
    speck = [(0.1, 0.1), (0.12, 0.1), (0.12, 0.12)]
    lines = lines_for(1.0, [speck, SQUARE])
    assert len(lines) == 1 and lines[0]["closed"]
    xs, ys = lines[0]["points"][0::2], lines[0]["points"][1::2]
    assert min(xs) >= 300 and max(xs) <= 700 and min(ys) >= 300 and max(ys) <= 700
