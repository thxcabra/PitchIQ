"""The competition page must show goals next to its top scorers."""
from __future__ import annotations

from types import SimpleNamespace

from app.routes.competitions import get_competition
from app.services.competition_service import CompetitionService
from tests.conftest import build_repo


def test_top_scorers_carry_goals_in_order(tmp_path):
    base = {"competition": "Test League", "competition_id": "TL", "club": "Club",
            "position": "Forward", "role": "Centre-Forward"}
    repo = build_repo([
        {**base, "row_id": "a", "player_id": "a", "name": "Pricey", "goals": 3, "market_value_eur": 90_000_000},
        {**base, "row_id": "b", "player_id": "b", "name": "Scorer", "goals": 21, "market_value_eur": 1_000_000},
        {**base, "row_id": "c", "player_id": "c", "name": "Goalless", "goals": 0},
    ], tmp_path)

    svc = SimpleNamespace(competition=CompetitionService(repo))
    profile = get_competition("Test League", svc)

    assert [(s.player.name, s.goals) for s in profile.top_scorers] == [("Scorer", 21), ("Pricey", 3)]
