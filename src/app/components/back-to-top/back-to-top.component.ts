// src/app/components/back-to-top/back-to-top.component.ts
import { Component, HostListener, signal } from '@angular/core';

@Component({
    selector: 'app-back-to-top',
    standalone: true,
    template: `
        <button type="button" class="fab" [class.visible]="visible()" [attr.tabindex]="visible() ? 0 : -1" [attr.aria-hidden]="!visible()" (click)="scrollTop()" aria-label="Back to top">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="18 15 12 9 6 15"></polyline>
            </svg>
        </button>
    `,
    styles: [`
        .fab {
            position: fixed;
            bottom: 24px; right: 24px;
            width: 44px; height: 44px;
            border-radius: var(--radius-md);
            background: var(--paper);
            border: 1px solid var(--border-default);
            color: var(--text-muted);
            cursor: pointer;
            opacity: 0;
            transform: translateY(20px);
            pointer-events: none;
            transition: opacity 0.3s, transform 0.3s var(--ease-out), color 0.2s, border-color 0.2s;
            display: flex; align-items: center; justify-content: center;
            z-index: 900;
        }
        .fab.visible {
            opacity: 1;
            pointer-events: auto;
            transform: translateY(0);
        }
        .fab:hover {
            border-color: var(--text-muted);
            color: var(--text-primary);
        }
    `]
})
export class BackToTopComponent {
    visible = signal(false);

    @HostListener('window:scroll')
    onScroll(): void {
        // shown mid-page; hidden over the footer, which has its own way back up
        const nearEnd = window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 480;
        this.visible.set(window.scrollY > 500 && !nearEnd);
    }

    scrollTop(): void {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        (document.querySelector('.brand') as HTMLElement | null)?.focus({ preventScroll: true });
    }
}
