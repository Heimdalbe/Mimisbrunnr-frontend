// Lijst met toevoegen / hernoemen / verwijderen.
// children(item): extra acties naast de knoppen (checkbox, links, teller)
// blok(item): extra inhoud onder de rij (bv. kandidaten)
// extra: extra veld in het toevoegen-formulier (bv. een datum)
const BeheerLijst = ({ items = [], onAdd, onRename, onDelete, placeholder = 'Naam', extra, children, blok }) => {
  const toevoegen = (e) => {
    e.preventDefault();
    const veld = e.target.elements.name;
    const name = veld.value.trim();
    if (!name) return;
    onAdd(name);
    veld.value = '';
  };

  const hernoemen = (item) => {
    const name = window.prompt('Nieuwe naam', item.name)?.trim();
    if (name) onRename(item, name);
  };

  return (
    <>
      <form className="vk-toevoegen" onSubmit={toevoegen}>
        {extra}
        <input name="name" placeholder={placeholder} aria-label={placeholder} />
        <button className="vk-knop vk-knop--primair">Toevoegen</button>
      </form>

      {items.length === 0 ? (
        <div className="vk-leeg">Nog niets toegevoegd.</div>
      ) : (
        <ul className="vk-lijst">
          {items.map((item) => (
            <li key={item.id} className="vk-item">
              <div className="vk-item-kop">
                <strong className="vk-item-naam">{item.name}</strong>
                <div className="vk-acties">
                  {children?.(item)}
                  <button type="button" className="vk-knop" onClick={() => hernoemen(item)}>
                    Hernoemen
                  </button>
                  <button
                    type="button"
                    className="vk-knop vk-knop--gevaar"
                    onClick={() => window.confirm(`${item.name} verwijderen?`) && onDelete(item)}
                  >
                    Verwijderen
                  </button>
                </div>
              </div>
              {blok?.(item)}
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default BeheerLijst;
