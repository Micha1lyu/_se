#![doc = include_str!("../README.md")]
#![forbid(unsafe_code)]

use std::cmp::Reverse;
use std::fmt;
use std::str::FromStr;

/// Task priority in the order used by Studyflow, from high to low.
#[derive(Clone, Copy, Debug, Eq, Hash, Ord, PartialEq, PartialOrd)]
pub enum Priority {
    High,
    Medium,
    Low,
}

/// The supplied priority was not `high`, `medium`, or `low`.
#[derive(Clone, Copy, Debug, Eq, PartialEq)]
pub struct ParsePriorityError;

impl fmt::Display for ParsePriorityError {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        formatter.write_str("priority must be high, medium, or low")
    }
}

impl std::error::Error for ParsePriorityError {}

impl FromStr for Priority {
    type Err = ParsePriorityError;

    fn from_str(value: &str) -> Result<Self, Self::Err> {
        match value {
            "high" => Ok(Self::High),
            "medium" => Ok(Self::Medium),
            "low" => Ok(Self::Low),
            _ => Err(ParsePriorityError),
        }
    }
}

impl fmt::Display for Priority {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        formatter.write_str(match self {
            Self::High => "high",
            Self::Medium => "medium",
            Self::Low => "low",
        })
    }
}

/// Sort tasks in place by priority, then newest first within each priority.
///
/// The key returns the task's priority and creation timestamp. Use the same
/// timestamp unit for every task. Equal keys keep their original order.
pub fn sort_by_priority<T>(tasks: &mut [T], mut key: impl FnMut(&T) -> (Priority, u64)) {
    tasks.sort_by_cached_key(|task| {
        let (priority, created_at) = key(task);
        (priority, Reverse(created_at))
    });
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn priority_round_trips() {
        for (text, priority) in [
            ("high", Priority::High),
            ("medium", Priority::Medium),
            ("low", Priority::Low),
        ] {
            assert_eq!(text.parse(), Ok(priority));
            assert_eq!(priority.to_string(), text);
        }
        assert_eq!("urgent".parse::<Priority>(), Err(ParsePriorityError));
    }

    #[test]
    fn sorts_by_priority_and_time_and_keeps_ties_stable() {
        let mut tasks = [
            (Priority::Low, 300, "low"),
            (Priority::High, 100, "older"),
            (Priority::High, 200, "first tie"),
            (Priority::Medium, 400, "medium"),
            (Priority::High, 200, "second tie"),
        ];
        sort_by_priority(&mut tasks, |&(priority, created_at, _)| {
            (priority, created_at)
        });
        assert_eq!(
            tasks.map(|(_, _, title)| title),
            ["first tie", "second tie", "older", "medium", "low"]
        );
    }
}
