import React, { Component } from 'react';

/**
 * Counter
 * Keeps a number in component state and increases it by one on each click.
 */
class Counter extends Component {
  constructor(props) {
    super(props);
    // Initial state: the counter starts at 5.
    this.state = {
      count: 5,
    };
  }

  // Arrow function so `this` stays bound to the component when used as a handler.
  // The updater form of setState uses the latest state, so rapid clicks are never lost.
  incrementCount = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  render() {
    return (
      <div className="counter">
        <p className="counter-label">Current count</p>
        <p className="counter-value" aria-live="polite">{this.state.count}</p>
        <button type="button" className="btn btn-primary" onClick={this.incrementCount}>
          Increment
        </button>
      </div>
    );
  }
}

export default Counter;
