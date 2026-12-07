import { AfterViewInit, Component, DestroyRef, ElementRef, computed, effect, inject, signal, untracked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { PortfolioService } from '../../services/portfolio.service';
import { TechIconComponent } from '../tech-icon/tech-icon.component';
import { TechBadgeComponent } from '../tech-badge/tech-badge.component';
import { Project } from '../../models/portfolio.models';
import { ProjectFocusService } from '../../services/project-focus.service';

type Filter = 'all' | 'cloud' | 'devops' | 'web' | 'ai' | 'other';

/** Projects as case studies in one window: the list beside the open project. */
@Component({
    selector: 'app-projects',
    standalone: true,
    imports: [CommonModule, TranslateModule, TechIconComponent, TechBadgeComponent],
    templateUrl: './projects.component.html',
    styleUrl: './projects.component.css'
})
export class ProjectsComponent implements AfterViewInit {
    private portfolio = inject(PortfolioService);
    private host = inject(ElementRef<HTMLElement>);
    private destroyRef = inject(DestroyRef);

    /** DevOps and cloud work first */
    private readonly order = ['devops_gitops_platform', 'ecommerce_gitops_azure', 'pi-cloud', 'ase-visitor', 'gamemasterfx', 'qt-factory'];

    /** keys of PROJECTS.<KEY> in the i18n files */
    private readonly i18nKey: Record<string, string> = {
        'devops_gitops_platform': 'DEVOPS_GITOPS',
        'ecommerce_gitops_azure': 'ECOMMERCE_GITOPS_AZURE',
        'pi-cloud': 'PI_CLOUD',
        'ase-visitor': 'ASE_VISITOR',
        'gamemasterfx': 'GAMEMASTER',
        'qt-factory': 'QT'
    };

    /** how code becomes a running service, left to right */
    private readonly flows: Record<string, string[]> = {
        'devops_gitops_platform': ['Jenkins', 'Kaniko', 'Helm', 'Argo CD', 'Kubernetes'],
        'ecommerce_gitops_azure': ['GitLab CI', 'Kustomize', 'Argo CD', 'Kubernetes', 'Azure'],
        'pi-cloud':               ['Ansible', 'OpenStack', 'Kubernetes', 'Spring Boot', 'Angular'],
        'ase-visitor':            ['Angular', 'Spring Boot', 'MySQL'],
        'gamemasterfx':           ['Symfony 6', 'JavaFX', 'MySQL'],
        'qt-factory':             ['Qt', 'C++', 'Arduino']
    };

    private all = toSignal(this.portfolio.projects$, { initialValue: [] as Project[] });

    private sorted = computed(() => [...this.all()].sort(
        (a, b) => this.rank(a.id) - this.rank(b.id)));

    /** only the categories that hold a project */
    filters = computed(() => {
        const cats = new Set(this.sorted().map(p => p.category));
        return (['all', 'cloud', 'devops', 'web', 'ai', 'other'] as Filter[])
            .filter(f => f === 'all' || cats.has(f as Project['category']))
            .map(key => ({ key, i18n: 'PROJECTS_SECTION.FILTER.' + key.toUpperCase() }));
    });

    active = signal<Filter>('all');
    selectedId = signal<string | null>(null);
    paused = signal(false);

    visible = computed(() => {
        const f = this.active();
        return f === 'all' ? this.sorted() : this.sorted().filter(p => p.category === f);
    });

    current = computed(() => {
        const list = this.visible();
        return list.find(p => p.id === this.selectedId()) ?? list[0] ?? null;
    });

    /* line-carries-colour moment */
    armed = signal(false);
    running = signal(false);

    constructor() {
        const focus = inject(ProjectFocusService).focus;
        effect(() => {
            const id = focus();
            if (!id) return;
            untracked(() => { this.active.set('all'); this.selectedId.set(id); });
        }, { allowSignalWrites: true });
        if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            this.paused.set(true);
        }
    }

    ngAfterViewInit(): void {
        const el = this.host.nativeElement.querySelector('section') as HTMLElement;
        const still = window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 767px)').matches;
        if (!el || still || !('IntersectionObserver' in window)) return;

        // arm only when the section starts below the fold, so it never hides what is on screen
        if (el.getBoundingClientRect().top < window.innerHeight * 0.6) return;
        this.armed.set(true);
        // any part in view runs it once, from above or below (a restored scroll lands mid-page)
        const io = new IntersectionObserver(entries => {
            if (entries.some(e => e.isIntersecting)) {
                this.running.set(true);
                io.disconnect();
            }
        }, { threshold: 0, rootMargin: '0px 0px -20% 0px' });
        io.observe(el);
        this.destroyRef.onDestroy(() => io.disconnect());
    }

    setFilter(f: Filter): void {
        this.active.set(f);
        this.selectedId.set(null);
    }

    select(id: string): void {
        this.selectedId.set(id);
    }

    /** arrow keys move between tabs (vertical tablist) */
    onListKey(e: KeyboardEvent): void {
        const keys = ['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'Home', 'End'];
        if (!keys.includes(e.key)) return;
        e.preventDefault();
        const list = this.visible();
        const i = list.findIndex(p => p.id === this.current()?.id);
        let n = i;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = (i + 1) % list.length;
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = (i - 1 + list.length) % list.length;
        if (e.key === 'Home') n = 0;
        if (e.key === 'End') n = list.length - 1;
        this.select(list[n].id);
        setTimeout(() => (this.host.nativeElement.querySelector('#tab-' + list[n].id) as HTMLElement)?.focus());
    }

    flowFor(p: Project): string[] {
        return this.flows[p.id] || p.stack.slice(0, 4);
    }

    caseKey(p: Project, part: 'PROBLEM' | 'BUILT' | 'RESULT'): string {
        return `PROJECTS.${this.i18nKey[p.id] ?? ''}.${part}`;
    }

    trackId(_i: number, p: Project): string {
        return p.id;
    }

    formatDate(dateStr: string): string {
        const [y, m] = dateStr.split('-');
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return `${months[parseInt(m, 10) - 1]} ${y}`;
    }

    private rank(id: string): number {
        const i = this.order.indexOf(id);
        return i === -1 ? 99 : i;
    }
}
