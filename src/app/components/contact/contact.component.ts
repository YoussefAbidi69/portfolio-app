// src/app/components/contact/contact.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
    selector: 'app-contact',
    standalone: true,
    imports: [CommonModule, AsyncPipe, TranslateModule],
    templateUrl: './contact.component.html',
    styleUrl: './contact.component.css'
})
export class ContactComponent {
    private portfolio = inject(PortfolioService);
    profile$ = this.portfolio.profile$;
}
