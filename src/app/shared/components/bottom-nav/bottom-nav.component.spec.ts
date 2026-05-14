import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BottomNavComponent } from './bottom-nav.component';

describe('BottomNavComponent', () => {
  let component: BottomNavComponent;
  let fixture: ComponentFixture<BottomNavComponent>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BottomNavComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(BottomNavComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should define exactly 4 navigation tabs', () => {
    expect(component.tabs.length).toBe(4);
  });

  it('home tab should use exact route matching to prevent false activation', () => {
    const homeTab = component.tabs.find(t => t.path === '/');
    expect(homeTab).withContext('home tab must exist at "/"').toBeDefined();
    expect(homeTab!.exact).withContext('home tab must use exact match').toBeTrue();
  });

  it('non-root tabs should NOT use exact matching', () => {
    const nonHomeTabs = component.tabs.filter(t => t.path !== '/');
    nonHomeTabs.forEach(tab =>
      expect(tab.exact).withContext(`${tab.path} should not be exact`).toBeFalse()
    );
  });

  it('should render one anchor per tab', () => {
    const links = compiled.querySelectorAll('a.tab');
    expect(links.length).toBe(component.tabs.length);
  });

  it('each tab should have an icon and a label rendered', () => {
    const links = Array.from(compiled.querySelectorAll('a.tab'));
    links.forEach(link => {
      expect(link.querySelector('.tab-icon')).withContext('missing tab-icon').toBeTruthy();
      expect(link.querySelector('.tab-label')).withContext('missing tab-label').toBeTruthy();
    });
  });

  it('Destinos tab should link to /destinations', () => {
    const destTab = component.tabs.find(t => t.label === 'Destinos');
    expect(destTab).toBeDefined();
    expect(destTab!.path).toBe('/destinations');
  });

  it('Praias tab should link to /beaches', () => {
    const praiaTab = component.tabs.find(t => t.label === 'Praias');
    expect(praiaTab).toBeDefined();
    expect(praiaTab!.path).toBe('/beaches');
  });
});
