# ADR 0002 — Plan as DAG with Parallel Read Groups

Context: Need speed without race conditions.
Decision: Model plan as DAG; group read/search into parallel batches; write/build/git sequential.
Consequences: Predictable behavior; easy cancellation; simpler reasoning about side-effects.
