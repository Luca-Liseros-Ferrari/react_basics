import React from "react";
import Figlio from "./Figlio";

class Genitore extends React.Component {
  constructor(props) {
    super(props);
    this.state = { titolo: "Ciao" };
  }

  cambiaTitolo = () => {
    this.setState({ titolo: "Nuovo titolo" });
  };

  render() {
    return (
      <>
        <Figlio titolo={this.state.titolo} /> {/* React passerà un oggetto { titolo: ... } come props alla classe Figlio */}
        <button onClick={this.cambiaTitolo}>Cambia titolo</button>
      </>
    );
  }
}

export default Genitore;
