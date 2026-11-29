"""This film's release record and the film-bound sources its declaration names.

`filmkit verify --release` compares a rebuild with the record; these tests read the record and
hold the format policy to the declaration's film-bound sources (design decision 17).
"""

import json
import tomllib

import filmkit.api as api

# The release record beside the declaration, which `filmkit release` writes.
RECORD = "content/release.json"
# The format policy whose immutable carriers no formatter rewrites.
FORMAT_POLICY = ".config/checks/format-selection/policy.toml"


def test_the_release_record_beside_the_declaration_records_what_the_editions_publish():
    assert api.release().version == json.loads((api.ROOT / RECORD).read_text())["version"]


def test_the_format_policy_keeps_each_film_bound_source_from_formatters():
    policy = tomllib.loads((api.ROOT / FORMAT_POLICY).read_text())
    carriers = {
        path
        for increment in policy["ownership"]
        if increment["format_owner"] == "immutable-carrier"
        for path in increment["paths"]
    }
    assert carriers == set(api.film().release.sources)
