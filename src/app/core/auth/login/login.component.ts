import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' })
});

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);

  loginForm = this.fb.group({
    email: [''],
    password: ['']
  });

  errors: Record<string, string> = {};

  onSubmit() {
    const data = this.loginForm.value;
    const result = loginSchema.safeParse(data);
    
    if (!result.success) {
      this.errors = result.error.issues.reduce((acc: any, err: any) => {
        if (err.path[0]) acc[err.path[0].toString()] = err.message;
        return acc;
      }, {});
      return;
    }
    
    this.errors = {};
    console.log('Login successful with Zod validation:', result.data);
    this.router.navigate(['/']);
  }
}
