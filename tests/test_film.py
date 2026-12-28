"""This film's declaration and scripts on the engine release that the lock pins."""

import importlib.metadata
import re
import tomllib
from pathlib import Path

import filmkit
import filmkit.api as api

# Han characters and CJK or full-width punctuation.
CHINESE = re.compile(r"[\u3000-\u303f\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uff00-\uffef]")
# The release the lock pins the engine to, by its tag.
ENGINE_SOURCE = re.compile(r"^https://github\.com/HengYangDS/filmkit\?tag=v([^#]+)#[0-9a-f]{40}$")


def test_the_declaration_loads_with_both_editions():
    assert api.editions() == ("zh", "en")
    assert tuple(api.film().editions) == api.editions()


def test_the_engine_is_the_release_the_lock_pins():
    lock = tomllib.loads((api.ROOT / "uv.lock").read_text())
    [engine] = [package for package in lock["package"] if package["name"] == "filmkit"]
    tag = ENGINE_SOURCE.match(engine["source"]["git"])
    assert tag is not None, engine["source"]
    assert tag.group(1) == engine["version"] == importlib.metadata.version("filmkit")
    # The engine is installed, not carried: its package lies outside the film's tracked tree.
    assert "site-packages" in Path(filmkit.__path__[0]).parts


def test_each_edition_declares_the_summary_its_player_shows():
    editions = api.film().editions
    assert CHINESE.search(editions["zh"].summary) is not None
    assert editions["en"].summary
    assert CHINESE.search(editions["en"].summary) is None


def test_the_declaration_holds_the_palette_of_the_players():
    assert api.film().player.model_dump() == {
        "background": "#0E1B20",
        "text": "#F6F1E8",
        "muted": "#C8CED0",
        "line": "#5F7680",
        "accent": "#CF6A52",
    }


def test_each_edition_folder_holds_its_declared_sources():
    # The engine renders each edition's player from the declaration, outside the edition's folder.
    for code in api.editions():
        folder = api.ROOT / api.Edition(code).places.folder
        assert sorted(path.name for path in folder.iterdir()) == [
            "film-script.json",
            "picture.json",
            "pronunciation.json",
            "readings.json",
            "voice-reference.json",
        ]
