import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { PortfolioService } from '../../services/portfolio.service';
import { ProjectFocusService } from '../../services/project-focus.service';
import { TechBadgeComponent } from '../tech-badge/tech-badge.component';
import { IconComponent } from '../icon/icon.component';
import { HeadingComponent } from '../heading/heading.component';

@Component({
    selector: 'app-experience',
    standalone: true,
    imports: [CommonModule, AsyncPipe, TranslateModule, TechBadgeComponent, IconComponent, HeadingComponent],
    templateUrl: './experience.component.html',
    styleUrl: './experience.component.css'
})
export class ExperienceComponent {
    private portfolio = inject(PortfolioService);
    focus = inject(ProjectFocusService);

    experiences$ = this.portfolio.experiences$;
}
