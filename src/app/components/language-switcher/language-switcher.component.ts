// src/app/components/language-switcher/language-switcher.component.ts
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';

@Component({
    selector: 'app-language-switcher',
    standalone: true,
    imports: [CommonModule],
    template: `
        <div class="lang" role="group" aria-label="Language">
            <button type="button"
                *ngFor="let l of langs"
                class="lang-btn"
                [class.active]="current() === l.code"
                [attr.aria-pressed]="current() === l.code"
                [attr.lang]="l.code"
                [attr.aria-label]="l.name"
                (click)="switch(l.code)">
                {{ l.code.toUpperCase() }}
            </button>
        </div>
    `,
    styles: [`
        .lang { display: flex; gap: 2px; font-family: var(--font-mono); }
        .lang-btn {
            min-width: 40px;
            min-height: 44px;
            padding: 0 8px;
            border: none;
            border-radius: var(--radius-sm);
            background: none;
            color: var(--faint);
            font-family: inherit;
            font-size: 0.8125rem;
            cursor: pointer;
            transition: color 0.2s, background-color 0.2s;
        }
        .lang-btn:hover { color: var(--ink); }
        .lang-btn.active { color: var(--ink); background: var(--surface-2); }
    `]
})
export class LanguageSwitcherComponent {
    private translate = inject(TranslateService);
    langs = [{ code: 'en', name: 'English' }, { code: 'fr', name: 'Français' }, { code: 'de', name: 'Deutsch' }];
    current = signal(this.translate.currentLang || this.translate.defaultLang || 'en');

    constructor() {
        this.translate.onLangChange.subscribe(e => this.current.set(e.lang));
    }

    switch(l: string): void {
        this.translate.use(l);
        this.current.set(l);
    }
}
