import { Component } from 'react';

import products from '../../data/products.js';

import { Icon } from '../icon-component/icon.jsx';
import { CardList } from '../cards-list-component/card-list.jsx';

export class Store extends Component {
  cards = products;

  state = {
    icon: 'view_list',
    atCard: true,
  };

  switchAction = () => {
    this.state.icon === 'view_list'
      ? this.setState({ icon: 'view_module', atCard: false })
      : this.setState({ icon: 'view_list', atCard: true });
  };

  render() {
    return (
      <>
        <Icon icon={this.state.icon} onSwitch={this.switchAction} />
        <Icon />
        <CardList atCard={this.state.atCard} items={this.cards} />
      </>
    );
  }
}
