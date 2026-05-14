import { CategoriesComponent } from './categories.component';

/**
 * Unit tests for CategoriesComponent tab-switching logic.
 *
 * Tests are pure class-level (no TestBed / template compilation) because
 * CategoriesComponent has no constructor dependencies — only static data and
 * two simple methods. This keeps the suite fast and free of i18n setup.
 */
describe('CategoriesComponent — tab logic', () => {
  let component: CategoriesComponent;

  beforeEach(() => {
    component = new CategoriesComponent();
  });

  // ── Initial state ────────────────────────────────────────────────────────
  it('should initialise with "restaurantes" as the active tab', () => {
    expect(component.activeTab).toBe('restaurantes');
  });

  it('should expose 7 category tabs', () => {
    expect(component.tabs.length).toBe(7);
  });

  it('every tab should have a non-empty id and icon', () => {
    component.tabs.forEach(tab => {
      expect(tab.id).withContext('id must not be empty').toBeTruthy();
      expect(tab.icon).withContext('icon must not be empty').toBeTruthy();
    });
  });

  // ── switchTab ────────────────────────────────────────────────────────────
  it('switchTab should update activeTab', () => {
    component.switchTab('surf');
    expect(component.activeTab).toBe('surf');
  });

  it('switchTab should correctly cycle through all declared tabs', () => {
    for (const tab of component.tabs) {
      component.switchTab(tab.id);
      expect(component.activeTab).withContext(`after switchTab("${tab.id}")`).toBe(tab.id);
    }
  });

  // ── getActiveItems ───────────────────────────────────────────────────────
  it('getActiveItems should return items for the default tab', () => {
    const items = component.getActiveItems();
    expect(items.length).withContext('restaurantes tab must have items').toBeGreaterThan(0);
  });

  it('getActiveItems should reflect the tab switched to', () => {
    component.switchTab('hospedagem');
    const items = component.getActiveItems();
    expect(items.length).toBeGreaterThan(0);
    items.forEach(item => {
      expect(item.title).withContext('each item needs a title').toBeTruthy();
      expect(item.img).withContext('each item needs an image URL').toBeTruthy();
    });
  });

  it('getActiveItems should return empty array for an unknown tab id', () => {
    component.activeTab = 'DOES_NOT_EXIST';
    expect(component.getActiveItems()).toEqual([]);
  });

  it('all declared tabs should have at least one item in content map', () => {
    component.tabs.forEach(tab => {
      component.switchTab(tab.id);
      const items = component.getActiveItems();
      expect(items.length)
        .withContext(`tab "${tab.id}" should have content`)
        .toBeGreaterThan(0);
    });
  });
});
