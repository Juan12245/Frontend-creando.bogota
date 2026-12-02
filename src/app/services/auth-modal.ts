import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthModalService {

    
  isLoginOpen = signal(false);
  isRegisterOpen = signal(false);

  openLogin(): void {
    this.isRegisterOpen.set(false)
    this.isLoginOpen.set(true);
  }

  closeLogin(): void {
    this.isLoginOpen.set(false);
  }

  openRegister():void{
    this.isRegisterOpen.set(true);
    this.isLoginOpen.set(false);
    }
    closeRegister():void{
    this.isRegisterOpen.set(false);
    }
  }

