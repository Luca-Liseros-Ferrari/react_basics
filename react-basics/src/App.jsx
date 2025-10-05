import React from "react";
// import ReactDOM from 'react-dom/client';

import SearchForm from "./searchForm"; // Importa il componente figlio

// Definizione del componente principale App come classe
class App extends React.Component {
  // Costruttore: inizializza lo stato e fa il bind dei metodi
  constructor(crocks) {
    super(crocks);
    this.crocks = crocks
    console.log("crocks", this.crocks); 

    // Stato iniziale dell'app
    this.state = {
      searchTerm: "", // termine di ricerca inserito dall'utente
      jokes: [], // array di battute ricevute dall'API
      isFetchingJokes: false, // booleano per gestire lo stato di caricamento
    };

    // Bind manuale dei metodi per mantenere il contesto "this"
    this.onSearchChange = this.onSearchChange.bind(this);
    this.searchJokes = this.searchJokes.bind(this);
    this.onSingleSearchClick = this.onSingleSearchClick.bind(this);
  }

  // Metodo che gestisce la chiamata API per cercare barzellette
  searchJokes(limit) {
    // Se non viene passato il parametro limit, il default è 20
    if (limit === undefined) {
      limit = 20;
    }

    // Imposta lo stato su "sto cercando..."
    this.setState({ isFetchingJokes: true });

    // Esegue la richiesta all'API
    fetch(
      "https://icanhazdadjoke.com/search?term=" +
        this.state.searchTerm +
        "&limit=" +
        limit,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      }
    )
      .then(function (response) {
        return response.json(); // Converte la risposta in JSON
      })
      .then(
        function (json) {
          // Aggiorna lo stato con le battute ricevute
          var jokes = json.results;
          this.setState({
            jokes: jokes,
            isFetchingJokes: false,
          });
        }.bind(this)
      ); // Bind per mantenere il contesto "this" dentro la funzione callback
  }

  // Metodo per aggiornare il termine di ricerca ogni volta che l'utente scrive
  onSearchChange(value) {
    this.setState({ searchTerm: value });
  }

  // Metodo per il click sul bottone "I'm Feeling Funny"
  onSingleSearchClick() {
    this.searchJokes(1);
  }

  // Metodo per renderizzare la lista delle battute
  renderJokes() {
    return (
      <ul className="jokes-list">
        {
          // Mappa sull'array di battute e crea un <li> per ognuna
          this.state.jokes.map(function (item) {
            return <li key={item.id}>{item.joke}</li>;
          })
        }
      </ul>
    );
  }

  // Metodo render obbligatorio per visualizzare il componente
  render() {
    return (
      <div className="App">
        <img className="logo" src="../public/img.png" />

        {/* Componente figlio SearchForm a cui passo le props */}
        <SearchForm
          onFormSubmit={this.searchJokes}
          onSearchValueChange={this.onSearchChange}
          isSearching={this.state.isFetchingJokes}
          onSingleSearchClick={this.onSingleSearchClick}
        />

        {/* Mostra "searching..." se sta caricando, altrimenti mostra le battute */}
        {this.state.isFetchingJokes
          ? "searching for jokes..."
          : this.renderJokes()}
      </div>
    );
  }
}

export default App; // anche qui serve export default
