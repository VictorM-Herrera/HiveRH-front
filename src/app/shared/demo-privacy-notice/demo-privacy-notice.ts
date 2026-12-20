import { Component } from '@angular/core';

@Component({
  selector: 'app-demo-privacy-notice',
  template: `
    <p>
      <strong>Demo pública y compartida.</strong>
      Usá solo datos ficticios. No ingreses datos personales ni subas documentos reales.
    </p>
  `,
  styles: `
    :host {
      display: block;
    }

    p {
      border-inline-start: 4px solid var(--hive-honey);
      border-radius: 8px;
      background: var(--hive-canvas);
      padding: 10px 12px;
      color: var(--hive-ink);
      font-size: 14px;
      line-height: 1.5;
    }

    :host(.compact) p {
      border-inline-start-width: 2px;
      border-radius: 0;
      padding: 0;
      padding-inline-start: 8px;
      font-size: 12px;
    }
  `,
})
export class DemoPrivacyNotice {}
