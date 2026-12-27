import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { TechIconComponent } from '../tech-icon/tech-icon.component';
import { IconComponent } from '../icon/icon.component';
import { HeadingComponent } from '../heading/heading.component';

/** The real pipeline of gitops-demo-app (README), one step a stage. */
@Component({
    selector: 'app-process',
    standalone: true,
    imports: [CommonModule, TranslateModule, TechIconComponent, IconComponent, HeadingComponent],
    templateUrl: './process.component.html',
    styleUrl: './process.component.css'
})
export class ProcessComponent {
    /** texts are PROCESS.<KEY> in the i18n files */
    steps = [
        { icon: 'Git', key: 'COMMIT' },
        { icon: 'Kaniko', key: 'BUILD' },
        { icon: 'Docker', key: 'PUSH' },
        { icon: 'Helm', key: 'UPDATE' },
        { icon: 'Argo CD', key: 'SYNC' },
        { icon: 'Prometheus', key: 'WATCH' }
    ];
}
