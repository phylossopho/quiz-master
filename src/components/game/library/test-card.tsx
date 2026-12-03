import type { TestSet } from '../../../types/question';
import { cardThemeStyle, subjectTheme } from '../../../lib/card-themes';
import { ClickableCard } from '../../ui/clickable-card';

interface Props {
  test: TestSet;
  active: boolean;
  onOpen: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onExport: () => void;
}

export function TestCard({ test, active, onOpen, onEdit, onDelete, onExport }: Props) {
  const valid = test.questions.length > 0;
  const invalid = Math.max(0, (test.drafts?.length ?? 0) - test.questions.length);

  return (
    <ClickableCard
      className={
        'test-card' +
        (active ? ' is-selected' : '') +
        (valid ? '' : ' test-card--draft')
      }
      style={cardThemeStyle(subjectTheme(test.subject))}
      selected={active}
      onClick={valid ? onOpen : undefined}
    >
      <div className="test-card__body">
        <span className="test-card__icon" aria-hidden="true">
          {subjectTheme(test.subject).iconSvg ? (
            <span dangerouslySetInnerHTML={{ __html: subjectTheme(test.subject).iconSvg ?? '' }} />
          ) : (
            subjectTheme(test.subject).icon
          )}
        </span>
        <span className="test-card__subject">{test.subject}</span>
        <h2 className="test-card__title">{test.title}</h2>
        <p className="test-card__meta">
          {test.questions.length} pregunta{test.questions.length === 1 ? '' : 's'} válida
          {test.questions.length === 1 ? '' : 's'} · Actualizado{' '}
          {new Date(test.updatedAt).toLocaleDateString()}
        </p>
        {valid ? (
          <span className="validation-badge validation-badge--valid">✓ Listo para practicar</span>
        ) : (
          <span className="validation-badge validation-badge--error">
            ! Borrador{invalid ? ` · ${invalid} con errores` : ''}
          </span>
        )}
      </div>
      <div className="test-card__actions">
        <button
          type="button"
          className="btn-modern btn-modern--primary test-card__action"
          disabled={!valid}
          onClick={(event) => {
            event.stopPropagation();
            onOpen();
          }}
        >
          Practicar
        </button>
        <button
          type="button"
          className="btn-modern test-card__action"
          onClick={(event) => {
            event.stopPropagation();
            onEdit();
          }}
        >
          Editar
        </button>
        <button
          type="button"
          className="btn-modern test-card__action"
          onClick={(event) => {
            event.stopPropagation();
            onExport();
          }}
        >
          Exportar
        </button>
        <button
          type="button"
          className="btn-modern test-card__action test-card__action--danger"
          onClick={(event) => {
            event.stopPropagation();
            onDelete();
          }}
        >
          Eliminar
        </button>
      </div>
    </ClickableCard>
  );
}