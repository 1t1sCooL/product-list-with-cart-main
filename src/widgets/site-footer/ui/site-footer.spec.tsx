import { describe, expect, it } from 'vitest';
import { mount } from '../../../shared/testing/render';
import { SiteFooter } from './site-footer';

describe('SiteFooter', () => {
  it('is a contentinfo landmark with the attribution text', () => {
    const { getByRole } = mount(<SiteFooter />);
    expect(getByRole('contentinfo').textContent).toBe('Challenge by Frontend Mentor. Coded by 1t1sCooL.');
  });

  it.each([
    ['Frontend Mentor', 'https://www.frontendmentor.io?ref=challenge'],
    ['1t1sCooL', 'https://mmalabugin.ru/'],
  ])('links %s safely in a new tab', (name, href) => {
    const { getByRole } = mount(<SiteFooter />);
    const link = getByRole('link', { name });
    expect(link.getAttribute('href')).toBe(href);
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  });
});
