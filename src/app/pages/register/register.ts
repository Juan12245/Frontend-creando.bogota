import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  Validators,
  ReactiveFormsModule,
  ValidationErrors,
} from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { AuthModalService } from '../../services/auth-modal';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

function contraseñasCoinciden(group: AbstractControl): ValidationErrors | null {
  const pass = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;

  if (!pass || !confirm) return null;
  return pass === confirm ? null : { noCoinciden: true };
}

@Component({
  imports: [ReactiveFormsModule, CommonModule],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  private fb = inject(FormBuilder);
  private AuthService = inject(AuthService);
  private router = inject(Router);
  private AuthModalService = inject(AuthModalService);

  cargando = signal<boolean>(false);
  error = signal<string>('');
  mostrarPassword = signal<boolean>(false);
  mostrarConfirmPassword = signal<boolean>(false);

  form = this.fb.group(
    {
      name: ['', [Validators.required, Validators.minLength(1)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(3)]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: contraseñasCoinciden }
  );

  cerrarModal(): void {
    this.AuthModalService.closeRegister();
  }

  alternarPassword(): void {
    this.mostrarPassword.update((v) => !v);
  }

  alternarConfirmPassword(): void {
    this.mostrarConfirmPassword.update((v) => !v);
  }

  registrar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.cargando.set(true);
    this.error.set('');

    const { name, email, password } = this.form.value;

    this.AuthService.registrar({ name, email, password } as any).subscribe({
      next: () => {
        this.cargando.set(false);
        this.AuthModalService.closeRegister();

        Swal.fire({
          icon: 'success',
          title: 'Registro exitoso',
          text: 'Usuario registrado correctamente',
          confirmButtonText: 'Ingresar',
          confirmButtonColor: 'Pink',
        }).then(() => {
          this.AuthModalService.openLogin();
        });
      },
      error: (err) => {
        this.cargando.set(false);

        if (Array.isArray(err?.error?.errors) && err.error.errors.length > 0) {
          err.error.errors.forEach((e: any) => {
            const control = this.form.get(e.path || e.param);
            if (control) {
              control.setErrors({ serverError: e.msg });
            }
          });
          this.form.markAllAsTouched();
        }

        const mensajeBackend =
          typeof err?.error === 'string'
            ? err.error
            : err?.error?.msg ||
              err?.error?.message ||
              err?.error?.mensaje ||
              err?.error?.errors?.[0]?.msg ||
              'Error al registrar el usuario';

        this.error.set(mensajeBackend);

        Swal.fire({
          icon: 'error',
          title: 'No se pudo registrar',
          text: mensajeBackend,
          confirmButtonText: 'Intentar de nuevo',
          confirmButtonColor: 'Pink',
        });
      },
    });
  }

  traerErrorDeLosCampos(field: string): string | null {
    const control = this.form.get(field);

    if (!control || !control.touched) return null;
    if (control.hasError('serverError')) return control.getError('serverError');

    if (field === 'confirmPassword') {
      if (control.hasError('required')) return 'Confirma tu contraseña';
      if (this.form.hasError('noCoinciden')) return 'Las contraseñas no coinciden';
    }

    if (control.errors) return 'Campo inválido';
    return null;
  }
}