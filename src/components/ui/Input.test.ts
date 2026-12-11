import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Input from '@/src/components/ui/Input';

const render = (props: Record<string, unknown>) => renderToStaticMarkup(createElement(Input, props));

describe('Input', () => {
  it('ties the label to the input with htmlFor and id', () => {
    const html = render({ label: 'Amount', placeholder: 'Amount (XLM)' });
    const labelFor = html.match(/<label for="([^"]+)"/)?.[1];
    const inputId = html.match(/<input[^>]* id="([^"]+)"/)?.[1];
    expect(labelFor).toBeTruthy();
    expect(labelFor).toBe(inputId);
    expect(html).toContain('>Amount</label>');
    expect(html).toContain('placeholder="Amount (XLM)"');
  });

  it('uses a caller-supplied id for both the label and the input', () => {
    const html = render({ label: 'Destination', id: 'send-destination' });
    expect(html).toContain('<label for="send-destination"');
    expect(html).toMatch(/<input[^>]* id="send-destination"/);
  });

  it('gives each input its own id', () => {
    const html = renderToStaticMarkup(
      createElement('div', null, createElement(Input, { label: 'A' }), createElement(Input, { label: 'B' })),
    );
    const ids = Array.from(html.matchAll(/<input[^>]* id="([^"]+)"/g), (m) => m[1]);
    expect(ids).toHaveLength(2);
    expect(ids[0]).not.toBe(ids[1]);
  });

  it('renders no label when none is given', () => {
    expect(render({ placeholder: 'Search' })).not.toContain('<label');
  });
});
