export class DukaServices {

  public static setMode(hass: HomeAssistant, entity: string, mode: string): void {

    if (!hass) return;
    switch (mode) {
      case 'off':
        hass.callService('fan', 'turn_off', { entity_id: entity });
        break;
      case 'low':
      case 'medium':
      case 'high':
      case 'manual':
        hass.callService('fan', 'set_preset_mode', {
          entity_id: entity,
          preset_mode: mode,
        });
        break;
      case 'in':
      case 'inout':
      case 'out':
        hass.callService('dukaone', 'set_mode', {
          entity_id: entity,
          mode: mode,
        });
        break;
    }
  }

  public static setSpeed(hass: HomeAssistant, entity: string, speed: number) {
    if (!hass) return;
    hass.callService('fan', 'set_percentage', {
      entity_id: entity,
      percentage: speed,
    });
  }

}
