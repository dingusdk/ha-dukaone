"""Config flow for Duka One integration."""

import logging
from typing import TYPE_CHECKING, Any

import probatio
import voluptuous as vol
from homeassistant import exceptions
from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.const import (
    CONF_DEVICE_ID,
    CONF_IP_ADDRESS,
    CONF_NAME,
    CONF_PASSWORD,
)
from homeassistant.core import callback

from . import DukaEntityComponent
from .const import CONF_INCLUDE_FRONTEND, CONF_STATICIP, DOMAIN

if TYPE_CHECKING:
    from homeassistant.core import HomeAssistant

_LOGGER = logging.getLogger(__name__)

DATA_SCHEMA = probatio.Schema(
    {
        vol.Required(CONF_NAME): str,
        vol.Required(CONF_DEVICE_ID): str,
        vol.Optional(CONF_PASSWORD, default="1111"): str,
        vol.Optional(CONF_IP_ADDRESS, default=""): str,
        vol.Optional(CONF_STATICIP, default=True): bool,
    }
)


def dovalidate(hass: HomeAssistant, user_input: dict[str, Any]) -> None:
    """Validate if we can connect to the device."""
    if DOMAIN not in hass.data:
        hass.data[DOMAIN] = DukaEntityComponent(hass)
    component: DukaEntityComponent = hass.data[DOMAIN]

    if user_input[CONF_IP_ADDRESS] is None or len(user_input[CONF_IP_ADDRESS]) == 0:
        user_input[CONF_IP_ADDRESS] = "<broadcast>"
    device_id = user_input[CONF_DEVICE_ID]
    password = user_input[CONF_PASSWORD]
    ip_address = user_input[CONF_IP_ADDRESS]
    device = component.the_client.validate_device(device_id, password, ip_address)
    if device is None:
        raise CannotConnect()
    if user_input[CONF_STATICIP]:
        user_input[CONF_IP_ADDRESS] = device.ip_address


class DukaConfigFlow(ConfigFlow, domain=DOMAIN):
    """Handle a config flow for Duka One."""

    VERSION = 1

    @staticmethod
    @callback
    def async_get_options_flow(
        _config_entry: ConfigEntry,
    ) -> OptionsFlow:
        """Create the options flow."""
        return DukaOptionsFlow()

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Handle the initial step."""
        errors = {}
        if user_input is not None:
            try:
                await self.hass.async_add_executor_job(
                    dovalidate, self.hass, user_input
                )
                return self.async_create_entry(
                    title=user_input[CONF_NAME], data=user_input
                )
            except CannotConnect:
                errors["base"] = "cannot_connect"
            except Exception:  # pylint: disable=broad-except
                _LOGGER.exception("Unexpected exception")
                errors["base"] = "unknown"

        return self.async_show_form(
            step_id="user", data_schema=DATA_SCHEMA, errors=errors
        )


class DukaOptionsFlow(OptionsFlow):
    """Handle options flow for Duka One."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Manage the options."""
        duka: DukaEntityComponent = self.hass.data[DOMAIN]
        include_frontend = duka.store.data.get(CONF_INCLUDE_FRONTEND, True)
        if user_input is not None:
            register_frontend = (
                not include_frontend and user_input[CONF_INCLUDE_FRONTEND]
            )
            duka.store.data[CONF_INCLUDE_FRONTEND] = user_input[CONF_INCLUDE_FRONTEND]
            await duka.store.async_save(duka.store.data)
            if register_frontend:
                await duka.register_frontend(self.hass)
            return self.async_create_entry(title="", data={})

        schema = probatio.Schema(
            {
                vol.Required(CONF_INCLUDE_FRONTEND, default=include_frontend): bool,
            }
        )
        return self.async_show_form(step_id="init", data_schema=schema)


class CannotConnect(exceptions.HomeAssistantError):
    """Error to indicate we cannot connect."""
