# Studyflow Task Stats

Calculate completion and deadline statistics from Studyflow task dictionaries. Supports Python 3.10+ and uses only the standard library.

```sh
python -m pip install studyflow-task-stats
```

```python
from datetime import date
from studyflow_task_stats import summarize_tasks

tasks = [
    {"title": "Review notes", "completed": True, "due": "2026-12-26"},
    {"title": "Finish lab", "completed": False, "due": "2026-12-25"},
]

stats = summarize_tasks(tasks, today=date(2026, 12, 26))
print(stats.completion_percent, stats.overdue)  # 50 1
```

Every task requires a boolean `completed` field. The optional `due` field accepts an ISO calendar date (`YYYY-MM-DD`), an empty string or `None`. Overdue counts only unfinished tasks due before the reference date. Due today counts every task due on the reference date. The percentage rounds half up, and an empty list yields 0%. If omitted, `today` defaults to the system's local date.

MIT licensed.
