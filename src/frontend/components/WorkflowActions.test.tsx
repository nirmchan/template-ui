import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { WorkflowActions } from './WorkflowActions';

function setup(paused: boolean, refreshing = false) {
  const handlers = {
    onRunNow: vi.fn(), onPause: vi.fn(), onResume: vi.fn(), onRefresh: vi.fn(), onEdit: vi.fn(), onDelete: vi.fn(),
  };
  render(<WorkflowActions name="daily" paused={paused} refreshing={refreshing} {...handlers} />);
  return handlers;
}

describe('WorkflowActions', () => {
  it('every action has a hover tooltip', () => {
    setup(false);
    for (const label of ['Run now', 'Pause', 'Refresh status', 'Edit', 'Delete']) {
      expect(screen.getByRole('button', { name: label })).toHaveAttribute('title');
    }
  });

  it('active workflow shows a labelled Pause button', async () => {
    const h = setup(false);
    const pause = screen.getByRole('button', { name: 'Pause' });
    expect(pause).toHaveTextContent('Pause');
    expect(screen.queryByRole('button', { name: 'Resume' })).toBeNull();
    await userEvent.click(pause);
    expect(h.onPause).toHaveBeenCalledOnce();
  });

  it('paused workflow shows a labelled Resume button, distinct from Run now', async () => {
    const h = setup(true);
    const resume = screen.getByRole('button', { name: 'Resume' });
    expect(resume).toHaveTextContent('Resume');
    expect(resume.getAttribute('title')).toMatch(/Resume schedule/);
    expect(screen.getByRole('button', { name: 'Run now' }).getAttribute('title')).toMatch(/one run/);
    await userEvent.click(resume);
    expect(h.onResume).toHaveBeenCalledOnce();
    expect(h.onRunNow).not.toHaveBeenCalled();
  });

  it('wires run now, edit and delete', async () => {
    const h = setup(false);
    await userEvent.click(screen.getByRole('button', { name: 'Run now' }));
    await userEvent.click(screen.getByRole('button', { name: 'Edit' }));
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(h.onRunNow).toHaveBeenCalledOnce();
    expect(h.onEdit).toHaveBeenCalledOnce();
    expect(h.onDelete).toHaveBeenCalledOnce();
  });

  it('refresh button reloads status', async () => {
    const h = setup(true);
    await userEvent.click(screen.getByRole('button', { name: 'Refresh status' }));
    expect(h.onRefresh).toHaveBeenCalledOnce();
  });

  it('refresh button is disabled while a refresh is in progress', () => {
    setup(false, true);
    expect(screen.getByRole('button', { name: 'Refresh status' })).toBeDisabled();
  });
});
