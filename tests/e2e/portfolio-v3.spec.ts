import { test, expect } from '@playwright/test';

test('starts in English and preserves the Portuguese preference and theme on case studies', async ({
  page,
}) => {
  await page.goto('/');
  const html = page.locator('html');
  await expect(html).toHaveAttribute('lang', 'en');
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('link', { name: 'View projects' })).toBeVisible();
  await page.getByRole('button', { name: 'Toggle theme' }).click();
  await page.getByRole('button', { name: 'Mudar para português' }).click();
  await expect(page.getByRole('link', { name: 'Ver projetos' })).toBeVisible();
  await page.locator('#work a[href="/work/novamente-atlas/"]').click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Atlas',
  );
  await expect(html).toHaveAttribute('data-theme', 'light');
  await expect(html).toHaveAttribute('lang', 'pt-BR');
  await page.reload();
  await expect(
    page.getByRole('link', { name: 'Trajetória', exact: true }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Alternar tema' }).click();
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Switch to English' }).click();
  await expect(html).toHaveAttribute('lang', 'en');
});

test('brand, navigation and document fit the viewport', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('img', { name: 'CDX' })).toBeVisible();
  const navLinks = page.getByRole('navigation').getByRole('link');
  await expect(navLinks).toHaveCount(3);
  for (const link of await navLinks.all()) await expect(link).toBeInViewport();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await expect(page.locator('#profile #name')).toContainText('André Victor');
  await expect(page.locator('#profile img')).toHaveCount(0);
  await page.getByRole('link', { name: 'View projects' }).click();
  await expect(page).toHaveURL(/#work$/);
  await expect(
    page.getByRole('heading', { name: 'Hackathon projects' }),
  ).toBeInViewport();
});

test('shows the name intro on the first visit and skips it on reload', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.addInitScript(() => {
    const watchIntro = new MutationObserver((records) => {
      if (records.some((record) => record.oldValue === null)) {
        document.documentElement.setAttribute('data-test-intro-played', '');
      }
    });
    watchIntro.observe(document, {
      subtree: true,
      attributeFilter: ['data-name-intro'],
      attributeOldValue: true,
    });
  });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const played = page.locator('html[data-test-intro-played]');
  const intro = page.locator('.name-intro');
  await expect(played).toHaveCount(1);
  await expect(intro).toHaveText('André Victor');
  await expect(intro).toBeHidden();
  await expect(page.locator('#profile #name')).toBeInViewport();
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(played).toHaveCount(0);
  await expect(intro).toBeHidden();
});

test('opens direct section links and respects reduced motion at the opening', async ({
  page,
}) => {
  await page.goto('/#work');
  await expect(page.locator('.name-intro')).toBeHidden();
  await expect(
    page.getByRole('heading', { name: 'Hackathon projects' }),
  ).toBeInViewport();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/sobre/');
  await page.goto('/');
  await expect(page.locator('.name-intro')).toBeHidden();
  await expect(page.locator('html[data-name-intro]')).toHaveCount(0);
  await expect(page.locator('#profile #name')).toBeInViewport();
});

