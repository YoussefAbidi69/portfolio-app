// src/app/components/experience/experience.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { PortfolioService } from '../../services/portfolio.service';
import { SectionHeadingComponent } from '../section-heading/section-heading.component';
import { TechBadgeComponent } from '../tech-badge/tech-badge.component';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
    selector: 'app-experience',
    standalone: true,
    imports: [CommonModule, AsyncPipe, TranslateModule, SectionHeadingComponent, TechBadgeComponent, ScrollRevealDirective],
    templateUrl: './experience.component.html',
    styleUrl: './experience.component.css'
})
export class ExperienceComponent {
    private portfolio = inject(PortfolioService);
    experiences$ = this.portfolio.experiences$;
}
