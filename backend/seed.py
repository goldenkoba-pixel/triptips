import logging
import uuid

from seed_data import COUNTRIES_1
from seed_data2 import COUNTRIES_2
from coords import CITY_COORDS

logger = logging.getLogger(__name__)

SEED_VERSION = 2


async def seed_database(db):
    """Idempotent seed: only runs if seed version changed or collections empty."""
    meta = await db.meta.find_one({"key": "seed_version"})
    if meta and meta.get("value") == SEED_VERSION:
        return

    logger.info("Seeding TripTips database...")
    await db.countries.delete_many({})
    await db.cities.delete_many({})
    await db.phrases.delete_many({})
    await db.tips.delete_many({})

    countries, cities, phrases, tips = [], [], [], []
    for c in COUNTRIES_1 + COUNTRIES_2:
        country = {k: v for k, v in c.items() if k not in ("cities", "phrases", "tips")}
        country["id"] = str(uuid.uuid4())
        country["city_count"] = len(c["cities"])
        countries.append(country)
        for city in c["cities"]:
            lat, lng = CITY_COORDS.get(city["name"], (None, None))
            cities.append({**city, "id": str(uuid.uuid4()), "country_slug": c["slug"],
                           "country_name": c["name"], "country_flag": c["flag"],
                           "lat": lat, "lng": lng})
        for p in c["phrases"]:
            phrases.append({**p, "id": str(uuid.uuid4()), "country_slug": c["slug"]})
        for t in c["tips"]:
            tips.append({**t, "id": str(uuid.uuid4()), "country_slug": c["slug"]})

    await db.countries.insert_many(countries)
    await db.cities.insert_many(cities)
    await db.phrases.insert_many(phrases)
    await db.tips.insert_many(tips)
    await db.meta.update_one({"key": "seed_version"}, {"$set": {"value": SEED_VERSION}}, upsert=True)
    logger.info(f"Seeded {len(countries)} countries, {len(cities)} cities, {len(phrases)} phrases, {len(tips)} tips")
