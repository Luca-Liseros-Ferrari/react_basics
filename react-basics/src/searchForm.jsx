

// Componente funzionale SearchForm
function SearchForm(props) {

  // Funzione di submit del form (quando l'utente preme "Enter" o il primo bottone)
  function onSubmit(event) {
    event.preventDefault(); // Evita il refresh della pagina
    props.onFormSubmit();   // Chiama la funzione passata come prop
  }

  // Funzione per gestire il cambio del valore nell'input
  function onInputChange(event) {
    props.onSearchValueChange(event.target.value);
  }

  // Funzione per il click sul bottone "I'm Feeling Funny"
  function onSingleClick(event) {
    event.preventDefault(); // Per evitare il comportamento di submit
    props.onSingleSearchClick();
  }

  return (
    <form onSubmit={onSubmit} className="search-form">
      <input
        type="text"
        placeholder="Enter search term..."
        onChange={onInputChange}
      />
      <div>
        <button disabled={props.isSearching}>Search</button>

        <button
          onClick={onSingleClick}
          disabled={props.isSearching}
        >
          I'm Feeling Funny
        </button>
      </div>
    </form>
  );
}

export default SearchForm;
