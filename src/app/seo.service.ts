import {DOCUMENT} from '@angular/common';
import {inject, Injectable} from '@angular/core';
import {Meta} from '@angular/platform-browser';
import {ActivatedRoute, NavigationEnd, Router} from '@angular/router';
import {filter} from 'rxjs';

/** Public address of the app. Canonical links always point here, wherever the app is served from. */
export const SITE_URL = 'https://codehelio.com/gpacalculator/';

const DEFAULT_DESCRIPTION =
  'Free BIT GPA calculator for UCSC Bachelor of Information Technology students. Enter your grades to see your ' +
  'level and cumulative GPA, progression and degree eligibility for the 2022 to 2026/27 intakes.';

/**
 * Keeps the canonical link, description, robots and social tags in step with the current page.
 * Pages set `data: {path, description, noindex}` in app.routes.ts; the title comes from the route's `title`.
 */
@Injectable({providedIn: 'root'})
export class SeoService {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  start(): void {
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(() => this.update());
  }

  private update(): void {
    let r = this.route.snapshot;
    while (r.firstChild) r = r.firstChild;
    const data = r.data as {path?: string; description?: string; noindex?: boolean};

    const url = SITE_URL + (data.path ?? '');
    const description = data.description ?? DEFAULT_DESCRIPTION;
    const title = this.doc.title;

    this.canonical().setAttribute('href', url);
    this.meta.updateTag({name: 'description', content: description});
    this.meta.updateTag({name: 'robots', content: data.noindex ? 'noindex, follow' : 'index, follow'});
    this.meta.updateTag({property: 'og:url', content: url});
    this.meta.updateTag({property: 'og:title', content: title});
    this.meta.updateTag({property: 'og:description', content: description});
    this.meta.updateTag({name: 'twitter:title', content: title});
    this.meta.updateTag({name: 'twitter:description', content: description});
  }

  private canonical(): HTMLLinkElement {
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.rel = 'canonical';
      this.doc.head.appendChild(link);
    }
    return link;
  }
}
