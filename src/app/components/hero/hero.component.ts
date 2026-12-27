import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { PortfolioService } from '../../services/portfolio.service';
import { IconComponent } from '../icon/icon.component';

@Component({
    selector: 'app-hero',
    standalone: true,
    imports: [CommonModule, AsyncPipe, TranslateModule, IconComponent],
    templateUrl: './hero.component.html',
    styleUrl: './hero.component.css'
})
export class HeroComponent {
    profile$ = inject(PortfolioService).profile$;

    /** counts of what the page itself shows */
    facts = [
        { value: 6, icon: 'folder-kanban', key: 'HERO.STATS.PROJECTS' },
        { value: 2, icon: 'workflow', key: 'HERO.STATS.GITOPS' },
        { value: 2, icon: 'briefcase', key: 'HERO.STATS.INTERNSHIPS' },
        { value: 3, icon: 'file-text', key: 'HERO.STATS.EXAMS' }
    ];
}
