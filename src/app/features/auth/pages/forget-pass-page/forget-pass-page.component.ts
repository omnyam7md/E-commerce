import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-forget-pass-page',
  imports: [ReactiveFormsModule],
  templateUrl: './forget-pass-page.component.html',
  styleUrl: './forget-pass-page.component.css',
})
export class ForgetPassPageComponent {
  
  private readonly authService = inject(AuthService);
  private readonly formBuilder = inject(FormBuilder);

  successMsg = signal<string>('');
  errorMsg = signal<string>('');
  isLoading = signal<boolean>(false);

  resetForm: FormGroup = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
    verificationCode: ['', Validators.required],
    newPassword: ['', [
      Validators.required,
      Validators.minLength(8),
      Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/)
    ]],
  });

  step = signal<'sendCode' | 'verifyCode' | 'resetPassword'>('sendCode');

  // Send reset code to email
  sendCode(): void {
    if (this.isLoading()) return;
    this.errorMsg.set('');
    this.successMsg.set('');

    const email = this.resetForm.get('email')?.value;
    if (!email || this.resetForm.get('email')?.invalid) {
      this.errorMsg.set('Please enter a valid email.');
      return;
    }

    this.isLoading.set(true);
    this.authService.forgotPassword({ email }).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.successMsg.set('Verification code sent to your email.');
        this.step.set('verifyCode');
      },
      error: (error: HttpErrorResponse) => {
        this.isLoading.set(false);
        this.errorMsg.set(error.error?.message || 'Failed to send verification code.');
      }
    });
  }

  // Verify the reset code
  verifyCode(): void {
  if (this.isLoading()) return;

  const code = this.resetForm.get('verificationCode')?.value;

  this.isLoading.set(true);

  this.authService.verifyResetCode({
    resetCode: code
  }).subscribe({
    next: () => {
      this.isLoading.set(false);
      this.step.set('resetPassword');
      this.successMsg.set('Code verified successfully!');
    },
    error: (error) => {
      this.isLoading.set(false);
      this.errorMsg.set(error.error?.message || 'Invalid code');
    }
  });
}

  
  // Reset the password
 resetPassword(): void {
  if (this.isLoading()) return;

  this.errorMsg.set('');
  this.successMsg.set('');

  const email = this.resetForm.get('email')?.value;
  const newPassword = this.resetForm.get('newPassword')?.value;

  if (this.resetForm.get('newPassword')?.invalid) {
    this.errorMsg.set('Please enter a valid new password.');
    return;
  }

  this.isLoading.set(true);

  this.authService.resetPassword({
    email,
    newPassword
  }).subscribe({
    next: () => {
      this.isLoading.set(false);
      this.successMsg.set('Password reset successfully!');
      this.resetForm.reset();
      this.step.set('sendCode');
    },
    error: (error) => {
      this.isLoading.set(false);
      this.errorMsg.set(error.error?.message || 'Failed to reset password.');
    }
  });
}

}
