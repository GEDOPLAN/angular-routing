import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RoutingStore } from '../routing.store';
import { patchState } from '@ngrx/signals';

@Component({
  imports: [RouterOutlet],
  selector: 'app-routing-home',
  styleUrl: './routing-home.scss',
  templateUrl: './routing-home.html',
})
export class RoutingHome {
  routingStore = inject(RoutingStore);

  protected setMessage() {
    this.routingStore.updateMessage('Hello World');
  }
}