test('opens the archive and follows a project', async ({ page }) => {
  await page.goto('/');
  const archive = page.locator('#work details');
  await archive.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(archive.getByRole('link')).toHaveCount(9);
  await archive.getByRole('link', { name: /Jev Gateway/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Jev Gateway',
  );
  await expect(
    page.getByRole('link', { name: /PR #5.*Merged/i }),
  ).toHaveAttribute('href', /pull\/5$/);
  await expect(
    page.getByRole('link', { name: /PR #16.*Open PR/i }),
  ).toHaveAttribute('href', /pull\/16$/);
});

test('selects a dated milestone and opens its supporting source', async ({
  page,
}) => {
  await page.goto('/#journey');
  const journey = page.locator('#journey');
  const latest = journey.getByRole('button', { name: /ScriptKitty Live/ });
  await expect(latest).toHaveAttribute('aria-expanded', 'true');
  const astra = journey.getByRole('button', { name: /ASTRA/ });
  await astra.focus();
  await page.keyboard.press('Enter');
  await expect(astra).toHaveAttribute('aria-expanded', 'true');
  await expect(latest).toHaveAttribute('aria-expanded', 'false');
  await expect(
    journey.getByRole('link', { name: 'View repository' }),
  ).toHaveAttribute('href', /astra-junior-astronaut-mission-trainer$/);
});

test('retains the GEAR and Axiom case evidence and source links', async ({
  page,
}) => {
  for (const slug of ['gear', 'axiom-tech']) {
    await page.goto('/work/' + slug + '/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const facts = page.locator('details').first();
    await facts.locator('summary').click();
    await expect(facts.locator('p').first()).toBeVisible();
    if (slug === 'gear') {
      await expect(page.locator('a[href*="gp-pme" i]')).toHaveCount(0);
    } else {
      await expect(
        page.locator('main a[href*="github.com"]').first(),
      ).toBeVisible();
    }
  }
});

test('offers the localized resume and direct contact channels', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Résumé (PDF)' })).toHaveAttribute(
    'href',
    '/docs/andre-victor-resume.pdf',
  );
  expect((await page.request.get('/docs/andre-victor-resume.pdf')).ok()).toBe(true);
  await page.getByRole('button', { name: 'Mudar para português' }).click();
  await expect(page.getByRole('link', { name: 'Currículo (PDF)' })).toHaveAttribute(
    'href',
    '/docs/andre-victor-curriculo-pt.pdf',
  );
  expect(
    (await page.request.get('/docs/andre-victor-curriculo-pt.pdf')).ok(),
  ).toBe(true);
  await expect(page.locator('#contact a')).toHaveAttribute(
    'href',
    'mailto:andrevictorandrade@gmail.com',
  );
  await expect(
    page.locator('footer').getByRole('link', { name: 'GitHub' }),
  ).toBeVisible();
  await expect(
    page.locator('footer').getByRole('link', { name: 'LinkedIn' }),
  ).toBeVisible();
});

test('hackathons, academic work and the personal essay are reachable', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('#work .project-link')).toHaveCount(3);
  await expect(
    page.locator('#work a[href="https://simpay.tech/"]'),
  ).toBeVisible();
  await expect(
    page.locator('#work a[href="https://scriptkitty-live.vercel.app/"]'),
  ).toBeVisible();
  await expect(
    page.locator('#research a[href="/work/frame-sim/"]'),
  ).toBeVisible();
  await expect(page.locator('#research a[href="/work/gear/"]')).toBeVisible();
  const gearCover = page.locator('#research .gear-jacket img');
  await expect(gearCover).toHaveAttribute('src', /\/images\/projects\/.+\.webp$/);
  await gearCover.scrollIntoViewIfNeeded();
  await expect
    .poll(() => gearCover.evaluate((image) => (image as HTMLImageElement).naturalWidth))
    .toBeGreaterThan(0);
  const coverFits = await gearCover.evaluate((image) => {
    const cover = image.getBoundingClientRect();
    const jacket = image.parentElement!.getBoundingClientRect();
    return cover.top >= jacket.top && cover.bottom <= jacket.bottom;
  });
  expect(coverFits).toBe(true);
  await expect(page.locator('.name-intro')).toBeHidden();
  await page.getByRole('link', { name: 'Read the essay' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Who maintains it next?',
  );
  await page.getByRole('link', { name: 'Get in touch' }).click();
  await expect(page).toHaveURL(/\/#contact$/);
});

test('filters the technology carousel and scrolls via buttons and keyboard', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#stack');
  const stack = page.locator('#stack');
  const rail = page.locator('#stack-rail');
  const previous = stack.getByRole('button', { name: 'Previous technologies' });
  const next = stack.getByRole('button', { name: 'Next technologies' });
  const scrollPosition = () => rail.evaluate((list) => list.scrollLeft);
  await expect(rail.locator(':scope > li')).toHaveCount(35);
  await expect(rail.locator(':scope > li svg')).toHaveCount(35);
  await expect(previous).toBeDisabled();
  await next.click();
  await expect.poll(scrollPosition).toBeGreaterThan(0);
  await rail.press('Home');
  await expect.poll(scrollPosition).toBe(0);

  const frontend = stack.getByRole('button', { name: 'Frontend' });
  await frontend.click();
  await expect(frontend).toHaveAttribute('aria-pressed', 'true');
  await expect(rail.locator(':scope > li')).toHaveCount(6);
  await expect(rail.getByRole('heading', { name: 'React', exact: true })).toBeVisible();
  await rail.press('End');
  await expect(next).toBeDisabled();
  await rail.press('ArrowLeft');
  await expect(next).toBeEnabled();
});

test('shows the LinkedIn post links and independent photo galleries below the Oracle certifications', async ({
  page,
}) => {
  await page.goto('/#achievements');
  const certs = page.getByRole('region', {
    name: 'Certifications',
    exact: true,
  });
  const badge = certs.getByRole('link');
  await expect(certs.locator('iframe')).toHaveCount(0);
  const certificates = [
    ['Oracle Cloud Infrastructure Foundations Associate', '3389CC2B297A522B8F5550D9FC1FA938765D5C565047DBE2C7892E2F57A8EA2E'],
    ['Oracle Cloud Infrastructure AI Foundations Associate', '39DB464BA2AB87DEA9B1A4C51B7ACE5988234D167BADE5B841C413AF222EC11C'],
  ];
  for (const [index, [name, id]] of certificates.entries()) {
    if (index > 0) await certs.getByRole('button', { name: 'Next' }).press('ArrowRight');
    await expect(badge).toHaveAccessibleName(name);
    await expect(badge).toHaveAttribute('href', 'https://catalog-education.oracle.com/ords/certview/sharebadge_m?id=' + id);
    const image = badge.getByRole('img');
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  const posts = page.getByRole('region', { name: 'LinkedIn posts' });
  await expect(posts.locator('iframe')).toHaveCount(0);
  const articles = posts.getByRole('article');
  await expect(articles).toHaveCount(2);
  const publications = [
    { title: 'Third place at NASA Space Apps', href: 'https://lnkd.in/p/d-UR9kat', folder: 'astra', count: 8 },
    { title: 'First place at the ONE G10 Hackathon', href: 'https://lnkd.in/p/d_9D3vaX', folder: 'atlas', count: 4 },
  ];
  const astraGallery = articles.nth(0).getByRole('region', { name: 'Photos' });
  const atlasGallery = articles.nth(1).getByRole('region', { name: 'Photos' });
  for (const [index, { title, href, folder, count }] of publications.entries()) {
    const article = articles.nth(index);
    await expect(article.getByRole('heading', { level: 4 })).toHaveText(title);
    await expect(article.getByRole('link', { name: 'Read on LinkedIn' })).toHaveAttribute('href', href);
    const gallery = article.getByRole('region', { name: 'Photos' });
    const next = gallery.getByRole('button', { name: 'Next' });
    const displayedImages = new Set<string>();
    for (let number = 1; number <= count; number++) {
      await expect(gallery.getByRole('status')).toHaveText(`${number} / ${count}`);
      const image = gallery.getByRole('img');
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      await expect(image).toHaveAttribute('src', new RegExp(`^/images/achievements/${folder}/`));
      displayedImages.add(await image.getAttribute('src') ?? '');
      if (number < count) await next.click();
    }
    expect(displayedImages.size).toBe(count);
    await expect(next).toBeDisabled();
    if (index === 0) await expect(atlasGallery.getByRole('status')).toHaveText('1 / 4');
  }
  await expect(astraGallery.getByRole('status')).toHaveText('8 / 8');
  await atlasGallery.getByRole('button', { name: 'Previous' }).press('Home');
  await expect(atlasGallery.getByRole('status')).toHaveText('1 / 4');
  await expect(badge).toHaveAccessibleName('Oracle Cloud Infrastructure AI Foundations Associate');
});

test('turntable honors reduced motion and can be played and paused explicitly', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const invite = page.locator('.game-invite');
  await invite.scrollIntoViewIfNeeded();
  await expect(invite.getByRole('heading')).toHaveText('Play my game');
  await expect(invite.getByRole('link')).toHaveAttribute(
    'href',
    'https://24podiums.com/',
  );
  const player = invite.locator('video');
  await expect(player).toHaveJSProperty('paused', true);
  await invite.getByRole('button', { name: 'Start rotation' }).click();
  await expect
    .poll(() => player.evaluate((el) => (el as HTMLVideoElement).currentTime))
    .toBeGreaterThan(0);
  await invite.getByRole('button', { name: 'Pause rotation' }).click();
  await expect(player).toHaveJSProperty('paused', true);
});
