import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { PortfolioService } from '../../services/portfolio.service';
import { TechIconComponent } from '../tech-icon/tech-icon.component';

@Component({
    selector: 'app-hero',
    standalone: true,
    imports: [CommonModule, AsyncPipe, TranslateModule, TechIconComponent],
    templateUrl: './hero.component.html',
    styleUrl: './hero.component.css'
})
export class HeroComponent {
    private portfolio = inject(PortfolioService);
    profile$ = this.portfolio.profile$;
}
