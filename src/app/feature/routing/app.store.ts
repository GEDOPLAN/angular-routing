import { signalStore, withState } from '@ngrx/signals';

export enum Role {
  ADMIN,
  USER,
  GUEST,
}

export interface User {
  username: string;
  roles: Role[];
}

interface AppState {
  currentUser: User;
}

const initialState: AppState = {
  currentUser: {
    username: 'me',
    roles: [Role.ADMIN],
  },
};

export const AppStore = signalStore({ providedIn: 'root' }, withState(initialState));
