import { useMemo, useState } from 'react';
import { useGameStore } from '../../../store/gameStore';
import { downloadTest } from '../../../lib/tests';
import type { TestSet } from '../../../types/question';
import { ImportTestButton } from './import-test-button';
import { LibraryFilters, type LibrarySort, type LibraryView } from './library-filters';
import { TestCard } from './test-card';
import { TestEditorModal } from './test-editor-modal';

export function LibraryScreen() {
  const tests = useGameStore((s) => s.tests);
  const activeTestId = useGameStore((s) => s.activeTestId);
  const setActiveTest = useGameStore((s) => s.setActiveTest);
  const removeTest = useGameStore((s) => s.removeTest);
  const updateTest = useGameStore((s) => s.updateTest);
  const setScreen = useGameStore((s) => s.setScreen);

  const [search, setSearch] = useState('');
  const [subject, setSubject] = useState('');
  const [sort, setSort] = useState<LibrarySort>('updated');
  const [view, setView] = useState<LibraryView>('grid');
  const [editing, setEditing] = useState<TestSet | null>(null);

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    const filtered = tests.filter((test) => {
      if (subject && test.subject !== subject) return false;
      if (!term) return true;
      return (
        test.title.toLowerCase().includes(term) ||
        test.subject.toLowerCase().includes(term)
      );
    });
    return filtered.sort((a, b) => {
      if (sort === 'title') return a.title.localeCompare(b.title);
      const key = sort === 'created' ? 'createdAt' : 'updatedAt';
      return b[key].localeCompare(a[key]);
    });
  }, [tests, search, subject, sort]);

  const openTest = (test: TestSet) => {
    if (test.questions.length === 0) {
      setEditing(test);
      return;
    }
    setActiveTest(test.id);
    setScreen('level');
  };

  return (
    <div className="section-stack">
      <div className="library-head">
        <div>
          <h1 className="section-title">Biblioteca de tests</h1>
          <p className="section-subtitle">
            Importa, organiza y elige el tema que quieres repasar.
          </p>
        </div>
        <ImportTestButton
          onImported={(test) => {
            setSearch('');
            setSubject('');
            if ((test.warnings?.length ?? 0) > 0 || test.questions.length === 0) {
              setEditing(test);
            }
          }}
        />
      </div>

      <LibraryFilters
        tests={tests}
        search={search}
        subject={subject}
        sort={sort}
        view={view}
        onSearch={setSearch}
        onSubject={setSubject}
        onSort={setSort}
        onView={setView}
      />

      {visible.length === 0 ? (
        <div className="section-card">
          <p className="section-subtitle">
            No hay tests. Importa un archivo TXT o JSON para empezar.
          </p>
        </div>
      ) : (
        <div className={view === 'grid' ? 'test-grid' : 'test-list'}>
          {visible.map((test) => (
            <TestCard
              key={test.id}
              test={test}
              active={activeTestId === test.id}
              onOpen={() => openTest(test)}
              onEdit={() => setEditing(test)}
              onDelete={() => {
                if (window.confirm(`¿Eliminar “${test.title}”?`)) removeTest(test.id);
              }}
              onExport={() => downloadTest(test)}
            />
          ))}
        </div>
      )}

      <TestEditorModal
        open={editing !== null}
        test={editing}
        onClose={() => setEditing(null)}
        onSave={(test) => {
          updateTest(test);
          setEditing(null);
        }}
      />
    </div>
  );
}