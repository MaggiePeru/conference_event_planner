import { describe, expect, it } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import venueReducer, { incrementQuantity, decrementQuantity } from '../src/venueSlice';
import avReducer, { incrementAvQuantity, decrementAvQuantity } from '../src/avSlice';
import mealsReducer, { toggleMealSelection } from '../src/mealsSlice';
import {
  AUDITORIUM, MAX_AUDITORIUMS, calculateSectionCost, buildSelectedItems, lineSubtotal,
} from '../src/costs';

const tienda = () =>
  configureStore({ reducer: { venue: venueReducer, av: avReducer, meals: mealsReducer } });

describe('slices', () => {
  it('suma y resta salones sin bajar de 0', () => {
    const t = tienda();
    t.dispatch(incrementQuantity(0));
    t.dispatch(incrementQuantity(0));
    t.dispatch(decrementQuantity(0));
    expect(t.getState().venue[0].quantity).toBe(1);
    t.dispatch(decrementQuantity(0));
    t.dispatch(decrementQuantity(0));
    expect(t.getState().venue[0].quantity).toBe(0);
  });

  it('el auditorio tiene un máximo de 3', () => {
    const t = tienda();
    const idx = t.getState().venue.findIndex((v) => v.name === AUDITORIUM);
    for (let i = 0; i < 6; i++) t.dispatch(incrementQuantity(idx));
    expect(t.getState().venue[idx].quantity).toBe(MAX_AUDITORIUMS);
  });

  it('suma y resta equipos de audio y video', () => {
    const t = tienda();
    t.dispatch(incrementAvQuantity(1));
    t.dispatch(incrementAvQuantity(1));
    t.dispatch(decrementAvQuantity(1));
    expect(t.getState().av[1].quantity).toBe(1);
    t.dispatch(decrementAvQuantity(0));
    expect(t.getState().av[0].quantity).toBe(0);
  });

  it('marca y desmarca una comida', () => {
    const t = tienda();
    t.dispatch(toggleMealSelection(0));
    expect(t.getState().meals[0].selected).toBe(true);
    t.dispatch(toggleMealSelection(0));
    expect(t.getState().meals[0].selected).toBe(false);
  });
});

describe('costos', () => {
  it('calcula el costo de salones y equipos', () => {
    const t = tienda();
    t.dispatch(incrementQuantity(0)); // 3500
    t.dispatch(incrementQuantity(0)); // 3500
    t.dispatch(incrementAvQuantity(0)); // 200
    const { venue, av } = t.getState();
    expect(calculateSectionCost('venue', venue)).toBe(7000);
    expect(calculateSectionCost('av', av)).toBe(200);
  });

  it('las comidas se multiplican por el número de personas', () => {
    const t = tienda();
    t.dispatch(toggleMealSelection(0)); // 50
    t.dispatch(toggleMealSelection(2)); // 65
    expect(calculateSectionCost('meals', t.getState().meals, 10)).toBe(1150);
  });

  it('sin selección el total es 0', () => {
    const { venue, av, meals } = tienda().getState();
    expect(calculateSectionCost('venue', venue)).toBe(0);
    expect(calculateSectionCost('av', av)).toBe(0);
    expect(calculateSectionCost('meals', meals, 5)).toBe(0);
  });

  it('arma el detalle solo con lo elegido', () => {
    const t = tienda();
    t.dispatch(incrementQuantity(1));
    t.dispatch(incrementAvQuantity(2));
    t.dispatch(toggleMealSelection(3));
    const { venue, av, meals } = t.getState();
    const items = buildSelectedItems(venue, av, meals);
    expect(items.map((i) => i.type)).toEqual(['venue', 'av', 'meals']);
    expect(lineSubtotal(items[0], 4)).toBe(5500);
    expect(lineSubtotal(items[2], 4)).toBe(280);
  });
});
