import { configureStore } from '@reduxjs/toolkit';
import ui from '../features/ui/uiSlice';

export const store = configureStore({
  reducer: { ui },
});
