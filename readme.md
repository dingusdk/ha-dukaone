
This is a Duka One custom component for Home Assistant. It adds the extra feature of the duka one ventilation to a regular HA fan.

# Installation

To use it, the easist way is to install it using "Marketplace" in Home assistant 2026.12.2 or later.
Add this repository as a Custom Repository in Home assistant marketplace, and install it.

My Home Assistant shortcut:<br/>
[![Open your Home Assistant instance and add this repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=dingusdk&repository=ha-dukaone&category=integration)

# Setup
To add a duka one device to Home assistant go to configuration|Integrations and click the "+" in the lower right corner. Then find the "Duka One" in the list or use the My Home Assistant shortcut:

[![Add the dukaone integration](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=dukaone)


In the dialog enter a name for the device and the device id. You can find the device id in the mobile app for Duka One. If you know the IP of the device you can enter it. Or you can enter the broardcast address of your subnet (like 192.168.0.255). You can also leave it empty and the integration will try to broadcast and find the device. (Note this does not always works - depending on you network and Home Assistant setup).

# Frontend card and features for mode and speed

In the options for the integration you can include frontend - on by default.

The dukaone card looks like this:

![dukaone card](./images/dukaone-card.png)

There are buttons for mode,speed and a slider for manual speed (not shown here).
Each can be enabled and disabled in the UI.

(This is based on the duka-controle-entity-row, that will no longer be maintained)

The mode and speed buttons can also be added to the HA build in tile card as features:

![Features](./images/dukaone-feature.png)



# Extra device attributes

The extra attributes below are added to the dukaone device in Home Assistant

### Mode

The ventilation mode of the device

* in
* out
* inout

### Filer alarm

Set to tru if the fliter needs to be changed

### Filter timer

The time in seconds until the filter need to be changed.
Can be used to give you a notification in Home Assistant when the dokaone device need to be cleaned and have the filers changed

### Filter timer nice

The same as the above filter alarm timer but in a nice format to display like 12d 15:47
(days minutes:seconds)

### Humidity

The humidity in percent

# Actions

The dukaone integration provide these actions:

* set_mode
* set_manual_speed
* reset_filter_timer

See the developer tools|Actions for parameters for each action.

# If you want to support me

Give this repository a star or 

[![Buy Me A Pizza](images/buymepizza.png)](https://buymeacoffee.com/dingusdk)

# License

HA-DukeOne is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.

HA-DukeOne is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU General Public License for more details.

You should have received a copy of the GNU General Public License
along with DukeOne. If not, see <http://www.gnu.org/licenses/>.
