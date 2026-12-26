# Studyflow Task Priority

Parse Studyflow task priorities and sort any task type by priority and creation time. The library has no dependencies and supports Rust 1.70 or later.

```sh
cargo add studyflow-task-priority
```

```rust
use studyflow_task_priority::{sort_by_priority, Priority};

let high = "high".parse::<Priority>().unwrap();
let mut tasks = [
    ("Review notes", Priority::Low, 20),
    ("Finish lab", high, 10),
];

sort_by_priority(&mut tasks, |task| (task.1, task.2));
assert_eq!(tasks[0].0, "Finish lab");
```

The order is high, medium, low. Within the same priority, newer timestamps come first. Tasks with the same priority and timestamp keep their original order.

MIT licensed.
