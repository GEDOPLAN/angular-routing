import { Component, computed, inject, input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [JsonPipe],
  selector: 'app-routing-parameter',
  styleUrl: './routing-parameter.scss',
  templateUrl: './routing-parameter.html',
})
export class RoutingParameter {
  private activatedRoute = inject(ActivatedRoute);

  id = input.required<number>();
  title = computed(() => `Route ${this.id()}`);
  titleService = inject(Title);

  routeData = toSignal(this.activatedRoute.data, { requireSync: true });
  dataFromResolve = computed(() => this.routeData()['someData'] as string);

  someData = input<string>();
  preloaded = input<string[]>();

  constructor() {
    this.titleService.setTitle('Something New');
  }
}
