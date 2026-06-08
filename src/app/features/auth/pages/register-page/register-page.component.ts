import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register-page',
  imports: [ReactiveFormsModule],
  templateUrl: './register-page.component.html',
  styleUrl: './register-page.component.css',
})
export class RegisterPageComponent {
private readonly authService = inject(AuthService)
private readonly router= inject(Router)
private readonly formBuilder = inject (FormBuilder)

successMsg = signal<string>('');
errorMsg = signal<string>('');
isLoading = signal<boolean>(false); 
isShowPassword= false; 
isShowRePassword= false; 




togglePassword() {
  this.isShowPassword = !this.isShowPassword;
}

toggleRePassword() {
  this.isShowRePassword = !this.isShowRePassword;
}

  registerForm= this.formBuilder.group({
    name:['',[Validators.required, Validators.minLength(3), Validators.maxLength(10)]],
    email:['', [Validators.required, Validators.email,]],
    password:['', [Validators.required, Validators.minLength(8),Validators.pattern(/^[A-Z][a-z][0-9]{8,}$/)]],
    rePassword:['', [Validators.required]],
    phone:['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
  },
  { validators: this.passwordMissMatch });

//check pass & repass
  passwordMissMatch(registerForm: AbstractControl){
    const password = registerForm.get('password')?.value
    const repassword = registerForm.get('rePassword')?.value

    if(password===repassword){
      return null
    }
    else{
      return{passwordMissMatch:true}
  }
    
  }

//submit button
  submitData(): void {
    if (this.isLoading()) return;

    this.registerForm.markAllAsTouched();
    this.successMsg.set('');
    this.errorMsg.set('');

    if (this.registerForm.valid) {
      this.isLoading.set(true);

      this.authService.signup(this.registerForm.value).subscribe({
        next: () => {
          this.successMsg.set('Account created successfully!');
          this.errorMsg.set('');
          this.isLoading.set(false);
              localStorage.setItem('registeredEmail', this.registerForm.get('email')?.value || '');
          this.router.navigateByUrl('/auth/login')

        },
        error: (error: HttpErrorResponse) => {
          if (error.status === 409) {
            this.errorMsg.set('This email is already registered!');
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