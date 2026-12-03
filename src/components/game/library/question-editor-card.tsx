import { useId } from 'react';
import type { DraftQuestion, Level, QuestionField } from '../../../types/question';
import { isDraftValid, validateDraft } from '../../../lib/tests/drafts';

interface Props {
  draft: DraftQuestion;
  index: number;
  onChange: (draft: DraftQuestion) => void;
  onRemove: () => void;
}

const LEVELS: Array<{ value: Level; label: string }> = [
  { value: 'facil', label: 'Fácil' },
  { value: 'medio', label: 'Medio' },
  { value: 'dificil', label: 'Difícil' }
];

export function QuestionEditorCard({ draft, index, onChange, onRemove }: Props) {
  const uid = useId();
  const issues = validateDraft(draft);
  const valid = isDraftValid(draft);

  const fieldClass = (field: QuestionField): string => {
    const fieldIssues = issues.filter((issue) => issue.field === field);
    if (fieldIssues.some((issue) => issue.severity === 'error')) return 'field-error';
    if (fieldIssues.some((issue) => issue.severity === 'warning')) return 'field-warning';
    return '';
  };

  const patch = (values: Partial<DraftQuestion>) => onChange({ ...draft, ...values });

  return (
    <section className={'question-editor-card' + (valid ? '' : ' question-editor-card--invalid')}>
      <header className="question-editor-card__head">
        <div>
          <span className="section-subtitle">Pregunta {index + 1}</span>
          {valid ? (
            <span className="validation-badge validation-badge--valid" aria-label="Pregunta válida">
              ✓
            </span>
          ) : (
            <span className="validation-badge validation-badge--error" aria-label="Pregunta con errores">
              !
            </span>
          )}
        </div>
        <button
          type="button"
          className="btn-modern test-card__action test-card__action--danger"
          onClick={onRemove}
        >
          Eliminar
        </button>
      </header>

      <label className="section-stack">
        <span className="section-subtitle">Enunciado</span>
        <textarea
          value={draft.prompt}
          onChange={(event) => patch({ prompt: event.target.value })}
          className={'input-modern min-h-touch border p-3 ' + fieldClass('prompt')}
          aria-invalid={fieldClass('prompt') === 'field-error'}
          aria-describedby={`${uid}-prompt-error`}
        />
        {fieldClass('prompt') && (
          <span id={`${uid}-prompt-error`} className="field-message field-message--error">
            {issues.find((issue) => issue.field === 'prompt')?.message}
          </span>
        )}
      </label>

      <label className="section-stack">
        <span className="section-subtitle">Respuesta correcta</span>
        <input
          value={draft.correct}
          onChange={(event) => patch({ correct: event.target.value })}
          className={'input-modern min-h-touch border p-3 ' + fieldClass('correct')}
          aria-invalid={fieldClass('correct') === 'field-error'}
        />
        {fieldClass('correct') && (
          <span className="field-message field-message--error">
            {issues.find((issue) => issue.field === 'correct')?.message}
          </span>
        )}
      </label>

      <fieldset className="section-stack">
        <legend className="section-subtitle">Distractores</legend>
        {draft.distractors.map((distractor, distractorIndex) => (
          <div key={`${uid}-d-${distractorIndex}`} className="distractor-row">
            <input
              value={distractor}
              onChange={(event) => {
                const next = [...draft.distractors];
                next[distractorIndex] = event.target.value;
                patch({ distractors: next });
              }}
              className={'input-modern min-h-touch border p-3 ' + fieldClass('distractors')}
              aria-label={`Distractor ${distractorIndex + 1}`}
              aria-invalid={fieldClass('distractors') === 'field-error'}
            />
            <button
              type="button"
              className="btn-modern test-card__action"
              onClick={() =>
                patch({
                  distractors: draft.distractors.filter((_, itemIndex) => itemIndex !== distractorIndex)
                })
              }
            >
              Quitar
            </button>
          </div>
        ))}
        <button
          type="button"
          className="btn-modern test-card__action"
          onClick={() => patch({ distractors: [...draft.distractors, ''] })}
        >
          Agregar distractor
        </button>
        {fieldClass('distractors') && (
          <span className="field-message field-message--error">
            {issues.find((issue) => issue.field === 'distractors')?.message}
          </span>
        )}
      </fieldset>

      <label className="section-stack">
        <span className="section-subtitle">Nivel</span>
        <select
          value={draft.level ?? ''}
          onChange={(event) =>
            patch({ level: (event.target.value || null) as Level | null })
          }
          className={'input-modern min-h-touch border p-3 ' + fieldClass('level')}
          aria-invalid={fieldClass('level') === 'field-error'}
        >
          <option value="">Selecciona un nivel…</option>
          {LEVELS.map((level) => (
            <option key={level.value} value={level.value}>
              {level.label}
            </option>
          ))}
        </select>
        {fieldClass('level') && (
          <span className="field-message field-message--error">
            {issues.find((issue) => issue.field === 'level')?.message}
          </span>
        )}
      </label>

      <label className="section-stack">
        <span className="section-subtitle">Explicación</span>
        <textarea
          value={draft.explanation}
          onChange={(event) => patch({ explanation: event.target.value })}
          className="input-modern min-h-touch border p-3"
        />
      </label>
    </section>
  );
}