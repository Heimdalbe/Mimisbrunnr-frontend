import { useParams } from 'react-router';
import useSWR from 'swr';
import { deleteById, getAll, post, put } from '../../../api';
import AsyncData from '../../../components/Common/AsyncData/AsyncData';
import Breadcrumbs from '../../../components/Breadcrumbs/Breadcrumbs';
import AlbumImageGrid from '../../../components/Admin/Albums/Images/AlbumImageGrid';
import { useEffect, useState } from 'react';
import useSWRMutation from 'swr/mutation';

export default function AdminAlbumImages() {
  const { id } = useParams();
  return <AlbumImages key={id} id={id} />;
}

function AlbumImages({ id }) {
  const { data = { images: [] }, error, isLoading, mutate } = useSWR(`albums/${id}`, getAll);
  const { trigger: handleAdd, isMutating: isAdding } = useSWRMutation(`albums/${id}`, post);
  const { trigger: handleImport, isMutating: isImporting } = useSWRMutation(`albums/${id}/images`, put);

  const [showAdd, setShowAdd] = useState(false);
  const [url, setUrl] = useState('');

  const [showImport, setShowImport] = useState(false);
  const [imgurUrl, setImgurUrl] = useState('');

  const [selectedIds, setSelectedIds] = useState(new Set());
  const [isDeleting, setIsDeleting] = useState(false);
  const [failedCount, setFailedCount] = useState(0);
  const images = data.images ?? [];
  const selected = images.filter(({ id }) => selectedIds.has(id));
  const busy = isAdding || isImporting || isDeleting;

  useEffect(() => {
    if (showImport) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [showImport]);

  async function onAdd() {
    await handleAdd({ url, description: '' });

    await mutate();

    setShowAdd(false);
    setUrl('');
  }

  async function onImport() {
    if (!window.confirm('Are you sure you want import this album (all data will be lost)?')) return;

    await handleImport({ albumUrl: imgurUrl });

    setSelectedIds(new Set());
    setFailedCount(0);
    await mutate();

    setImgurUrl('');
    setShowImport(false);
  }

  function toggleImage(imageId) {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(imageId)) next.delete(imageId);
      else next.add(imageId);
      return next;
    });
  }

  async function onDelete() {
    if (busy || !selected.length) return;
    const prompt =
      selected.length === 1
        ? 'Deze foto uit het album verwijderen?'
        : `${selected.length} foto’s uit het album verwijderen?`;
    if (!window.confirm(prompt)) return;

    setIsDeleting(true);
    setFailedCount(0);

    const removed = new Set();
    try {
      for (const image of selected) {
        try {
          await deleteById(`albums/${id}/images`, { arg: image.id });
          removed.add(image.id);
        } catch {
          continue;
        }
      }

      setSelectedIds(new Set(selected.map((image) => image.id).filter((imageId) => !removed.has(imageId))));
      setFailedCount(selected.length - removed.size);
      await mutate(
        (album) =>
          album && {
            ...album,
            images: (album.images ?? []).filter((image) => !removed.has(image.id)),
          }
      );
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="admin-page">
      <AsyncData loading={isLoading} error={error}>
        <Breadcrumbs
          children={[{ link: 'hmdl' }, { link: 'albums' }, { link: `${data.name} > Afbeeldingen`, isLast: true }]}
        />
        <h1>{data.name}</h1>
        <div className="admin-actions">
          <button disabled={busy} onClick={() => setShowAdd(!showAdd)}>
            Voeg afbeelding toe
          </button>
          <button disabled={busy} onClick={() => setShowImport(true)}>
            Importeer Imgur-album
          </button>
        </div>
        {showAdd && (
          <div className="admin-form">
            <label>
              Afbeeldings-URL
              <input value={url} onChange={(e) => setUrl(e.target.value)} />
            </label>
            <div>
              <button disabled={busy || !url.trim()} onClick={onAdd}>
                Toevoegen
              </button>
            </div>
          </div>
        )}
        {failedCount > 0 && (
          <p role="alert">Kon {failedCount} van de geselecteerde foto’s niet verwijderen. Probeer opnieuw.</p>
        )}
        {images.length > 0 ? (
          <>
            <div className="admin-actions">
              <span aria-live="polite">
                {selected.length} van {images.length} geselecteerd
              </span>
              <button
                disabled={busy || selected.length === images.length}
                onClick={() => setSelectedIds(new Set(images.map((image) => image.id)))}
              >
                Alles selecteren
              </button>
              <button disabled={busy || !selected.length} onClick={() => setSelectedIds(new Set())}>
                Selectie wissen
              </button>
              <button className="admin-button-delete" disabled={busy || !selected.length} onClick={onDelete}>
                {isDeleting ? 'Verwijderen…' : 'Verwijder selectie'}
              </button>
            </div>
            <AlbumImageGrid images={images} selectedIds={selectedIds} onToggle={toggleImage} disabled={busy} />
          </>
        ) : (
          <p>Dit album bevat nog geen foto’s.</p>
        )}
      </AsyncData>

      {showImport && (
        <div className="overlay" onClick={() => setShowImport(false)}>
          <div className="overlay-content" onClick={(e) => e.stopPropagation()}>
            <div>
              <h2>Import Imgur Album</h2>

              <input placeholder="Imgur album URL" value={imgurUrl} onChange={(e) => setImgurUrl(e.target.value)} />

              <button disabled={isImporting} onClick={() => onImport()}>
                Importeren
              </button>

              <button onClick={() => setShowImport(false)}>Annuleren</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
