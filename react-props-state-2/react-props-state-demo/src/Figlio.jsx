import React from "react";

class Figlio extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    console.log (props)
    // this.state = { titolo: "titolo" };
  }

  incrementa = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Prop ricevuta: {this.props.titolo}</p>
        <p>Stato interno: {this.state.count}</p>
        <button onClick={this.incrementa}>+1</button>
      </div>
    );
  }
}

export default Figlio;
