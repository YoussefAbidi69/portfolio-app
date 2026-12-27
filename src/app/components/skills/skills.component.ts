import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { PortfolioService } from '../../services/portfolio.service';
import { TechBadgeComponent } from '../tech-badge/tech-badge.component';
import { HeadingComponent } from '../heading/heading.component';

@Component({
    selector: 'app-skills',
    standalone: true,
    imports: [CommonModule, AsyncPipe, TranslateModule, TechBadgeComponent, HeadingComponent],
    templateUrl: './skills.component.html',
    styleUrl: './skills.component.css'
})
export class SkillsComponent {
    skills$ = inject(PortfolioService).skills$;
}
