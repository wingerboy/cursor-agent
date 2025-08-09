import { Logger } from '../observability/logger.js';
import { EventBus } from '../observability/events.js';
import { TaskPlanner } from '../policy/impl/taskPlanner.js';
import { Executor } from '../core/executor.js';
import { Orchestrator } from '../core/orchestrator.js';
const logger = new Logger();
const events = new EventBus();
const planner = new TaskPlanner({ logger });
const executor = new Executor({ logger });
const orch = new Orchestrator({ planner, executor, logger, events });
orch.run({ goal: 'demo: add --dry-run', projectContext: { buildCmd: 'echo build', testCmd: 'echo test' } })
    .then(out => logger.info('result', out))
    .catch(err => logger.error('error', err));
