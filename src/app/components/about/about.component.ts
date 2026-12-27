import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { PortfolioService } from '../../services/portfolio.service';
import { map } from 'rxjs';
import { TechIconComponent } from '../tech-icon/tech-icon.component';
import { HeadingComponent } from '../heading/heading.component';

@Component({
    selector: 'app-about',
    standalone: true,
    imports: [CommonModule, AsyncPipe, TranslateModule, TechIconComponent, HeadingComponent],
    templateUrl: './about.component.html',
    styleUrl: './about.component.css'
})
export class AboutComponent {
    private portfolio = inject(PortfolioService);
    profile$ = this.portfolio.profile$;
    /** exams in preparation */
    certs$ = this.portfolio.certifications$.pipe(map(cs => cs.filter(c => c.status !== 'obtained')));

    issuerIcon(issuer: string): string {
        return ({ 'HashiCorp': 'Terraform', 'Microsoft': 'Azure', 'Amazon Web Services': 'AWS' } as Record<string, string>)[issuer] ?? issuer;
    }
}
