import { Component, inject, InjectionToken, Signal } from '@angular/core';
import { RouterOutlet, type Routes } from '@angular/router';
import { NoahButtonComponent } from '../button/button.component';
import { NoahDialogComponent } from '../dialog/dialog.component';

export type NoahRemoteState = 'loading' | 'ready' | 'login' | 'forbidden' | 'error';

export interface NoahRemoteFrameContext {
  state: Signal<NoahRemoteState>;
  loadingMessage?: string;
  forbiddenMessage?: string;
  errorMessage?: string;
  signIn(): void;
  retry(): void;
}

const NOAH_REMOTE_FRAME = new InjectionToken<NoahRemoteFrameContext>('NOAH_REMOTE_FRAME');

@Component({
  selector: 'noah-remote-frame',
  standalone: true,
  imports: [RouterOutlet, NoahButtonComponent, NoahDialogComponent],
  templateUrl: './remote-frame.component.html',
  styleUrl: './remote-frame.component.scss',
})
export class NoahRemoteFrameComponent {
  protected readonly frame = inject(NOAH_REMOTE_FRAME);
}

export function createNoahRemoteRoutes(children: Routes, createContext: () => NoahRemoteFrameContext): Routes {
  return [{
    path: '',
    component: NoahRemoteFrameComponent,
    providers: [{ provide: NOAH_REMOTE_FRAME, useFactory: createContext }],
    children,
  }];
}
