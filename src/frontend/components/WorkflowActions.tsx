import { Button } from '@patternfly/react-core';
import { Pause, Pencil, Play, RefreshCw, Trash2, Zap } from 'lucide-react';

interface WorkflowActionsProps {
  name: string;
  paused: boolean;
  refreshing?: boolean;
  onRunNow: () => void;
  onPause: () => void;
  onResume: () => void;
  onRefresh: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

/**
 * Card actions for one workflow.
 *
 * "Run now" (one-off run) uses a lightning icon so it can't be mistaken for
 * resuming the schedule, and the schedule toggle is a labelled
 * "Pause" / "Resume" button. Refresh reloads this workflow's status and
 * runs without reloading the page. Every button has a hover tooltip (title).
 */
export function WorkflowActions({
  name, paused, refreshing = false, onRunNow, onPause, onResume, onRefresh, onEdit, onDelete,
}: WorkflowActionsProps) {
  return (
    <div className="flex items-center gap-1 shrink-0" role="group" aria-label="Workflow actions">
      <Button
        variant="plain" size="sm" className="!p-1.5"
        aria-label="Run now" title="Run now: start one run immediately (the schedule is unchanged)"
        onClick={onRunNow}
      >
        <Zap className="w-3.5 h-3.5" />
      </Button>
      {paused ? (
        <Button
          variant="secondary" size="sm" className="!px-2 !py-0.5 !text-xs"
          aria-label="Resume" title={`Resume schedule: ${name} runs on its cron again`}
          onClick={onResume}
          icon={<Play className="w-3 h-3 text-green-500" />}
        >
          Resume
        </Button>
      ) : (
        <Button
          variant="secondary" size="sm" className="!px-2 !py-0.5 !text-xs"
          aria-label="Pause" title={`Pause schedule: stop ${name} from running on its cron`}
          onClick={onPause}
          icon={<Pause className="w-3 h-3" />}
        >
          Pause
        </Button>
      )}
      <Button
        variant="plain" size="sm" className="!p-1.5"
        aria-label="Refresh status" title="Refresh status and runs"
        onClick={onRefresh} isDisabled={refreshing}
      >
        <RefreshCw className={`w-3.5 h-3.5${refreshing ? ' animate-spin' : ''}`} />
      </Button>
      <Button
        variant="plain" size="sm" className="!p-1.5"
        aria-label="Edit" title="Edit workflow"
        onClick={onEdit}
      >
        <Pencil className="w-3.5 h-3.5" />
      </Button>
      <Button
        variant="plain" size="sm" className="!p-1.5 hover:text-destructive"
        aria-label="Delete" title="Delete workflow"
        onClick={onDelete}
      >
        <Trash2 className="w-3.5 h-3.5" />
      </Button>
    </div>
  );
}
