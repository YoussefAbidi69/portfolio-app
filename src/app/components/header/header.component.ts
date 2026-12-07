import { Component, HostListener, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { LanguageSwitcherComponent } from '../language-switcher/language-switcher.component';
import { ThemeService } from '../../services/theme.service';
import { TerminalNavComponent } from '../terminal-nav/terminal-nav.component';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [CommonModule, TranslateModule, LanguageSwitcherComponent, TerminalNavComponent],
    templateUrl: './header.component.html',
    styleUrl: './header.component.css'
})
export class HeaderComponent {
    isMenuOpen = signal(false);
    isScrolled = signal(false);
    theme = inject(ThemeService);
    email = '';

    constructor() {
        inject(PortfolioService).profile$.subscribe(p => this.email = p.email);
    }

    toggleMenu(): void {
        this.isMenuOpen.update(v => !v);
        document.body.style.overflow = this.isMenuOpen() ? 'hidden' : '';
    }

    @HostListener('document:keydown.escape')
    onEscape(): void {
        this.closeMenu();
    }

    closeMenu(): void {
        this.isMenuOpen.set(false);
        document.body.style.overflow = '';
    }

    @HostListener('window:scroll')
    onScroll(): void {
        this.isScrolled.set(window.scrollY > 20);
    }
}
