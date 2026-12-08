import { RouterProvider } from 'react-router';
import { FiltersProvider } from '../core/filters/FiltersContext.jsx';
import { ThemeProvider } from '../core/theme/ThemeContext.jsx';
import { router } from './router.jsx';

export default function App() {
  return (
    <ThemeProvider>
      <FiltersProvider>
        <RouterProvider router={router} />
      </FiltersProvider>
    </ThemeProvider>
  );
}
