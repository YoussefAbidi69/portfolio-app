// src/app/components/tech-badge/tech-badge.component.ts
import { Component, Input } from '@angular/core';
import { TechIconComponent } from '../tech-icon/tech-icon.component';

@Component({
    selector: 'app-tech-badge',
    standalone: true,
    imports: [TechIconComponent],
    template: `<span class="badge"><app-tech-icon [name]="name" [size]="18"></app-tech-icon>{{ name }}</span>`,
    styles: [`
        .badge {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            height: 30px;
            padding: 0 11px 0 6px;
            border-radius: var(--radius-full);
            border: 1px solid var(--line);
            background: var(--surface);
            color: var(--text-secondary);
            font-size: 0.8rem;
            font-weight: 500;
            white-space: nowrap;
        }
    `]
})
export class TechBadgeComponent {
    @Input() name = '';
    @Input() color?: string;
}
