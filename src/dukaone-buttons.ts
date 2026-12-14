import { LitElement, html, css } from "lit";
import { property } from "lit/decorators.js";
import { customElement } from "lit/decorators/custom-element.js";

function toCssSize(value: number | string | undefined, fallback: number = 30) {
  const raw = value ?? fallback;
  return /^\d+(\.\d+)?$/.test(String(raw).trim()) ? `${raw}px` : String(raw);
}

@customElement("dukaone-buttons")
export class DukaoneButtons extends LitElement {

  @property() public buttons: any[] = [];
  @property() public value: string = '';
  @property() public buttonsize: number = 30;

  static styles = css`
    :host {
      line-height: inherit;
      display: flex;
    }
    .button-box {
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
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
    .styleOn {
      background-color: var(--ha-switch-checked-background-color, var(--ha-color-fill-primary-normal-resting));
      border-color: var(--ha-switch-checked-border-color, var(--ha-color-border-primary-loud));
    }
    .styleOff {
      background-color: var(--ha-switch-background-color, var(--ha-color-fill-disabled-quiet-resting));
      border-color: var(--ha-switch-border-color, var(--ha-color-border-neutral-normal))
    }
  `;

  render() {
    const size = this.buttonsize || 30;
    const iconSize = Math.max(size - 6, 12);
    const cssSize = toCssSize(this.buttonsize, 30);

    return html`
      <div class="button-box">
        ${this.buttons.map((btn) => html`
            <button
              type="button"
              title="${btn.title}"
              class="mode ${this.value === btn.value ? 'styleOn' : 'styleOff'}"
              name="${btn.name}"
              style="min-width:${cssSize}; max-width:${cssSize}; height:${cssSize};"
              @click=${() => this._onButtonClick(btn.value)}
            >
              <svg style="width:${iconSize}px; height:${iconSize}px" viewBox="0 0 24 24">
              <path fill="currentColor" d="${btn.path}" />
              </svg>
            </button>
        `)}
      </div>
    `;
  }

  private _onButtonClick(value: string) {
    this.dispatchEvent(new CustomEvent('button-click', {
      detail: { value },
      bubbles: true,
      composed: true
    }));
  }
}
