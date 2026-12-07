// src/app/components/section-heading/section-heading.component.ts
import { Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
    selector: 'app-section-heading',
    standalone: true,
    imports: [NgIf],
    template: `
        <div class="section-head">
            <span class="kicker" *ngIf="kicker">{{ kicker }}</span>
            <h2 class="title">{{ title }}</h2>
            <p class="intro" *ngIf="intro">{{ intro }}</p>
        </div>
    `
})
export class SectionHeadingComponent {
    @Input() title = '';
    @Input() kicker?: string;
    @Input() intro?: string;
    /** Kept for template compatibility; no longer rendered. */
    @Input() num?: string;
    @Input() meta?: string;
}
