import { useRef, useState, type ChangeEvent } from 'react';
import { useGameStore } from '../../../../store/gameStore';
import { downloadLayout, readLayoutFile } from '../../../../lib/layout';
import { Button } from '../../../ui/button';

export function DataTab() {
  const { elements, setElements, resetLayout, commit } = useGameStore();
  const fileRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  const handleExport = () => {
    try {
      downloadLayout(elements);
      setError(null);
    } catch {
      setError('No se pudo exportar el layout');
    }
  };

  const handleImport = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      setElements(await readLayoutFile(file));
      setError(null);
      commit();
    } catch {
      setError('JSON de layout inválido');
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={handleExport}>Exportar layout</Button>
        <Button onClick={() => fileRef.current?.click()}>Importar layout</Button>
        <Button onClick={resetLayout}>Restablecer layout</Button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={handleImport}
        />
        {error && (
          <span role="alert" className="text-sm text-red-500">
            {error}
          </span>
        )}
      </div>

      <p className="text-xs text-muted-fg">
        Exporta el layout actual como JSON, impórtalo desde un archivo o restablece la distribución
        original.
      </p>
    </div>
  );
}