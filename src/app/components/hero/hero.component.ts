import { Component, DestroyRef, inject, signal } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { PortfolioService } from '../../services/portfolio.service';
import { TechIconComponent } from '../tech-icon/tech-icon.component';

/** The real pipeline of gitops-demo-app (README), shown as a Jenkins run. */
@Component({
    selector: 'app-hero',
    standalone: true,
    imports: [CommonModule, AsyncPipe, TranslateModule, TechIconComponent],
    templateUrl: './hero.component.html',
    styleUrl: './hero.component.css'
})
export class HeroComponent {
    private portfolio = inject(PortfolioService);
    profile$ = this.portfolio.profile$;

    stages = [
        { icon: 'Git', name: 'Checkout', cmd: 'git push → main' },
        { icon: 'Kaniko', name: 'Build image', cmd: 'kaniko --dockerfile Dockerfile' },
        { icon: 'Docker', name: 'Push to Docker Hub', cmd: 'docker.io/…/gitops-demo-app' },
        { icon: 'Helm', name: 'Bump values.yaml', cmd: 'image.tag → new tag' },
        { icon: 'Git', name: 'Commit GitOps repo', cmd: 'git commit && git push' },
        { icon: 'Kubernetes', name: 'Roll out on Kind', cmd: 'deployment/gitops-demo-app' },
        { icon: 'Prometheus', name: 'Watch and alert', cmd: 'Prometheus → Grafana → Alertmanager' }
    ];

    /** index of the running stage; stages.length = all green */
    step = signal(0);
    paused = signal(false);

    private timer?: ReturnType<typeof setInterval>;

    constructor() {
        const reduce = typeof window !== 'undefined'
            && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) {
            this.step.set(this.stages.length);
            this.paused.set(true);
        } else {
            this.start();
        }
        inject(DestroyRef).onDestroy(() => this.stop());
    }

    togglePause(): void {
        if (this.paused()) { this.paused.set(false); this.start(); }
        else { this.paused.set(true); this.stop(); this.step.set(this.stages.length); }
    }

    /** one run: 7 stages + 2 beats green ≈ 3.6 s, then again */
    private start(): void {
        this.stop();
        this.timer = setInterval(() => {
            this.step.update(s => (s >= this.stages.length + 1 ? 0 : s + 1));
        }, 400);
    }

    private stop(): void {
        if (this.timer) clearInterval(this.timer);
    }
}
