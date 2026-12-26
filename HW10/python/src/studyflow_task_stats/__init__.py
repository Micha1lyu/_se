"""Completion and deadline statistics for Studyflow task lists."""

from collections.abc import Iterable, Mapping
from dataclasses import dataclass
from datetime import date, datetime

__all__ = ["TaskStats", "summarize_tasks"]


@dataclass(frozen=True)
class TaskStats:
    """Counts and whole-number completion percentage for a task list."""

    total: int
    completed: int
    pending: int
    overdue: int
    due_today: int
    completion_percent: int


def summarize_tasks(
    tasks: Iterable[Mapping[str, object]], *, today: date | None = None
) -> TaskStats:
    """Summarize tasks with a boolean `completed` and optional `due` date.

    `due` accepts YYYY-MM-DD, an empty string, or None. Overdue tasks are
    pending tasks due before `today`. Due today includes completed tasks.
    When `today` is omitted, use the system's local calendar date.
    """
    if today is None:
        today = date.today()
    if not isinstance(today, date) or isinstance(today, datetime):
        raise TypeError("today must be a datetime.date")

    total = completed = overdue = due_today = 0
    for index, task in enumerate(tasks):
        if not isinstance(task, Mapping):
            raise TypeError(f"task at index {index} must be a mapping")
        is_completed = task.get("completed")
        if not isinstance(is_completed, bool):
            raise ValueError(f"task at index {index} must have a boolean completed field")
        due = _parse_due(task.get("due"), index)

        total += 1
        completed += is_completed
        if due is not None:
            due_today += due == today
            overdue += due < today and not is_completed

    completion_percent = (200 * completed + total) // (2 * total) if total else 0
    return TaskStats(total, completed, total - completed, overdue, due_today, completion_percent)


def _parse_due(raw: object, index: int) -> date | None:
    if raw is None or raw == "":
        return None
    if not isinstance(raw, str):
        raise ValueError(f"task at index {index} must have a YYYY-MM-DD due date")
    try:
        parsed = date.fromisoformat(raw)
    except ValueError as error:
        raise ValueError(f"task at index {index} has an invalid due date") from error
    if parsed.isoformat() != raw:
        raise ValueError(f"task at index {index} must have a YYYY-MM-DD due date")
    return parsed
