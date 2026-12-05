import { describe, expect, it } from 'vitest';
import { useState } from 'hono/jsx/dom';
import { mount } from '../../testing/render';
import { FOCUS_TARGET_ATTR, useKeepFocus } from './keep-focus';

const Swapper = ({ trackFocus = true }: { trackFocus?: boolean }) => {
  const [on, setOn] = useState(false);
  const { containerRef, track } = useKeepFocus<HTMLDivElement>(on);
  const toggle = () => {
    if (trackFocus) track();
    setOn(!on);
  };
  return (
    <div ref={containerRef}>
      {on ? (
        <div>
          <button type="button" onClick={toggle} {...{ [FOCUS_TARGET_ATTR]: '' }}>
            second
          </button>
        </div>
      ) : (
        <button type="button" onClick={toggle} {...{ [FOCUS_TARGET_ATTR]: '' }}>
          first
        </button>
      )}
    </div>
  );
};

describe('useKeepFocus', () => {
  it('moves focus to the new focus target after the focused control is replaced', async () => {
    const { getByText, user } = mount(<Swapper />);
    await user.click(getByText('first'));
    expect(document.activeElement?.textContent).toBe('second');
    await user.click(getByText('second'));
    expect(document.activeElement?.textContent).toBe('first');
  });

  it('works for keyboard activation', async () => {
    const { getByText, user } = mount(<Swapper />);
    getByText('first').focus();
    await user.keyboard('{Enter}');
    expect(document.activeElement?.textContent).toBe('second');
  });

  it('does not steal focus when the swap was not tracked', async () => {
    const { getByText, user } = mount(<Swapper trackFocus={false} />);
    await user.click(getByText('first'));
    expect(document.activeElement).toBe(document.body);
  });
});
