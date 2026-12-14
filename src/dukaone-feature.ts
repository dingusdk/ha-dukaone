import { LitElement, html, css } from "lit";
import { customElement } from "lit/decorators/custom-element.js";

import { MODE_BUTTONS, SPEED_BUTTONS } from './buttons';
import './dukaone-buttons';
import { property } from "lit/decorators.js";
import { DukaServices } from "./duka-services";

class DukaoneFeature extends LitElement {

  public static DEFAULT_BUTTONSIZE = 35;

  @property() public buttonsize: number = DukaoneFeature.DEFAULT_BUTTONSIZE;
  @property() public value: string = '';

  public buttons: any[] = [];
  public attribute_name: string = "";

  private _config: any;
  private _context: any;
  private _hass: any;
  private _stateObj: any = null;

  setConfig(config: any) {
    this._config = config;
    if (!this._config) return;
    this.requestUpdate();
  }

  set context(context: any) {
    this._context = context;
    this.update_state();
  }

  set hass(hass: HomeAssistant) {
    this._hass = hass;
    this.update_state();
  }

  _getEntityId() {
    return this._context?.entity_id;
  }

  static styles = css`
    <style>
      :host {
        line-height: inherit;
      }
      .box {
        display: flex;
        flex-direction: row;
      }
      .mode {
        margin-left: 2px;
        margin-right: 2px;
        border: 1px solid lightgrey;
        border-radius: 4px;
        color: inherit;
        float: left !important;
        padding: 1px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .mode:disabled {
        cursor: default;
      }
      .button-column {
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
      }
    </style>
  `;

  render() {
    return html`
      <div style="display: flex; gap: 6px; padding: 0 12px 12px;" @button-click=${this._onButtonClick}>
        <dukaone-buttons .buttons=${this.buttons} buttonsize=${this._config?.buttonsize ?? DukaoneFeature.DEFAULT_BUTTONSIZE} value=${this.value}></dukaone-buttons>
      </div>
    `;
  }

  _onButtonClick(e: CustomEvent) {
    let newvalue = e?.detail?.value;
    if (!newvalue || !this._getEntityId()) return;
    DukaServices.setMode(this._hass, this._getEntityId(), newvalue);
  }

  update_state() {
    if (!this._getEntityId()) return;
    let newStateObj = this._hass.states[this._getEntityId()];
    if (!newStateObj || newStateObj == this._stateObj) {
      return;
    }
    this._stateObj = newStateObj;
    if (this._stateObj) {
      const attrs = this._stateObj.attributes || {};
      if (attrs.hasOwnProperty(this.attribute_name)) {
        this.value = attrs[this.attribute_name];
      }
    }
  }

  static getConfigForm() {
    return {
      schema: [
        {
          name: "buttonsize",
          description: `Size of the buttons in pixels (default: ${DukaoneFeature.DEFAULT_BUTTONSIZE})`,
          required: false,
          selector: { number: { min: 10, max: 100, step: 1 } },
        },
      ]
    }
  }
}

@customElement("duka-mode-feature")
export class DukaModeFeature extends DukaoneFeature {

  constructor() {
    super();
    this.buttons = MODE_BUTTONS;
    this.attribute_name = "mode";
  }

  static getStubConfig() {
    return {
      "type": "custom:duka-mode-feature",
      "buttonsize": DukaoneFeature.DEFAULT_BUTTONSIZE,
    };
  }

}

@customElement("duka-speed-feature")
export class DukaSpeedFeature extends DukaoneFeature {

  constructor() {
    super();
    this.buttons = SPEED_BUTTONS;
    this.attribute_name = "preset_mode";
  }

  static getStubConfig() {
    return {
      "type": "custom:duka-speed-feature",
      "buttonsize": DukaoneFeature.DEFAULT_BUTTONSIZE,
    };
  }

}

function isFeatureSupported(stateObj: any) {

  return stateObj?.entity_id?.startsWith("fan.") ?? false;
}

window.customCardFeatures = window.customCardFeatures || [];
window.customCardFeatures.push({
  type: "duka-mode-feature",
  name: "Dukaone mode",
  configurable: true,
  supported: isFeatureSupported,
});
window.customCardFeatures.push({
  type: "duka-speed-feature",
  name: "Dukaone speed",
  configurable: true,
  supported: isFeatureSupported,
});
