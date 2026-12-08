import React, { Component } from 'react';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';

// Produce data: every item has a `name` and a `type` ("Fruit" or "Vegetable").
const produce = [
  { name: 'Apple', type: 'Fruit' },
  { name: 'Pineapple', type: 'Fruit' },
  { name: 'Banana', type: 'Fruit' },
  { name: 'Pear', type: 'Fruit' },
  { name: 'Strawberry', type: 'Fruit' },
  { name: 'Orange', type: 'Fruit' },
  { name: 'Lettuce', type: 'Vegetable' },
  { name: 'Cucumber', type: 'Vegetable' },
  { name: 'Eggplant', type: 'Vegetable' },
  { name: 'Squash', type: 'Vegetable' },
  { name: 'Bell pepper', type: 'Vegetable' },
  { name: 'Onion', type: 'Vegetable' },
];

/**
 * App
 * Top-level component that brings the three exercises together on one page.
 */
class App extends Component {
  render() {
    return (
      <div className="App">
        <header className="app-header">
          <HelloWorld />
          <p className="subtitle">CW06 – React component basics</p>
        </header>

        <main className="app-grid">
          <section className="card-panel">
            <h2>Counter</h2>
            <Counter />
          </section>

          <section className="card-panel">
            <h2>Produce</h2>
            <FilteredList items={produce} />
          </section>
        </main>
      </div>
    );
  }
}

export default App;
