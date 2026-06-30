from functools import lru_cache
import urllib.parse

# Unsplash Source API — no API key required.
# Returns a real, relevant food photo for any recipe name.
# Format: https://source.unsplash.com/400x300/?{keywords}
_UNSPLASH_BASE = "https://source.unsplash.com/400x300/?"

# Fallback: a generic food photo if the name is empty
_FALLBACK_URL = "https://source.unsplash.com/400x300/?food,meal"


@lru_cache(maxsize=512)
def get_image_url(recipe_name: str) -> str:
    """Return an Unsplash image URL for the given recipe name.

    Uses the Unsplash Source API which redirects to a relevant photo
    based on the search keywords — no API key or scraping required.
    Results are cached by recipe name to avoid redundant lookups.
    """
    if not recipe_name or not recipe_name.strip():
        return _FALLBACK_URL

    # Use first 3 words of the recipe name for a focused search
    keywords = " ".join(recipe_name.strip().split()[:3])
    encoded = urllib.parse.quote(f"{keywords},food")
    return f"{_UNSPLASH_BASE}{encoded}"
