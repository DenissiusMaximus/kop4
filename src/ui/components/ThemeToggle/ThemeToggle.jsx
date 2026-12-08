import { useTheme } from '../../../core/theme/useTheme.js';
import Toggle from '../Toggle/Toggle.jsx';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return <Toggle checked={theme === 'dark'} onChange={toggleTheme} label={theme === 'dark' ? 'Темна тема' : 'Світла тема'} />;
}
