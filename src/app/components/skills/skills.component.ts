// src/app/components/skills/skills.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { PortfolioService } from '../../services/portfolio.service';
import { SectionHeadingComponent } from '../section-heading/section-heading.component';
import { TechIconComponent } from '../tech-icon/tech-icon.component';
import { TranslateService } from '@ngx-translate/core';
import { map, combineLatest } from 'rxjs';

@Component({
    selector: 'app-skills',
    standalone: true,
    imports: [CommonModule, AsyncPipe, TranslateModule, SectionHeadingComponent, TechIconComponent],
    templateUrl: './skills.component.html',
    styleUrl: './skills.component.css'
})
export class SkillsComponent {
    private portfolio = inject(PortfolioService);
    private translate = inject(TranslateService);

    skills$ = this.portfolio.skills$;

    meta$ = combineLatest([this.portfolio.skills$, this.translate.get('SKILLS.META')]).pipe(
        map(([skills, metaTpl]) => {
            const count = skills.reduce((a, c) => a + c.skills.length, 0);
            return `${count} ${metaTpl}`.replace('·', `· ${skills.length}`);
        })
    );

    levelKey(level?: string): string {
        return 'SKILLS.LEVEL.' + (level || 'beginner').toUpperCase();
    }

    getLevelNum(level?: string): number {
        return level === 'advanced' ? 3 : level === 'intermediate' ? 2 : 1;
    }

    iconPaths: Record<string, string> = {
        cloud:     'M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z',
        code:      'M16 18l6-6-6-6M8 6l-6 6 6 6',
        container: 'M21 8 12 3 3 8v8l9 5 9-5V8ZM3 8l9 5 9-5M12 13v8',
        pipeline:  'M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 9a9 9 0 0 1-9 9',
        activity:  'M22 12h-4l-3 9L9 3l-3 9H2',
        terminal:  'M4 17l6-6-6-6M12 19h8',
        server:    'M4 3h16v7H4zM4 14h16v7H4zM8 6.5h.01M8 17.5h.01',
        monitor:   'M3 4h18v12H3zM8 20h8M12 16v4'
    };
}
