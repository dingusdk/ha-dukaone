import { LitElement, html, css } from "lit";
import { customElement } from "lit/decorators/custom-element.js";

import { MODE_BUTTONS, SPEED_BUTTONS } from './buttons';
import { DukaServices } from "./duka-services";

@customElement("dukaone-card")
export class DukaonCard extends LitElement {

  private _config: any;
  private _hass: any;
  private _stateObj: any;
  private _mode: string | null;
  private _preset_mode: string | null;
  private _percentage: number | null;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._config = {};
    this._stateObj = null;
    this._mode = null;
    this._preset_mode = null;
    this._percentage = null;
  }

  setConfig(config: any) {
    if (!config) {
      throw new Error('You need to define an entity');
    }
    this._config = config
  }

  set hass(hass: HomeAssistant) {
    this._hass = hass;
    this.update_state();
  }

  get hass() {
    return this._hass;
  }

  static styles = css`
    <style>
      :host {
        line-height: inherit;
      }
      .dukaonecard {
        padding: var(--ha-space-2, 8px);
      }
      .buttons {
        display: flex;
        flex-direction: row;
        justify-content: center;
      }
    </style>
  `;

  render() {
    let include_mode_buttons = this._config?.include_modebuttons ?? true;
    let include_speed_buttons = this._config?.include_speedbuttons ?? true;
    let include_slider = this._config?.include_slider ?? true;
    if (!this._stateObj) {
      return html`<ha-card>
          <div class="dukaonecard">
            <div class="buttons">
              <dukaone-buttons .buttons=${MODE_BUTTONS} buttonsize=${this._config.buttonsize}></dukaone-buttons>
              <dukaone-buttons .buttons=${SPEED_BUTTONS} buttonsize=${this._config.buttonsize}></dukaone-buttons>
            </div>
          </div>
        </ha-card>`;
    }
    return html`<ha-card>
      <div class="dukaonecard">
        <hui-generic-entity-row .config=${this._config} .hass=${this._hass}>
          <div class="buttons" @button-click=${this._onButtonClick}>
            ${include_mode_buttons ? html`<dukaone-buttons .buttons=${MODE_BUTTONS} value=${this._mode} buttonsize=${this._config.buttonsize}></dukaone-buttons>` : ''}
            ${include_speed_buttons ? html`<dukaone-buttons .buttons=${SPEED_BUTTONS} value=${this._preset_mode} buttonsize=${this._config.buttonsize}></dukaone-buttons>` : ''}
          </div>
        </hui-generic-entity-row>
        ${include_slider ? html`<ha-control-slider min="0" max="100" value="${this._percentage}"  style="margin-top: var(--ha-space-2, 8px);"></ha-control-slider>` : ''}
      </div>
    </ha-card>`;
  }

  _onButtonClick(e: CustomEvent) {
    let value = e?.detail?.value;
    if (!value) return;
    DukaServices.setMode(this._hass, this._config.entity, value);
  }

  /*
    Update the card when the state of the entity changes.
  */
  update_state() {
    if (!this._config || !this._hass) return;
    let newStateObj = this._hass.states[this._config.entity];
    if (!newStateObj || newStateObj == this._stateObj) {
      return;
    }
    this._stateObj = newStateObj;
    const attrs = this._stateObj.attributes || {};
    this._mode = attrs.mode;
    this._preset_mode = attrs.preset_mode;
    this._percentage = attrs.percentage;
    this.requestUpdate();
  }

  static getConfigForm() {
    return {
      schema: [
        {
          name: "name",
          selector: { text: {} },
        },
        {
          name: "entity",
          required: true,
          selector: {
            entity: {
              integration: "dukaone",
              domain: "fan",
            },
          },
        },
        {
          name: "include_modebuttons",
          description: "Include mode buttons (default: true)",
          required: false,
          selector: { boolean: {} },

        },
        {
          name: "include_speedbuttons",
          description: "Include speed buttons (default: true)",
          required: false,
          selector: { boolean: {} },

        },
        {
          name: "include_slider",
          description: "Include a slider for percentage control (default: true)",
          required: false,
          selector: { boolean: {} },

        },
        {
          name: "buttonsize",
          description: "Size of the buttons in pixels (default: 30)",
          required: false,
          selector: { number: { min: 10, max: 100, step: 1 } },
        }
      ],
      computeLabel: (schema: any) => {
        switch (schema.name) {
          case "name":
            return "Display Title";
          case "entity":
            return "Dukaone Device";
          case "include_modebuttons":
            return "Include mode buttons";
          case "include_speedbuttons":
            return "Include speed buttons";
          case "include_slider":
            return "Include slider";
          case "buttonsize":
            return "Button size";
          default:
            return undefined;
        }
      },
      computeHelper: (schema: any) => {
        switch (schema.name) {
          case "name":
            return "Leave blank to use the entity's friendly name.";
          case "buttonsize":
            return "Set the size of the control buttons in pixels.";
          default:
            return undefined;
        }
      },
    };
  }

  // Provide a default configuration for the card
  static getStubConfig() {
    return {
      "include_modebuttons": true,
      "include_speedbuttons": true,
      "include_slider": false,
      "buttonsize": 30,
    };
  }

  getCardSize() {
    return 3;
  }

  // The rules for sizing your card in the grid in sections view
  getGridOptions() {
    let include_slider = (this._config && this._config.include_slider) ?? true;
    return {
      rows: include_slider ? 2 : 1,
      columns: 12,
      min_columns: 6,
      max_columns: 24,
      min_rows: include_slider ? 2 : 1,
      max_rows: include_slider ? 2 : 1,
    };
  }
}

// Add the card to the UI card picker dialog
window.customCards = (window as any).customCards || [];
window.customCards.push({
  type: 'dukaone-card',
  name: 'Dukaone button row card',
  description: 'A card to display dukaone controls in a button row.',
  preview: true,
});

console.info(`%c Dukaone card %c v${__VERSION__}`, "color: orange; font-weight: bold; background: black", "color: white; font-weight: bold; background: dimgray")


