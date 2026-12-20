import { HttpErrorResponse } from '@angular/common/http';
import { afterNextRender, Component, inject, Injector, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { defer, finalize } from 'rxjs';
import { Router, RouterLink } from '@angular/router';
import { ToastComponent } from '../../components/toast/toast';
import { LoadingCircleComponent } from '../../components/loading-circle/loading-circle';
import { environment } from '../../../environments/environment';
import type { DemoAccount } from '../../../environments/environment.model';
import { LoginDemo } from './login-demo';
import { DemoPrivacyNotice } from '../../shared/demo-privacy-notice/demo-privacy-notice';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    LoadingCircleComponent,
    ToastComponent,
    LoginDemo,
    DemoPrivacyNotice,
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.css', './login-layout.css'],
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly _router = inject(Router);
  private readonly _fb = inject(NonNullableFormBuilder);
  private readonly injector = inject(Injector);
  readonly demoAccounts = environment.demoAccounts;
  readonly error = signal<string | null>(null);
  readonly accountUpdateMessage = signal<string | null>(
    this._router.currentNavigation()?.extras.state?.['accountUpdateMessage'] ?? null,
  );
  readonly isLoading = signal<boolean>(false);

  readonly loginForm = this._fb.group({
    identifier: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });

  useDemoAccount({ identifier, password }: DemoAccount, submitButton: HTMLButtonElement) {
    this.loginForm.reset({ identifier, password });
    this.error.set(null);
    afterNextRender(() => submitButton.focus(), { injector: this.injector });
  }

  login() {
    if (this.loginForm.invalid || this.isLoading()) {
      return;
    }

    this.accountUpdateMessage.set(null);
    this.error.set(null);
    this.isLoading.set(true);

    
    defer(() => this.authService.login(this.loginForm.getRawValue()))
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (response) => {
          if (response.mustChangePassword) {
            this._router.navigate(['/change-password'], { replaceUrl: true });
            return;
          }

          this._router.navigate(['/home']);
        },
        error: (error: unknown) => {
          this.error.set(
            error instanceof HttpErrorResponse && error.status === 401
              ? 'Credenciales inválidas.'
              : 'No pudimos iniciar sesión. Intentá nuevamente.',
          );
        },
      });
  }
}
