import { useRef, useState, type ChangeEvent } from 'react';
import { useGameStore } from '../../../../store/gameStore';
import { setTheme, useTheme } from '../../../../store/themeStore';
import { createBackup, downloadBackup, parseImportedData } from '../../../../lib/backup';
import { Button } from '../../../ui/button';

export function DataTab() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const theme = useTheme();
  const { elements, settings, tests, setElements, commit, resetLayout, setSettings, mergeTests } = useGameStore();

  const handleExport = () => {
    try {
      downloadBackup(createBackup({ layout: elements, settings, theme, tests }));
      setError(null);
      setMessage('Respaldo exportado con layout, preferencias y tests.');
    } catch {
      setMessage(null);
      setError('No se pudo exportar el respaldo.');
    }
  };

  const handleImport = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const imported = parseImportedData(await file.text());
      if (imported.kind === 'layout') {
        setElements(imported.layout);
        commit();
        setMessage('Layout importado. Este archivo antiguo solo contiene la distribución.');
      } else {
        const { data } = imported;
        setElements(data.layout);
        commit();
        setSettings(data.settings);
        setTheme(data.theme);
        mergeTests(data.tests);
        setMessage(`Respaldo restaurado: ${data.tests.length} tests incluidos. Los tests locales se conservaron.`);
      }
      setError(null);
    } catch (cause) {
      setMessage(null);
      setError(cause instanceof Error ? cause.message : 'No se pudo importar el archivo.');
    }
  };

  return (
    <section className="flex flex-col gap-3">
      <p className="text-sm text-muted-fg">
        Exporta o restaura tu personalización compartida entre Práctica y Multijugador, además de tus tests.
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={handleExport}>Exportar respaldo</Button>
        <Button onClick={() => fileRef.current?.click()}>Importar respaldo</Button>
        <Button onClick={resetLayout}>Restablecer layout</Button>
        <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={handleImport} />
      </div>
      <p className="text-xs text-muted-fg">
        Incluye layout, tema, fuente, tamaños, densidad, sonidos, animaciones, navegación y {tests.length} tests.
        Al importar un respaldo completo, sus tests actualizan los que tengan el mismo ID y se agregan los demás.
      </p>
      {message && <p role="status" className="text-sm text-green-600">{message}</p>}
      {error && <p role="alert" className="text-sm text-red-500">{error}</p>}
    </section>
  );
}
