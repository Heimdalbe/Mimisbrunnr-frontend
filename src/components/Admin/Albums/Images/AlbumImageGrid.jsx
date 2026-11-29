import LoadingImage from '../../../Common/LoadingImage/LoadingImage';
import './AlbumImageGrid.css';

export default function AlbumImageGrid({ images, selectedIds, onToggle, disabled }) {
  return (
    <ul className="admin-album-image-grid" aria-label="Albumfoto’s">
      {images.map((image, index) => {
        const name = `Foto ${index + 1}`;
        const caption = image.description?.trim() || name;

        return (
          <li key={image.id}>
            <LoadingImage src={image.thumbnailUrl || image.url} fallbackSrc={image.url} />
            <div className="admin-album-image-caption">
              <label title={caption}>
                <input
                  type="checkbox"
                  aria-label={caption === name ? name : `${name}: ${caption}`}
                  checked={selectedIds.has(image.id)}
                  disabled={disabled}
                  onChange={() => onToggle(image.id)}
                />
                <span>{caption}</span>
              </label>
              {/^https?:\/\//i.test(image.url) && (
                <a href={image.url} target="_blank" rel="noreferrer" aria-label={`Origineel van ${name.toLowerCase()}`}>
                  Origineel
                </a>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
