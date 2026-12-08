import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { Provider } from 'react-redux';
import store from '../src/store';
import App from '../src/App';
import ConferenceEvent from '../src/ConferenceEvent';
import TotalCost from '../src/TotalCost';

describe('Renderizado', () => {
  it('la aplicación se dibuja', () => {
    const html = renderToString(<Provider store={store}><App /></Provider>);
    expect(html).toContain('Conference Expense Planner');
  });

  it('el planificador muestra salones, add-ons y comidas', () => {
    const html = renderToString(<Provider store={store}><ConferenceEvent /></Provider>);
    expect(html).toContain('Venue Room Selection');
    expect(html).toContain('Add-ons Selection');
    expect(html).toContain('Meals Selection');
  });

  it('el total suma las tres secciones', () => {
    const html = renderToString(<TotalCost totalCosts={{ venue: 100, av: 20, meals: 30 }} />);
    expect(html.replace(/<!-- -->/g, '')).toContain('$150');
  });
});
