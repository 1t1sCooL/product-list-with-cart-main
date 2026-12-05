import { describe, expect, it } from 'vitest';
import { mount } from '../../../shared/testing/render';
import { products } from '../api/get-products';
import { ProductCard } from './product-card';

const waffle = products[0];

describe('ProductCard', () => {
  it('shows category, name as a heading and formatted price', () => {
    const { getByRole, getByText } = mount(
      <ProductCard product={waffle} selected={false} action={<span>slot</span>} />,
    );
    expect(getByRole('heading', { level: 2, name: 'Waffle with Berries' })).toBeTruthy();
    expect(getByText('Waffle').className).toBe('product-card__category');
    expect(getByText('$6.50').className).toBe('product-card__price');
  });

  it('renders the action slot between the photo and the text', () => {
    const { container } = mount(
      <ProductCard product={waffle} selected={false} action={<button type="button">Act</button>} />,
    );
    const children = [...container.querySelector('.product-card')!.children].map((el) => el.className);
    expect(children).toEqual([
      'product-card__media',
      'product-card__action',
      'product-card__category',
      'product-card__name',
      'product-card__price',
    ]);
    expect(container.querySelector('.product-card__action button')?.textContent).toBe('Act');
  });

  it('marks the card as selected', () => {
    const { container } = mount(<ProductCard product={waffle} selected action={null} />);
    expect(container.querySelector('.product-card')?.classList.contains('product-card--selected')).toBe(true);
  });

  it('serves mobile, tablet and desktop crops through <picture>', () => {
    const { container } = mount(<ProductCard product={waffle} selected={false} action={null} />);
    const sources = [...container.querySelectorAll('source')];
    expect(sources.map((s) => [s.getAttribute('media'), s.getAttribute('srcset')])).toEqual([
      ['(max-width: 40em)', waffle.images.mobile],
      ['(max-width: 70em)', waffle.images.tablet],
    ]);
    const img = container.querySelector('img')!;
    expect(img.getAttribute('src')).toBe(waffle.images.desktop);
    expect(img.getAttribute('alt')).toBe('');
    expect(img.getAttribute('width')).toBe('502');
    expect(img.getAttribute('height')).toBe('480');
  });

  it.each([
    ['high', 'eager', 'high'],
    ['auto', 'eager', null],
    ['lazy', 'lazy', null],
  ] as const)('priority %s → loading=%s, fetchpriority=%s', (priority, loading, fetchPriority) => {
    const { container } = mount(
      <ProductCard product={waffle} selected={false} action={null} imagePriority={priority} />,
    );
    const img = container.querySelector('img')!;
    expect(img.getAttribute('loading')).toBe(loading);
    expect(img.getAttribute('fetchpriority')).toBe(fetchPriority);
  });
});
