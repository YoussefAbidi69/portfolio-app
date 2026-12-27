import { Component, Input } from '@angular/core';

const EDGES = {
    wave: 'M0 141V140C84 140 70 64 236 62H1170C1340 62 1424 44 1440 0V141Z',
    round: 'M0 141V140C6 84 40 62 120 62H1320C1400 62 1434 84 1440 140V141Z'
};

/** A full-width stretch of the page. Its curved top edge laps over the band before it. */
@Component({
    selector: '[appBand]',
    standalone: true,
    host: {
        class: 'vo-band',
        '[class.vo-fill-raised]': 'raised',
        '[class.has-edge]': '!!edge',
        '[class.is-last]': 'last',
        '[attr.data-theme]': 'theme'
    },
    template: `
        @if (edge) {
            <svg class="vo-edge" [class.is-flip]="flip" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true"><path [attr.d]="edges[edge]" /></svg>
        }
        @if (blobs) {
            <span class="vo-blob" style="width: 230px; height: 230px; right: -90px; top: -80px"></span>
            <span class="vo-blob" style="width: 300px; height: 300px; left: -210px; top: 330px"></span>
        }
        @if (lines) {
            <svg class="vo-lines" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true"><path d="M1390 60C1460 160 1360 260 1376 380S1440 520 1470 560M-20 470C70 440 60 330 120 300" /></svg>
        }
        <div class="vo-inner"><ng-content></ng-content></div>
    `
})
export class BandComponent {
    @Input() theme: 'dark' | 'light' | null = null;
    @Input() edge: 'wave' | 'round' | null = null;
    @Input() flip = false;
    @Input() raised = false;
    @Input() lines = false;
    @Input() blobs = false;
    /** the footer's edge follows, but it is not a sibling */
    @Input() last = false;
    readonly edges = EDGES;
}
