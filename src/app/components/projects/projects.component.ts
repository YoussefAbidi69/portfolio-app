import { Component, ElementRef, ViewChild, computed, effect, inject, signal, untracked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { PortfolioService } from '../../services/portfolio.service';
import { TechIconComponent } from '../tech-icon/tech-icon.component';
import { IconComponent } from '../icon/icon.component';
import { Project } from '../../models/portfolio.models';
import { ThemeService } from '../../services/theme.service';
import { ProjectFocusService } from '../../services/project-focus.service';
import { HeadingComponent } from '../heading/heading.component';

/** Six project cards; each opens its case study in a dialog. */
@Component({
    selector: 'app-projects',
    standalone: true,
    imports: [CommonModule, TranslateModule, TechIconComponent, IconComponent, HeadingComponent],
    templateUrl: './projects.component.html',
    styleUrl: './projects.component.css'
})
export class ProjectsComponent {
    private portfolio = inject(PortfolioService);
    theme = inject(ThemeService);
    @ViewChild('dlg') private dlg!: ElementRef<HTMLDialogElement>;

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

    sorted = computed(() => [...this.all()].sort((a, b) => this.rank(a.id) - this.rank(b.id)));

    /** real screenshots, by project id */
    readonly shots: Record<string, { src: string; alt: string; w: number; h: number } | undefined> = {
        'devops_gitops_platform': { src: 'assets/images/argocd.webp', alt: 'PROJECTS.DEVOPS_GITOPS.SHOT_ALT', w: 1219, h: 727 }
    };

    selected = signal<Project | null>(null);
    parts = ['PROBLEM', 'BUILT', 'RESULT'] as const;

    constructor() {
        const focus = inject(ProjectFocusService).focus;
        effect(() => {
            const f = focus();
            if (f) untracked(() => this.open(f.id));
        }, { allowSignalWrites: true });
    }

    open(id: string): void {
        this.selected.set(this.all().find(p => p.id === id) ?? null);
        if (this.selected()) this.dlg.nativeElement.showModal();
    }

    /** the dialog's own box is filled by its content, so a click on it is a click outside */
    onBackdrop(e: MouseEvent): void {
        if (e.target === this.dlg.nativeElement) this.dlg.nativeElement.close();
    }

    flowFor(p: Project): string[] {
        return this.flows[p.id] || p.stack.slice(0, 4);
    }

    caseKey(p: Project, part: 'SHORT' | 'PROBLEM' | 'BUILT' | 'RESULT'): string {
        return `PROJECTS.${this.i18nKey[p.id] ?? ''}.${part}`;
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
