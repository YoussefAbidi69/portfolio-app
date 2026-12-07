import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
    isDark = signal(true);

    constructor() {
        const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('theme') : null;
        // dark is the designed default; light is an opt-in
        const dark = saved ? saved === 'dark' : true;
        this.isDark.set(dark);
        this.apply(dark);
    }

    toggle(): void {
        const next = !this.isDark();
        this.isDark.set(next);
        this.apply(next);
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem('theme', next ? 'dark' : 'light');
        }
    }

    private apply(dark: boolean): void {
        document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    }
}
