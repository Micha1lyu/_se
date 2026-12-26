from datetime import date
from unittest import TestCase

from studyflow_task_stats import TaskStats, summarize_tasks


class StudyflowStatsTest(TestCase):
    def test_counts_deadlines_and_rounds_half_up(self):
        tasks = iter([
            {"completed": True, "due": "2026-12-26"},
            {"completed": False, "due": "2026-12-25"},
            {"completed": False, "due": "2026-12-26"},
            {"completed": False, "due": "2026-12-27"},
            {"completed": False, "due": ""},
            {"completed": False, "due": None},
            {"completed": False},
            {"completed": False},
        ])
        self.assertEqual(
            summarize_tasks(tasks, today=date(2026, 12, 26)),
            TaskStats(8, 1, 7, 1, 2, 13),
        )

    def test_completed_task_is_never_overdue(self):
        stats = summarize_tasks(
            [{"completed": True, "due": "2026-12-25"}], today=date(2026, 12, 26)
        )
        self.assertEqual(stats, TaskStats(1, 1, 0, 0, 0, 100))

    def test_empty_task_list(self):
        self.assertEqual(summarize_tasks([]), TaskStats(0, 0, 0, 0, 0, 0))

    def test_rejects_invalid_task_fields(self):
        for task in (
            {"completed": 1},
            {"completed": False, "due": "20260203"},
            {"completed": False, "due": "2026-02-29"},
        ):
            with self.subTest(task=task), self.assertRaises(ValueError):
                summarize_tasks([task])
