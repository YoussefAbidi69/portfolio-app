import { Injectable, signal } from '@angular/core';

/** Lets another section open a project's case study (experience → projects). */
@Injectable({ providedIn: 'root' })
export class ProjectFocusService {
    /** a new object each time, so the same project can be opened twice */
    readonly focus = signal<{ id: string } | null>(null);

    open(id: string): void {
        this.focus.set({ id });
    }
}
