import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';

import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';
import { BackToTopComponent } from './components/back-to-top/back-to-top.component';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [
        CommonModule,
        HeaderComponent,
        HeroComponent,
        SkillsComponent,
        ExperienceComponent,
        ProjectsComponent,
        ContactComponent,
        FooterComponent,
        BackToTopComponent
    ],
    templateUrl: './app.component.html'
})
export class AppComponent {
    private translate = inject(TranslateService);

    constructor() {
        this.translate.addLangs(['en', 'fr', 'de']);
        this.translate.setDefaultLang('en');

        const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('lang') : null;
        const browser = this.translate.getBrowserLang();
        const initial = saved || (browser && ['en', 'fr', 'de'].includes(browser) ? browser : 'en');
        this.translate.use(initial);
        document.documentElement.lang = initial;
        document.documentElement.setAttribute('data-type', 'software');

        this.translate.onLangChange.subscribe(e => {
            if (typeof localStorage !== 'undefined') localStorage.setItem('lang', e.lang);
            document.documentElement.lang = e.lang;
        });
    }
}
