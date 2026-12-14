"""
Duka One Integration.

see http://www.dingus.dk for more information
"""

import asyncio
import logging
from pathlib import Path
from typing import TYPE_CHECKING

import voluptuous as vol
from dukaonesdk.dukaclient import DukaClient
from homeassistant.components import frontend
from homeassistant.components.http import StaticPathConfig
from homeassistant.const import Platform
from homeassistant.helpers.entity_component import EntityComponent

from .const import CONF_INCLUDE_FRONTEND, DOMAIN
from .global_settings_store import GlobalSettingsStore

if TYPE_CHECKING:
    from homeassistant.config_entries import ConfigEntry
    from homeassistant.core import HomeAssistant

PLATFORMS = [
    Platform.FAN,
    Platform.SENSOR,
]

_LOGGER = logging.getLogger(__name__)

CONFIG_SCHEMA = vol.Schema({DOMAIN: vol.Schema({})}, extra=vol.ALLOW_EXTRA)

JS_URL = f"/{DOMAIN}/frontend/ui.js"
JS_PATH = Path(__file__).parent / "frontend" / "ui.js"


async def async_setup(hass: HomeAssistant, _config: dict) -> bool:
    """Set up the Duka One component."""
    if DOMAIN not in hass.data:
        duka = DukaEntityComponent(hass)
        hass.data[DOMAIN] = duka
        await duka.store.async_load()

    duka: DukaEntityComponent = hass.data[DOMAIN]
    await duka.register_frontend(hass)
    return True


async def async_unload(hass: HomeAssistant) -> bool:
    """Unload the Duka One component."""
    duka: DukaEntityComponent = hass.data[DOMAIN]
    await duka.unregister_frontend(hass)
    hass.data.pop(DOMAIN, None)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up Duka One from a config entry."""
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a config entry."""
    return all(
        await asyncio.gather(
            *[
                hass.config_entries.async_forward_entry_unload(entry, "fan"),
                hass.config_entries.async_forward_entry_unload(entry, "sensor"),
            ]
        )
    )


class DukaEntityComponent(EntityComponent):
    """We only want to have one instance of the dukaclient."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize the Duka One component."""
        super().__init__(_LOGGER, DOMAIN, hass)
        """Initialize the store."""
        self.store = GlobalSettingsStore(hass)
        self._the_client = None
        self.fontend_registered = False

    @property
    def the_client(self) -> DukaClient:
        """Get the duka one client."""
        if self._the_client is None:
            self._the_client = DukaClient()
        return self._the_client

    async def register_frontend(self, hass: HomeAssistant) -> None:
        """Register the frontend JS."""
        if not self.store.data.get(CONF_INCLUDE_FRONTEND, True):
            return
        # only register the frontend once, even if multiple config entries exist
        if self.fontend_registered:
            return
        # Register the frontend JS
        await hass.http.async_register_static_paths(
            [
                StaticPathConfig(
                    url_path=JS_URL,
                    path=str(JS_PATH),
                    cache_headers=False,
                )
            ]
        )
        frontend.add_extra_js_url(hass, JS_URL)
        self.fontend_registered = True

    async def unregister_frontend(self, hass: HomeAssistant) -> None:
        """
        Unregister the frontend JS.

        Note the async_register_static_paths cannot.
        HA needs to be restarted to remove the static path.

        The remove_extra_js_url below will require the frontend to be reloaded to take
        effect.
        """
        frontend.remove_extra_js_url(hass, JS_URL)
