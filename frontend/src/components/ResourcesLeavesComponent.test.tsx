import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ResourcesLeavesComponent } from './ResourcesLeavesComponent';

describe('ResourcesLeavesComponent Component', () => {
  it('renders without crashing', () => {
    const { container } = render(
      <BrowserRouter>
        <ResourcesLeavesComponent />
      </BrowserRouter>
    );
    expect(container).toBeDefined();
  });

  it('maintains expected DOM elements', () => {
    const { container } = render(
      <BrowserRouter>
        <ResourcesLeavesComponent />
      </BrowserRouter>
    );
    expect(container.querySelector('div, form, main, section')).not.toBeNull();
  });
});