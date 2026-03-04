from .ipl import SEED_SQL as IPL_SEED, IPL_SCHEMA
from .bollywood import SEED_SQL as BOLLYWOOD_SEED, BOLLYWOOD_SCHEMA
from .zomato import SEED_SQL as ZOMATO_SEED, ZOMATO_SCHEMA

DATASETS = {
    "ipl": {"seed": IPL_SEED, "schema": IPL_SCHEMA},
    "bollywood": {"seed": BOLLYWOOD_SEED, "schema": BOLLYWOOD_SCHEMA},
    "zomato": {"seed": ZOMATO_SEED, "schema": ZOMATO_SCHEMA},
}
