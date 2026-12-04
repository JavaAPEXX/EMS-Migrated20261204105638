import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ResourcesLoginComponent } from './ResourcesLoginComponent';

describe('ResourcesLoginComponent Component', () => {
  it('renders without crashing', () => {
    const { container } = render(
      <BrowserRouter>
        <ResourcesLoginComponent />
      </BrowserRouter>
    );
    expect(container).toBeDefined();
  });

  it('maintains expected DOM elements', () => {
    const { container } = render(
      <BrowserRouter>
        <ResourcesLoginComponent />
      </BrowserRouter>
    );
    expect(container.querySelector('div, form, main, section')).not.toBeNull();
  });
});