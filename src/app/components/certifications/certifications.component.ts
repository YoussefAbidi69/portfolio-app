// src/app/components/certifications/certifications.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { PortfolioService } from '../../services/portfolio.service';
import { SectionHeadingComponent } from '../section-heading/section-heading.component';
import { TechIconComponent } from '../tech-icon/tech-icon.component';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
    selector: 'app-certifications',
    standalone: true,
    imports: [CommonModule, AsyncPipe, TranslateModule, SectionHeadingComponent, TechIconComponent, ScrollRevealDirective],
    templateUrl: './certifications.component.html',
    styleUrl: './certifications.component.css'
})
export class CertificationsComponent {
    private portfolio = inject(PortfolioService);
    certifications$ = this.portfolio.certifications$;

    /** Logo name for the issuer, falling back to the cert's short code tile. */
    issuerIcon(c: { issuer: string; shortCode?: string }): string {
        const byIssuer: Record<string, string> = { 'HashiCorp': 'Terraform', 'Microsoft': 'Azure', 'Amazon Web Services': 'AWS' };
        return byIssuer[c.issuer] || c.shortCode || c.issuer;
    }

    statusKey(status: string): string {
        return 'CERTIFICATIONS_SECTION.LABEL.' + status.toUpperCase();
    }
}
