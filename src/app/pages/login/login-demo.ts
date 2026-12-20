import { Component, input, output } from '@angular/core';
import type { DemoAccount } from '../../../environments/environment.model';

@Component({
  selector: 'app-login-demo',
  templateUrl: './login-demo.html',
  styleUrl: './login-demo.css',
})
export class LoginDemo {
  readonly accounts = input.required<readonly DemoAccount[]>();
  readonly disabled = input(false);
  readonly accountSelected = output<DemoAccount>();

  selectAccount(account: DemoAccount, dialog: HTMLDialogElement) {
    dialog.close();
    this.accountSelected.emit(account);
  }
}
