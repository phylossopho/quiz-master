import type { TestSet } from '../../../types/question';

export type LibraryView = 'grid' | 'list';
export type LibrarySort = 'updated' | 'created' | 'title';

interface Props {
  tests: TestSet[];
  search: string;
  subject: string;
  sort: LibrarySort;
  view: LibraryView;
  onSearch: (value: string) => void;
  onSubject: (value: string) => void;
  onSort: (value: LibrarySort) => void;
  onView: (value: LibraryView) => void;
}

export function LibraryFilters({
  tests, search, subject, sort, view, onSearch, onSubject, onSort, onView
}: Props) {
  const subjects = Array.from(new Set(tests.map((test) => test.subject))).sort();

  return (
    <div className="library-filters">
      <input
        value={search}
        onChange={(event) => onSearch(event.target.value)}
        placeholder="Buscar test…"
        className="input-modern min-h-touch border p-3"
        aria-label="Buscar tests"
      />
      <select
        value={subject}
        onChange={(event) => onSubject(event.target.value)}
        className="input-modern min-h-touch border p-3"
        aria-label="Filtrar por materia"
      >
        <option value="">Todas las materias</option>
        {subjects.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      <select
        value={sort}
        onChange={(event) => onSort(event.target.value as LibrarySort)}
        className="input-modern min-h-touch border p-3"
        aria-label="Ordenar tests"
      >
        <option value="updated">Más recientes</option>
        <option value="created">Fecha de creación</option>
        <option value="title">Título</option>
      </select>
      <div className="library-view" role="group" aria-label="Vista de la biblioteca">
        <button
          type="button"
          aria-pressed={view === 'grid'}
          className="filter-chip"
          onClick={() => onView('grid')}
        >
          Cuadrícula
        </button>
        <button
          type="button"
          aria-pressed={view === 'list'}
          className="filter-chip"
          onClick={() => onView('list')}
        >
          Lista
        </button>
      </div>
    </div>
  );
}