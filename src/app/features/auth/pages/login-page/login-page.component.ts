import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators, AbstractControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { STORED_KEYS } from '../../../constants/storedkeys';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css',
})
export class LoginPageComponent {
private readonly authService = inject(AuthService)
private readonly router= inject(Router)
private readonly formBuilder = inject (FormBuilder)

successMsg = signal<string>('');
errorMsg = signal<string>('');
isLoading = signal<boolean>(false); 
isShowPassword= false; 



ngOnInit() {
  const savedEmail = localStorage.getItem('registeredEmail');
  if (savedEmail) {
    this.loginForm.patchValue({ email: savedEmail });
  }
}



togglePassword() {
  this.isShowPassword = !this.isShowPassword;
}


  loginForm:FormGroup= this.formBuilder.group({
    email:['', [Validators.required, Validators.email,]],
    password:['', [Validators.required, Validators.minLength(8),Validators.pattern(/^[A-Z][a-z][0-9]{8,}$/)]],
  },
);



//login button
  loginDate(): void {
    if (this.isLoading()) return;

    this.loginForm.markAllAsTouched();
    this.successMsg.set('');
    this.errorMsg.set('');

    if (this.loginForm.valid) {
      this.isLoading.set(true);
      this.authService.signin(this.loginForm.value).subscribe({
        next: (res) => {
          this.errorMsg.set('');
          this.isLoading.set(false);
          //set-token
          const token = res.token;
          this.authService.setToken(token);
          this.authService.decodeToken(token)
        
          //navigate to home
          this.router.navigateByUrl('/home');


        },
        error: (error: HttpErrorResponse) => {
          if (error.status === 409) {
            this.errorMsg.set('This email is not registered!');
          } else {
            this.errorMsg.set(error.error?.message || 'Something went wrong!');
          }
          this.successMsg.set('');
          this.isLoading.set(false);
        }
      });
    }
  }
}