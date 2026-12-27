// src/app/components/tech-badge/tech-badge.component.ts
import { Component, Input } from '@angular/core';
import { TechIconComponent } from '../tech-icon/tech-icon.component';

/** A technology's logo in front of its name. */
@Component({
    selector: 'app-tech-badge',
    standalone: true,
    imports: [TechIconComponent],
    template: `<span class="badge"><app-tech-icon [name]="name" [size]="18" [plain]="true"></app-tech-icon>{{ name }}</span>`,
    styles: [`
        .badge {
            display: inline-flex;
            align-items: center;
            gap: var(--space-2);
            min-height: 34px;
            padding: 0 14px 0 var(--space-3);
            border: 1px solid var(--border);
            border-radius: var(--radius-full);
            background: var(--surface);
            color: var(--text);
            font: 600 14px/1.2 var(--font-body);
            white-space: nowrap;
        }
    `]
})
export class TechBadgeComponent {
    @Input() name = '';
}
