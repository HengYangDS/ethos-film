"""The picture's fonts map every character the film draws with them.

Text with a Chinese character is set in the Noto Sans CJK SC subsets, which hold only the
characters this film draws, and Latin-only text in the unmodified IBM Plex Sans.
"""

import json
from collections.abc import Iterator

import filmkit.api as api
import pytest
from fontTools.ttLib import TTFont


def strings(value: object) -> Iterator[str]:
    """Every string in a parsed JSON value."""
    if isinstance(value, str):
        yield value
    elif isinstance(value, dict):
        for item in value.values():
            yield from strings(item)
    elif isinstance(value, list):
        for item in value:
            yield from strings(item)


def written(code: str) -> set[str]:
    """Every character of an edition's script as the picture sets it in the marks of its
    language, without line breaks."""
    script = json.loads((api.ROOT / api.Edition(code).script).read_text(encoding="utf-8"))
    return {char for text in strings(script) for char in api.typeset(text, code)} - {"\n", "\t"}


def mapped(font: str) -> set[str]:
    """The characters a declared font maps to a glyph."""
    with TTFont(api.ROOT / font, lazy=True) as face:
        return {chr(code) for code in face.getBestCmap()}


def declared(family: str) -> list[str]:
    """The declared picture fonts whose file names begin with a family's name."""
    fonts = [f for f in api.film().picture.fonts if f.rsplit("/", 1)[-1].startswith(family)]
    assert fonts, family
    return fonts


@pytest.mark.parametrize("font", declared("noto-sans-cjk-sc-subset"))
def test_each_chinese_subset_maps_every_character_of_the_scripts_and_the_composition(font):
    composition = api.composition().read_text(encoding="utf-8")
    drawn = set(composition).union(*(written(code) for code in api.editions())) - {"\n"}
    assert sorted(drawn - mapped(font)) == []


@pytest.mark.parametrize("font", declared("ibm-plex-sans"))
def test_each_latin_font_maps_every_character_of_the_english_script(font):
    assert sorted(written("en") - mapped(font)) == []
