// src/app/components/tech-icon/tech-icon.component.ts
// Brand logo for a technology name (Simple Icons, CC0), or a lettered tile
// in the brand colour when no official logo is available.
import { Component, Input, computed, signal } from '@angular/core';
import { NgIf } from '@angular/common';
import { TECH_ICONS } from '../../data/tech-icons';

@Component({
    selector: 'app-tech-icon',
    standalone: true,
    imports: [NgIf],
    template: `
        <span class="ti"
              [class.dark-brand]="info().dark"
              [style.--brand]="info().color"
              [style.width.px]="size"
              [style.height.px]="size"
              [attr.title]="showTitle ? name : null"
              aria-hidden="true">
            <span *ngIf="info().icon" class="ti-logo" [style.--src]="'url(assets/icons/' + info().icon + '.svg)'"></span>
            <span *ngIf="!info().icon" class="ti-text" [style.font-size.px]="size * 0.34">{{ info().text }}</span>
        </span>
    `,
    styles: [`
        :host { display: inline-flex; flex-shrink: 0; }
        .ti {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            border-radius: 22%;
            background: color-mix(in srgb, var(--brand) 9%, var(--surface));
            border: 1px solid color-mix(in srgb, var(--brand) 16%, var(--line));
        }
        .ti-logo {
            width: 56%;
            height: 56%;
            background: var(--brand);
            -webkit-mask: var(--src) center / contain no-repeat;
            mask: var(--src) center / contain no-repeat;
        }
        .ti-text {
            font-weight: 700;
            letter-spacing: -0.02em;
            color: var(--brand);
        }
        /* Near-black brand colours would vanish in dark mode */
        :host-context([data-theme="dark"]) .dark-brand .ti-logo,
        :host-context([data-theme="dark"]) .dark-brand .ti-text { background-color: var(--ink); color: var(--ink); }
        :host-context([data-theme="dark"]) .dark-brand { background: var(--line-soft); border-color: var(--line); }
    `]
})
export class TechIconComponent {
    private nameSig = signal('');
    @Input() size = 36;
    @Input() showTitle = false;
    @Input() set name(v: string) { this.nameSig.set(v || ''); }
    get name(): string { return this.nameSig(); }

    info = computed(() => {
        const n = this.nameSig();
        const hit = TECH_ICONS[n];
        const color = hit?.color || '#64748B';
        const text = hit?.text || n.replace(/[^A-Za-z0-9+]/g, '').slice(0, 2);
        return { icon: hit?.icon, text, color, dark: luminance(color) < 0.08 };
    });
}

function luminance(hex: string): number {
    const m = hex.replace('#', '');
    const [r, g, b] = [0, 2, 4].map(i => {
        const c = parseInt(m.slice(i, i + 2), 16) / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
