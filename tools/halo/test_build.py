"""Checks for the halo in build.py. Run: python3 -m pytest tools/halo"""

from PIL import Image, ImageDraw

from build import halo


def test_halo_glows_just_outside_the_people_and_never_over_them() -> None:
    mask = Image.new("L", (400, 600), 0)
    ImageDraw.Draw(mask).rectangle((150, 200, 250, 400), fill=255)  # one person, centre
    alpha = halo(mask).getchannel("A")
    assert alpha.getpixel((200, 300)) == 0  # inside the person: no light on them
    assert alpha.getpixel((256, 300)) > 60  # just past their edge: bright
    assert alpha.getpixel((5, 5)) < 5  # far corner: nothing
