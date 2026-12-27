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
        .lang { display: flex; }
        .lang-btn {
            min-width: 36px;
            min-height: 44px;
            padding: 0 6px;
            border: none;
            border-radius: var(--radius-full);
            background: none;
            color: var(--text-muted);
            font: 600 13px/16px var(--font-body);
            cursor: pointer;
            transition: color 0.16s ease-out;
        }
        .lang-btn:hover { color: var(--text); }
        .lang-btn.active { color: var(--accent-text); }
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
