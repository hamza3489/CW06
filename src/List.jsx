import React, { Component } from 'react';

/**
 * List
 * Receives an array of items through props (this.props.items) and renders
 * one <li> per item using Array.prototype.map().
 *
 * Each <li> gets a unique `key` (the item's name) so React can tell which
 * items were added, removed, or reordered between renders.
 */
class List extends Component {
  renderList() {
    return this.props.items.map((item) => (
      <li key={item.name} className="list-item">
        <span className="item-name">{item.name}</span>
        <span className={`item-type item-type-${item.type.toLowerCase()}`}>{item.type}</span>
      </li>
    ));
  }

  render() {
    if (this.props.items.length === 0) {
      return <p className="empty-message">No items match your filters.</p>;
    }

    return <ul className="produce-list">{this.renderList()}</ul>;
  }
}

export default List;
