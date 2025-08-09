export interface TaskInput { goal: string; projectContext?: { buildCmd?: string; testCmd?: string } }
export interface TaskOutput { status: 'success' | 'failed'; summary: string }
