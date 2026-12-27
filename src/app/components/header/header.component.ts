import { AfterViewInit, Component, DestroyRef, HostListener, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { LanguageSwitcherComponent } from '../language-switcher/language-switcher.component';
import { TerminalNavComponent } from '../terminal-nav/terminal-nav.component';
import { IconComponent } from '../icon/icon.component';
import { PortfolioService } from '../../services/portfolio.service';
import { ThemeService } from '../../services/theme.service';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [CommonModule, TranslateModule, LanguageSwitcherComponent, TerminalNavComponent, IconComponent],
    templateUrl: './header.component.html',
    styleUrl: './header.component.css'
})
export class HeaderComponent implements AfterViewInit {
    private destroyRef = inject(DestroyRef);
    theme = inject(ThemeService);
    /** id of the section crossing a line in the upper third of the screen */
    section = signal('');
    isMenuOpen = signal(false);
    cvUrl = '';

    links = [
        { id: 'about', key: 'NAV.ABOUT' },
        { id: 'projects', key: 'NAV.PROJECTS' },
        { id: 'stack', key: 'NAV.STACK' },
        { id: 'experience', key: 'NAV.EXPERIENCE' },
        { id: 'contact', key: 'NAV.CONTACT' }
    ];

    constructor() {
        inject(PortfolioService).profile$.subscribe(p => this.cvUrl = p.cvUrl);
    }

    ngAfterViewInit(): void {
        if (!('IntersectionObserver' in window)) return;
        const io = new IntersectionObserver(entries => {
            for (const e of entries) {
                if (e.isIntersecting) this.section.set(e.target.id);
                else if (this.section() === e.target.id) this.section.set('');
            }
        }, { rootMargin: '-35% 0px -65% 0px' });
        // the sections render after the header
        setTimeout(() => this.links.forEach(l => {
            const el = document.getElementById(l.id);
            if (el) io.observe(el);
        }));
        this.destroyRef.onDestroy(() => io.disconnect());
    }

    toggleMenu(): void {
        this.isMenuOpen.update(v => !v);
    }

    @HostListener('document:keydown.escape')
    closeMenu(): void {
        this.isMenuOpen.set(false);
    }
}
