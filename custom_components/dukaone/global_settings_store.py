"""A store to persist integration-wide settings across all config entries."""

from typing import TYPE_CHECKING

from homeassistant.helpers.storage import Store

from .const import CONF_INCLUDE_FRONTEND, DOMAIN

if TYPE_CHECKING:
    from homeassistant.core import HomeAssistant

STORAGE_VERSION = 1
STORAGE_KEY = f"{DOMAIN}_global"


class GlobalSettingsStore:
    """Persist integration-wide settings across all config entries."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize the store."""
        self._store = Store[dict](hass, STORAGE_VERSION, STORAGE_KEY)
        self.data: dict = {CONF_INCLUDE_FRONTEND: True}

    async def async_load(self) -> dict:
        """Load the data from storage."""
        loaded = await self._store.async_load()
        if loaded is not None:
            self.data = {**self.data, **loaded}
        return self.data

    async def async_save(self, new_data: dict) -> None:
        """Save the data to storage."""
        self.data = {**self.data, **new_data}
        await self._store.async_save(self.data)
