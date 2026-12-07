import { Injectable, signal } from '@angular/core';

/** Lets another section open a project's case study (experience → projects). */
@Injectable({ providedIn: 'root' })
export class ProjectFocusService {
    readonly focus = signal<string | null>(null);

    open(id: string): void {
        this.focus.set(id);
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    }
}
