import { useEffect, useState } from 'react';
import type { DraftQuestion, TestSet } from '../../../types/question';
import { countDraftIssues, draftFromQuestion } from '../../../lib/tests/drafts';
import { Modal } from '../../ui/modal';
import { QuestionEditorCard } from './question-editor-card';

interface Props {
  open: boolean;
  test: TestSet | null;
  onClose: () => void;
  onSave: (test: TestSet) => void;
}

function newDraft(index: number): DraftQuestion {
  const id =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `q-${Date.now()}-${index}`;
  return {
    id,
    prompt: '',
    correct: '',
    distractors: ['', '', ''],
    explanation: '',
    level: 'facil',
    issues: []
  };
}

export function TestEditorModal({ open, test, onClose, onSave }: Props) {
  const [draft, setDraft] = useState<TestSet | null>(null);

  useEffect(() => {
    if (!open || !test) {
      setDraft(null);
      return;
    }
    setDraft({
      ...test,
      drafts: test.drafts ?? test.questions.map(draftFromQuestion),
      warnings: test.warnings ?? []
    });
  }, [open, test]);

  if (!draft) return null;

  const counts = countDraftIssues(draft.drafts ?? []);
  const hasErrors = counts.invalid > 0 || (draft.warnings?.length ?? 0) > 0;

  const updateQuestion = (index: number, next: DraftQuestion) => {
    const drafts = [...(draft.drafts ?? [])];
    drafts[index] = next;
    setDraft({ ...draft, drafts });
  };

  const removeQuestion = (index: number) => {
    setDraft({ ...draft, drafts: (draft.drafts ?? []).filter((_, item) => item !== index) });
  };

  const addQuestion = () => {
    setDraft({ ...draft, drafts: [...(draft.drafts ?? []), newDraft(draft.drafts?.length ?? 0)] });
  };

  return (
    <Modal open={open} onClose={onClose} title="Editar test">
      <div className="section-stack">
        <div className="section-stack">
          <label className="section-stack">
            <span className="section-subtitle">Título</span>
            <input
              value={draft.title}
              onChange={(event) => setDraft({ ...draft, title: event.target.value })}
              className="input-modern min-h-touch border p-3"
            />
          </label>
          <label className="section-stack">
            <span className="section-subtitle">Materia</span>
            <input
              value={draft.subject}
              onChange={(event) => setDraft({ ...draft, subject: event.target.value })}
              className="input-modern min-h-touch border p-3"
            />
          </label>
        </div>

        {draft.warnings?.map((warning, index) => (
          <p
            key={`warning-${index}`}
            role={warning.severity === 'error' ? 'alert' : 'status'}
            className={
              'field-message ' +
              (warning.severity === 'error' ? 'field-message--error' : 'field-message--warning')
            }
          >
            {warning.message}
          </p>
        ))}

        <div className="editor-summary">
          <span className="validation-badge validation-badge--valid">✓ {counts.valid} válidas</span>
          {counts.invalid > 0 && (
            <span className="validation-badge validation-badge--error">! {counts.invalid} con errores</span>
          )}
        </div>

        <div className="section-stack">
          {(draft.drafts ?? []).map((question, index) => (
            <QuestionEditorCard
              key={question.id || `q-${index}`}
              draft={question}
              index={index}
              onChange={(next) => updateQuestion(index, next)}
              onRemove={() => removeQuestion(index)}
            />
          ))}
        </div>

        <div className="editor-actions">
          <button type="button" className="btn-modern mode-card__cta" onClick={addQuestion}>
            Agregar pregunta
          </button>
          <button
            type="button"
            className="btn-modern btn-modern--primary mode-card__cta"
            onClick={() => onSave(draft)}
          >
            {hasErrors ? 'Guardar borrador' : 'Guardar'}
          </button>
        </div>
      </div>
    </Modal>
  );
}