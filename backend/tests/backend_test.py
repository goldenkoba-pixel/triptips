"""Backend API tests for TripTips."""
import os
import json
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://journey-tracker-191.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"
TEST_TOKEN = "test_session_tripper_001"


@pytest.fixture(scope="session")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="session")
def auth_client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json", "Authorization": f"Bearer {TEST_TOKEN}"})
    return s


# --- Auth tests ---
class TestAuth:
    def test_me_without_token(self, client):
        r = client.get(f"{API}/auth/me")
        assert r.status_code == 401

    def test_me_with_token(self, auth_client):
        r = auth_client.get(f"{API}/auth/me")
        assert r.status_code == 200
        data = r.json()
        assert data["email"] == "test.user.tripper@example.com"
        assert data["user_id"] == "test-user-tripper"
        assert data["name"] == "Théo Voyageur"

    def test_me_invalid_token(self, client):
        r = client.get(f"{API}/auth/me", headers={"Authorization": "Bearer invalid_xxx"})
        assert r.status_code == 401


# --- Countries / cities / phrases / tips ---
class TestData:
    def test_root(self, client):
        r = client.get(f"{API}/")
        assert r.status_code == 200

    def test_list_countries(self, client):
        r = client.get(f"{API}/countries")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) == 21, f"Expected 21 countries, got {len(data)}"
        slugs = [c.get("slug") for c in data]
        assert "thailande" in slugs
        for c in data:
            assert "slug" in c and "name" in c
            assert "_id" not in c

    def test_get_country_thailande(self, client):
        r = client.get(f"{API}/countries/thailande")
        assert r.status_code == 200
        data = r.json()
        assert data["slug"] == "thailande"
        assert "cities" in data
        assert len(data["cities"]) == 6, f"Expected 6 cities for thailande, got {len(data['cities'])}"

    def test_get_country_404(self, client):
        r = client.get(f"{API}/countries/notarealcountry")
        assert r.status_code == 404

    def test_phrases_thailande(self, client):
        r = client.get(f"{API}/countries/thailande/phrases")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) == 8, f"Expected 8 phrases, got {len(data)}"
        for p in data:
            assert "local" in p or "fr" in p or "phonetic" in p

    def test_tips_thailande_all(self, client):
        r = client.get(f"{API}/countries/thailande/tips")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) == 6, f"Expected 6 tips, got {len(data)}"

    def test_tips_filter_arnaque(self, client):
        r = client.get(f"{API}/countries/thailande/tips", params={"type": "arnaque"})
        assert r.status_code == 200
        data = r.json()
        assert len(data) > 0
        for t in data:
            assert t["type"] == "arnaque"

    def test_tips_filter_profile_foodie(self, client):
        r = client.get(f"{API}/countries/thailande/tips", params={"profile": "foodie"})
        assert r.status_code == 200
        data = r.json()
        # Must include foodie-specific + generic (no profiles)
        assert len(data) > 0
        for t in data:
            if t.get("profiles"):
                assert "foodie" in t["profiles"]

    def test_list_all_cities_with_coords(self, client):
        r = client.get(f"{API}/cities")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) == 110, f"Expected 110 cities, got {len(data)}"
        missing = [c["name"] for c in data if c.get("lat") is None or c.get("lng") is None]
        assert not missing, f"Cities without lat/lng: {missing[:10]}"
        for c in data:
            assert "_id" not in c
            assert isinstance(c["lat"], (int, float))
            assert isinstance(c["lng"], (int, float))

    def test_top_cities_sorted(self, client):
        r = client.get(f"{API}/cities/top")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) > 0
        # Sorted desc by population_m
        pops = [c.get("population_m", 0) for c in data]
        assert pops == sorted(pops, reverse=True)
        assert data[0]["name"].lower().startswith("tokyo"), f"Expected Tokyo first, got {data[0]['name']}"


# --- Chat ---
class TestChat:
    def test_chat_history_requires_auth(self, client):
        r = client.get(f"{API}/chat/history/somesession")
        assert r.status_code == 401

    def test_chat_post_requires_auth(self, client):
        r = client.post(f"{API}/chat", json={"session_id": "x", "message": "hi"})
        assert r.status_code == 401

    def test_chat_stream_and_history(self, auth_client):
        session_id = f"TEST_session_{uuid.uuid4().hex[:8]}"
        # Streaming SSE
        with requests.post(
            f"{API}/chat",
            json={"session_id": session_id, "message": "Salut, dis juste 'ok'", "country": "thailande"},
            headers={"Authorization": f"Bearer {TEST_TOKEN}", "Content-Type": "application/json"},
            stream=True, timeout=60,
        ) as r:
            assert r.status_code == 200, f"Chat failed: {r.status_code} - {r.text[:200]}"
            chunks = []
            done = False
            for line in r.iter_lines(decode_unicode=True):
                if not line:
                    continue
                if line.startswith("data: "):
                    payload = line[6:]
                    if payload == "[DONE]":
                        done = True
                        break
                    if payload == "[ERROR]":
                        pytest.fail("Chat returned [ERROR]")
                    chunks.append(payload)
            assert done, "Stream did not end with [DONE]"
            assert len(chunks) > 0, "No content chunks streamed"

        # History retrieval
        r2 = auth_client.get(f"{API}/chat/history/{session_id}")
        assert r2.status_code == 200
        history = r2.json()
        assert len(history) >= 2, f"Expected user+assistant messages, got {len(history)}"
        roles = [m["role"] for m in history]
        assert "user" in roles and "assistant" in roles

        # Multi-turn: second message in same session
        with requests.post(
            f"{API}/chat",
            json={"session_id": session_id, "message": "Et le climat ?", "country": "thailande"},
            headers={"Authorization": f"Bearer {TEST_TOKEN}", "Content-Type": "application/json"},
            stream=True, timeout=60,
        ) as r3:
            assert r3.status_code == 200
            got_done = False
            for line in r3.iter_lines(decode_unicode=True):
                if line and line.startswith("data: ") and line[6:] == "[DONE]":
                    got_done = True
                    break
            assert got_done

        r4 = auth_client.get(f"{API}/chat/history/{session_id}")
        assert r4.status_code == 200
        assert len(r4.json()) >= 4

        # Cleanup
        auth_client.delete(f"{API}/chat/history/{session_id}")


