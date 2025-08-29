import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { environment } from '../Environment/environment';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone : false
})
export class LoginComponent {
  loginForm: FormGroup;
  hide = true;
  inProgress = false;

  // Static texts
  title = 'Login';
  userId = 'User ID';
  userIdPlaceHolder = 'Enter User ID';
  userIdErrorMsg = 'User ID is required';
  password = 'Password';
  passwordPlaceHolder = 'Enter Password';
  passwordErrorMsg = 'Password is required';
  loginButton = 'Login';

  constructor(private fb: FormBuilder,   private router : Router ,    private http: HttpClient) {
    this.loginForm = this.fb.group({
      userId: ['', Validators.required],
      password: ['', Validators.required]
    });
  }
  
  private readonly loginUrl: string = `${environment.apiUrl}/${environment.loginControllerURL}`; 

 onSubmit(): void {
    const { userId, password } = this.loginForm.value;
    if (!userId || !password) {
      alert('Invalid Credentials');
      this.loginForm.markAllAsTouched();
      return;
    }

    const loginData = {
    userName: userId,  
    password: password,
  };
  
  this.http.post(`${this.loginUrl}`, loginData,  { responseType: 'text' }).subscribe({
  next: (role: string) => {

    localStorage.setItem('userId', this.loginForm.value.userId);
    localStorage.setItem('userRole', role.toLowerCase());
    
    if (role.toLowerCase() === 'admin' || role.toLowerCase() === 'user') {
      this.router.navigate(['/home']); 
    } 
    // else if (role.toLowerCase() === 'user') {
    //   this.router.naviga te(['/home']); 
    // } else {
    //   alert('Unauthorized Role, please verify User');
    // }
  },
  error: () => {
    alert('Invalid Username or Password');
  }
});
  }

  login() {
    this.inProgress = true;
    setTimeout(() => {
      this.inProgress = false;
      alert('Login successful!');
    }, 1500);
  }
}
