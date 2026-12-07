import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { map } from 'rxjs';
import { PortfolioService } from '../../services/portfolio.service';
import { ProjectFocusService } from '../../services/project-focus.service';
import { TechIconComponent } from '../tech-icon/tech-icon.component';

@Component({
    selector: 'app-experience',
    standalone: true,
    imports: [CommonModule, AsyncPipe, TranslateModule, TechIconComponent],
    templateUrl: './experience.component.html',
    styleUrl: './experience.component.css'
})
export class ExperienceComponent {
    private portfolio = inject(PortfolioService);
    focus = inject(ProjectFocusService);

    experiences$ = this.portfolio.experiences$;
    /** exams in preparation, shown as one line, not a section */
    certs$ = this.portfolio.certifications$.pipe(map(cs => cs.filter(c => c.status !== 'obtained')));

    issuerIcon(issuer: string): string {
        return ({ 'HashiCorp': 'Terraform', 'Microsoft': 'Azure', 'Amazon Web Services': 'AWS' } as Record<string, string>)[issuer] ?? issuer;
    }
}
