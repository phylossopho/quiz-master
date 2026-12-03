import { useRef, useState, type ChangeEvent } from 'react';
import { useGameStore } from '../../../store/gameStore';
import type { TestSet } from '../../../types/question';

interface ImportTestButtonProps {
  onImported?: (test: TestSet) => void;
}

export function ImportTestButton({ onImported }: ImportTestButtonProps) {
  const importTest = useGameStore((s) => s.importTest);
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const onChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setError(null);
    setSuccess(null);
    try {
      const test = await importTest(file);
      const invalid = Math.max(0, (test.drafts?.length ?? 0) - test.questions.length);
      const notes = test.warnings?.length ?? 0;
      setSuccess(
        `“${test.title}” importado: ${test.questions.length} pregunta${
          test.questions.length === 1 ? '' : 's'
        } válida${test.questions.length === 1 ? '' : 's'}` +
          (invalid ? ` · ${invalid} con errores` : '') +
          (notes ? ` · ${notes} aviso${notes === 1 ? '' : 's'}` : '') +
          '.'
      );
      onImported?.(test);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo importar el test.');
    }
  };

  return (
    <div className="section-stack">
      <button
        type="button"
        className="btn-modern btn-modern--primary mode-card__cta"
        onClick={() => inputRef.current?.click()}
      >
        Importar test
      </button>
      <input
        ref={inputRef}
        type="file"
        accept=".txt,.json,text/plain,application/json"
        className="hidden"
        onChange={onChange}
      />
      {success && (
        <p role="status" className="section-subtitle text-green-500">
          {success}
        </p>
      )}
      {error && (
        <p role="alert" className="section-subtitle">
          {error}
        </p>
      )}
    </div>
  );
}