# --- Challenges & badges ---
class TestChallenges:
    """Reset user state then test progress + unlocking semantics.

    Relies on the seeded user `test-user-tripper`. The fixture clears
    db.user_events / db.user_badges before the class via a direct mongosh shell
    is too heavy here — we simply use a fresh ad-hoc user for deterministic tests.
    """

    @pytest.fixture(scope="class")
    def fresh_user(self):
        """Create a brand-new test user + session directly via MongoDB."""
        from pymongo import MongoClient
        mongo_url = os.environ.get("MONGO_URL", "mongodb://localhost:27017")
        db_name = os.environ.get("DB_NAME", "test_database")
        m = MongoClient(mongo_url)
        db = m[db_name]
        uid = f"TEST_chu_{uuid.uuid4().hex[:8]}"
        token = f"TEST_tok_{uuid.uuid4().hex[:12]}"
        from datetime import datetime, timedelta, timezone
        db.users.insert_one({
            "user_id": uid,
            "email": f"{uid}@example.com",
            "name": "Challenge Tester",
            "picture": "",
            "created_at": datetime.now(timezone.utc).isoformat(),
        })
        db.user_sessions.insert_one({
            "user_id": uid,
            "session_token": token,
            "expires_at": (datetime.now(timezone.utc) + timedelta(days=1)).isoformat(),
            "created_at": datetime.now(timezone.utc).isoformat(),
        })
        yield {"user_id": uid, "token": token}
        # Cleanup
        db.users.delete_many({"user_id": uid})
        db.user_sessions.delete_many({"user_id": uid})
        db.user_events.delete_many({"user_id": uid})
        db.user_badges.delete_many({"user_id": uid})
        m.close()

    @pytest.fixture
    def cuser(self, fresh_user):
        s = requests.Session()
        s.headers.update({"Content-Type": "application/json",
                          "Authorization": f"Bearer {fresh_user['token']}"})
        return s

    def test_list_challenges_initial_state(self, cuser):
        r = cuser.get(f"{API}/challenges")
        assert r.status_code == 200
        data = r.json()
        assert len(data) == 11, f"Expected 11 challenges, got {len(data)}"
        for ch in data:
            assert ch["progress"] == 0
            assert ch["unlocked"] is False
            for k in ("id", "emoji", "name", "name_en", "desc", "desc_en", "event", "target", "distinct"):
                assert k in ch

    def test_challenges_requires_auth(self, client):
        r = client.get(f"{API}/challenges")
        assert r.status_code == 401
        r = client.post(f"{API}/challenges/track", json={"event": "x"})
        assert r.status_code == 401

    def test_first_phrase_unlock_once(self, cuser):
        # First call should unlock first_phrase
        r = cuser.post(f"{API}/challenges/track", json={"event": "phrase_copied"})
        assert r.status_code == 200
        ids = [b["id"] for b in r.json()["unlocked"]]
        assert "first_phrase" in ids, f"first_phrase not unlocked: {ids}"
        # Second call should NOT re-unlock
        r2 = cuser.post(f"{API}/challenges/track", json={"event": "phrase_copied"})
        assert r2.status_code == 200
        ids2 = [b["id"] for b in r2.json()["unlocked"]]
        assert "first_phrase" not in ids2, "first_phrase unlocked twice"

    def test_distinct_explorer_3_requires_distinct_values(self, cuser):
        # 3 identical values should NOT unlock explorer_3
        for _ in range(3):
            cuser.post(f"{API}/challenges/track", json={"event": "country_selected", "value": "thailande"})
        r = cuser.get(f"{API}/challenges")
        chs = {c["id"]: c for c in r.json()}
        assert chs["first_country"]["unlocked"] is True
        assert chs["explorer_3"]["unlocked"] is False
        assert chs["explorer_3"]["progress"] == 1  # only 1 distinct
        # Now 2 more distinct values -> should unlock
        cuser.post(f"{API}/challenges/track", json={"event": "country_selected", "value": "japon"})
        r3 = cuser.post(f"{API}/challenges/track", json={"event": "country_selected", "value": "maroc"})
        ids = [b["id"] for b in r3.json()["unlocked"]]
        assert "explorer_3" in ids, f"explorer_3 should unlock now: {ids}"
        # Verify list reflects unlocked
        r4 = cuser.get(f"{API}/challenges")
        chs2 = {c["id"]: c for c in r4.json()}
        assert chs2["explorer_3"]["unlocked"] is True
        assert chs2["explorer_3"]["progress"] == 3

    def test_map_viewed_unlocks_cartographer(self, cuser):
        r = cuser.post(f"{API}/challenges/track", json={"event": "map_viewed"})
        ids = [b["id"] for b in r.json()["unlocked"]]
        assert "cartographer" in ids
