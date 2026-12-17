import { patchState, signalStore, withMethods, withProps, withState } from '@ngrx/signals';
import { delay, of } from 'rxjs';
import { inject } from '@angular/core';
import { HttpClient, HttpContextToken, httpResource} from '@angular/common/http';
import { rxResource } from '@angular/core/rxjs-interop';

interface RoutingState {
  msg: string;
}

const initialState: RoutingState = {
  msg: ''
};

export const RoutingStore = signalStore(
  withState(initialState),
  withProps(() => ({
    _http: inject(HttpClient),
  })),
  withProps((state) => ({
    demoResource: rxResource({
      stream: () => state._http.get<any>('https://dummyjson.com/test').pipe(delay(10000)),
    }),
  })),
  withMethods((state) => ({
    loadData: (id: string) => of(['a','b']).pipe(delay(1000)),
    updateMessage: (msg: string) => patchState(state, {msg})
  })),
);
