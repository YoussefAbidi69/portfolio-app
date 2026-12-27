import { Component, Input } from '@angular/core';

/** Section title: a pill tag, then a headline with one *starred* word highlighted. */
@Component({
    selector: 'app-heading',
    standalone: true,
    template: `
        <div class="vo-sech">
            <p class="vo-eyebrow eyebrow">{{ tag }}</p>
            <h2 [class]="big ? 'display-lg' : 'heading-wide'">@for (part of parts; track $index) {@if ($odd) {<span class="vo-mark">{{ part }}</span>} @else {{{ part }}}}</h2>
            <ng-content></ng-content>
        </div>
    `,
    styles: [`:host { display: block; }`]
})
export class HeadingComponent {
    @Input() tag = '';
    @Input() big = false;
    parts: string[] = [];
    @Input() set title(t: string) { this.parts = (t ?? '').split('*'); }
}
