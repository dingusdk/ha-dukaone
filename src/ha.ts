// Type definitions for Home Assistant
interface HomeAssistant {
  states: { [entity_id: string]: HassEntity };
  callService(domain: string, service: string, data?: object): Promise<void>;
  formatEntityState(entity: HassEntity): string;
}

interface HassEntity {
  entity_id: string;
  state: string;
  attributes: { [key: string]: any };
  last_changed: string;
  last_updated: string;
}