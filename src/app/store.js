import { configureStore } from '@reduxjs/toolkit';
import ui from '../features/ui/uiSlice';
import { api } from '../services/api';

export const store = configureStore({
  reducer: { ui, [api.reducerPath]: api.reducer },
  middleware: (getDefault) => getDefault().concat(api.middleware),
});
