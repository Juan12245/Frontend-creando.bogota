
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { AuthModalService } from '../../services/auth-modal';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  imports: [ReactiveFormsModule, CommonModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private fb = inject(FormBuilder);
  private AuthService = inject(AuthService);
  private router = inject(Router);
  private AuthModalService = inject(AuthModalService);

  cargando = signal<boolean>(false);
  error = signal<string>('');
  mostrarPassword = signal<boolean>(false);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(5)]],
  });

  cerrarModal(): void {
    this.AuthModalService.closeLogin();
  }

  alternarPassword(): void {
    this.mostrarPassword.update((v) => !v);
  }

  ingresar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.cargando.set(true);
    this.error.set('');

    this.AuthService.ingresar(this.form.value as any).subscribe({
      next: (response) => {
        this.cargando.set(false);
        const email = this.form.value.email!;
        this.AuthService.guardarSesion(response.token, email);
        this.AuthModalService.closeLogin();

        Swal.fire({
          icon: 'success',
          title: 'Ingreso exitoso',
          text: 'Usuario ingresado correctamente',
          confirmButtonText: 'Continuar',
          confirmButtonColor: '#e8a7a6',
        });
      },
      error: (err) => {
        this.cargando.set(false);

        const mensajeBackend =
          typeof err?.error === 'string'
            ? err.error
            : err?.error?.msg ||
              err?.error?.message ||
              err?.error?.mensaje ||
              err?.error?.errors?.[0]?.msg ||
              'Error al ingresar';

        this.error.set(mensajeBackend);

        Swal.fire({
          icon: 'error',
          title: 'Error al ingresar',
          text: mensajeBackend,
          confirmButtonText: 'Intentar de nuevo',
          confirmButtonColor: '#e8a7a6',
        });
      },
    });
  }
}