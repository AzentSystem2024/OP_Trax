import { AuthService, DataService } from 'src/app/shared';
import {
  Component,
  Output,
  Input,
  EventEmitter,
  ViewChild,
  ElementRef,
  AfterViewInit,
  OnDestroy,
  OnInit,
  CUSTOM_ELEMENTS_SCHEMA,
} from '@angular/core';
import {
  DxTreeViewModule,
  DxTreeViewComponent,
  DxTreeViewTypes,
} from 'devextreme-angular/ui/tree-view';
import { DxTabPanelModule } from 'devextreme-angular';
import * as events from 'devextreme/events';

@Component({
  selector: 'side-navigation-menu',
  templateUrl: './side-navigation-menu.component.html',
  styleUrls: ['./side-navigation-menu.component.scss'],
})
export class SideNavigationMenuComponent
  implements AfterViewInit, OnDestroy, OnInit
{
  @ViewChild(DxTreeViewComponent, { static: true })
  menu!: DxTreeViewComponent;

  @Output() selectedItemChanged =
    new EventEmitter<DxTreeViewTypes.ItemClickEvent>();

  @Output() openMenu = new EventEmitter<any>();

  private _selectedItem: string = '';
  private _compactMode = false;
  private _items!: Record<string, unknown>[];
  navigation: any[] = [];
  selectedItemKeys: string[] = [];
  customerInfo: { customerName: any; version: string } = { customerName: '', version: '' };

  @Input()
  set selectedItem(value: string) {
    this._selectedItem = value.replace(/^\//, '');
    this.setSelectedItem();
  }

  get selectedItem(): string {
    return this._selectedItem;
  }

  @Input()
  set compactMode(val: boolean) {
    this._compactMode = val;

    if (!this.menu?.instance) return;

    if (val) {
      this.menu.instance.collapseAll();
    } else {
      this.menu.instance.expandItem(this._selectedItem);
    }
  }

  get items() {
    if (!this._items) {
      this._items = this.transformMenuData(this.navigation);
    }
    return this._items;
  }

  constructor(
    private elementRef: ElementRef,
    private AuthService: AuthService,
    private dataservice: DataService
  ) {}

  ngOnInit(): void {
    const rawMenu = localStorage.getItem('sidemenuItems');
    this.navigation = rawMenu ? JSON.parse(rawMenu) : [];
    // const defaultPath = 'analytics-dashboard';
    // this.selectedItem = defaultPath;
    this.setSelectedItem();
    this.customerInfo = this.dataservice.fetch_customer_name() ?? { customerName: '', version: '' };
  }

  onTreeItemExpanded(e: any): void {
    const expandedItemId = e.itemData?.id;
    if (expandedItemId == null || !this.menu?.instance) return;

    const expandedItem = this.navigation.find(
      (item) => String(item.id) === String(expandedItemId),
    );
    if (!expandedItem) return;

    this.navigation.forEach((item) => {
      if (
        !item.path &&
        String(item.id) !== String(expandedItemId) &&
        String(item.GroupID || '0') === String(expandedItem.GroupID || '0')
      ) {
        this.menu.instance.collapseItem(item.id);
      }
    });
  }

  ngAfterViewInit(): void {
    this.setSelectedItem();

    events.on(this.elementRef.nativeElement, 'dxclick', (e: Event) => {
      this.openMenu.next(e);
    });
  }

  ngOnDestroy(): void {
    events.off(this.elementRef.nativeElement, 'dxclick');
  }

  onItemClick(event: DxTreeViewTypes.ItemClickEvent): void {
    const clickedItem = event.itemData;
    if (!clickedItem) return;
    if (!this.menu?.instance) return;

    // 1. Leaf node? Emit and skip collapse/expand
    if (clickedItem?.path) {
      this.selectedItem = clickedItem.path;
      this.selectedItemChanged.emit(event);
      return;
    }
  }

  setSelectedItem(): void {
    if (!this.menu?.instance) return;

    if (this._selectedItem) {
      const selectedItem = this.navigation.find(
        (item) => {
          const itemPath = String(item.path || '')
            .replace(/^\/+/, '')
            .toLowerCase();
          const selectedPath = this._selectedItem
            .split('?')[0]
            .replace(/^\/+/, '')
            .toLowerCase();

          return (
            itemPath.length > 0 &&
            (itemPath === selectedPath ||
              selectedPath.endsWith(`/${itemPath}`))
          );
        },
      );
      if (!selectedItem) return;

      this.menu.instance.selectItem(selectedItem.id);
      this.selectedItemKeys = [selectedItem.id];
      this.expandParentNodes(selectedItem.id);
    } else {
      this.menu.instance.unselectAll();
      this.selectedItemKeys = [];
    }
  }

  // Expands parent nodes of the selected item so it's visible
  expandParentNodes(selectedId: string): void {
    const flatItems = this.navigation;
    const itemMap: { [key: string]: any } = {};

    flatItems.forEach((item) => (itemMap[item.id] = item));

    let parentId = itemMap[selectedId]?.GroupID;
    while (parentId && parentId !== '0') {
      const parentItem = itemMap[parentId];
      if (parentItem) {
        this.menu.instance.expandItem(parentItem.id);
        parentId = parentItem.GroupID;
      } else {
        break;
      }
    }
  }

  // Transforms flat array into hierarchical structure for tree-view
  private transformMenuData(menuItems: any[]): any[] {
    const lookup: { [key: string]: any } = {};
    const rootMenus: any[] = [];

    menuItems.forEach((item) => {
      lookup[item.id] = { ...item, items: [] };

      if (item.GroupID === '0') {
        rootMenus.push(lookup[item.id]);
      } else {
        if (lookup[item.GroupID]) {
          lookup[item.GroupID].items.push(lookup[item.id]);
        }
      }
    });

    return rootMenus;
  }
}
