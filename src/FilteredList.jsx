import React, { Component } from 'react';
import { DropdownButton, Dropdown } from 'react-bootstrap';
import List from './List';

// react-bootstrap v1+ renamed <MenuItem> to <Dropdown.Item>.
// Aliasing it keeps the MenuItem name used in the assignment.
const MenuItem = Dropdown.Item;

// Labels shown on the dropdown button for each filter type.
const TYPE_LABELS = {
  all: 'All',
  Fruit: 'Fruit',
  Vegetable: 'Vegetables',
};

/**
 * FilteredList
 * Holds the search text and the selected type in state, then passes only the
 * matching items down to <List>. Both filters are applied together.
 */
class FilteredList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      search: '',
      type: 'all', // "all", "Fruit", or "Vegetable"
    };
  }

  // Runs on every keystroke in the search box.
  onSearch = (event) => {
    this.setState({ search: event.target.value.trim().toLowerCase() });
  };

  // Runs when a dropdown option is picked; eventKey is the option's type.
  onFilter = (eventKey) => {
    this.setState({ type: eventKey });
  };

  // An item is kept only if it matches BOTH the search text and the selected type.
  filterItem = (item) => {
    const matchesSearch = item.name.toLowerCase().includes(this.state.search);
    const matchesType = this.state.type === 'all' || item.type === this.state.type;
    return matchesSearch && matchesType;
  };

  render() {
    const visibleItems = this.props.items.filter(this.filterItem);

    return (
      <div className="filter-list">
        <div className="filter-controls">
          <DropdownButton
            id="typeDropdown"
            title={`Type: ${TYPE_LABELS[this.state.type]}`}
            onSelect={this.onFilter}
            variant="outline-success"
          >
            <MenuItem eventKey="all" active={this.state.type === 'all'}>All</MenuItem>
            <MenuItem eventKey="Fruit" active={this.state.type === 'Fruit'}>Fruit</MenuItem>
            <MenuItem eventKey="Vegetable" active={this.state.type === 'Vegetable'}>Vegetables</MenuItem>
          </DropdownButton>

          <input
            type="text"
            className="form-control search-input"
            placeholder="Search produce..."
            aria-label="Search produce"
            onChange={this.onSearch}
          />
        </div>

        <p className="result-count" aria-live="polite">
          Showing {visibleItems.length} of {this.props.items.length}
        </p>

        <List items={visibleItems} />
      </div>
    );
  }
}

export default FilteredList;
