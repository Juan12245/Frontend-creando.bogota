import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule} from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import Swal from 'sweetalert2'
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  imports: [ReactiveFormsModule, CommonModule],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  private fb = inject (FormBuilder)
  private AuthService = inject (AuthService)
private router = inject(Router)
}
