import { NgTemplateOutlet } from '@angular/common';
import { Component, HostListener, OnInit, afterNextRender } from '@angular/core';
import { SideIndexComponent, SectionLink } from './components/side-index/side-index.component';
import { experience, skillGroups, teaching } from './profile';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgTemplateOutlet, SideIndexComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  host: { '[class.has-twin-banner]': 'showTwinBanner' }
})
export class AppComponent implements OnInit {
  private readonly storageThemeKey = 'arturblaya-theme';
  private readonly twinBannerStorageKey = 'arturblaya-twin-announcement-dismissed';
  private readonly mobileLayoutQuery = window.matchMedia('(max-width: 900px)');

  protected showTwinBanner = true;
  protected isIndexOpen = false;
  protected activeSectionId = 'top';
  protected isMobileLayout = this.mobileLayoutQuery.matches;
  protected theme: 'light' | 'dark' = 'light';

  protected readonly sectionLinks: SectionLink[] = [
    { id: 'top', label: 'Artur Blaya' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'ai', label: 'AI Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'interests', label: 'Contact' }
  ];

  protected readonly experience = experience;
  protected readonly teaching = teaching;
  protected readonly skillGroups = skillGroups;

  public constructor() {
    afterNextRender(() => {
      const section = this.sectionLinks.find((link) => `#${link.id}` === window.location.hash);
      if (section) {
        document.getElementById(section.id)?.scrollIntoView({ behavior: 'instant' });
      }

      this.updateActiveSection();
    });
  }

  public ngOnInit(): void {
    try {
      this.showTwinBanner = window.sessionStorage.getItem(this.twinBannerStorageKey) !== 'true';
    } catch {
      // The announcement can still be dismissed for the current page.
    }

    let storedTheme: string | null = null;
    try {
      storedTheme = window.localStorage.getItem(this.storageThemeKey);
    } catch {
      // The site can still use the system preference when storage is disabled.
    }

    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    this.theme = storedTheme === 'light' || storedTheme === 'dark' ? storedTheme : systemTheme;
    this.applyTheme();
  }

  protected dismissTwinBanner(): void {
    this.showTwinBanner = false;
    try {
      window.sessionStorage.setItem(this.twinBannerStorageKey, 'true');
    } catch {
      // Dismissal still applies for the current page.
    }
    document.getElementById('top')?.focus({ preventScroll: true });
  }

  protected toggleIndex(): void {
    this.isIndexOpen = !this.isIndexOpen;
  }

  protected closeIndex(): void {
    this.isIndexOpen = false;
  }

  protected toggleTheme(): void {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    this.applyTheme();
    try {
      window.localStorage.setItem(this.storageThemeKey, this.theme);
    } catch {
      // The selected theme still applies for the current page.
    }
  }

  @HostListener('window:scroll')
  protected updateActiveSection(): void {
    const scroller = document.scrollingElement;
    if (scroller && scroller.scrollTop > 0 &&
        scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2) {
      this.activeSectionId = this.sectionLinks[this.sectionLinks.length - 1].id;
      return;
    }

    for (let index = this.sectionLinks.length - 1; index >= 0; index -= 1) {
      const { id } = this.sectionLinks[index];
      const section = document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= 160) {
        this.activeSectionId = id;
        return;
      }
    }

    this.activeSectionId = 'top';
  }

  @HostListener('window:resize')
  protected onWindowResize(): void {
    if (this.mobileLayoutQuery.matches !== this.isMobileLayout) {
      this.isMobileLayout = this.mobileLayoutQuery.matches;
      this.closeIndex();
    }

    this.updateActiveSection();
  }

  private applyTheme(): void {
    document.documentElement.setAttribute('data-theme', this.theme);
    const themeColor = this.theme === 'dark' ? '#0d1117' : '#f5f5f7';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor);
  }
}
