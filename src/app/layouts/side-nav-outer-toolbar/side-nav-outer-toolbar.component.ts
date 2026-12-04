import {
  Component,
  OnInit,
  OnDestroy,
  NgModule,
  Input,
  ViewChild,
} from '@angular/core';
import { DxDrawerModule, DxDrawerTypes } from 'devextreme-angular/ui/drawer';
import { DxScrollViewComponent } from 'devextreme-angular/ui/scroll-view';
import { CommonModule } from '@angular/common';

import { Router, RouterModule, NavigationEnd, Event } from '@angular/router';
import { ScreenService, AppInfoService, ActivityService } from '../../shared';
import { LibraryModule } from '../../components/library/library.module';
import {
  DxButtonModule,
  DxSortableModule,
  DxTabPanelModule,
  DxListModule,
  DxTemplateModule,
} from 'devextreme-angular';
import { Subscription } from 'rxjs';
import { DxSortableTypes } from 'devextreme-angular/ui/sortable';
import { InactivityService } from 'src/app/shared/inactivity.service';
import { CustomReuseStrategy } from 'src/app/custom-reuse-strategy';
import { ReuseStrategyService } from 'src/app/reuse-strategy.service';

@Component({
  selector: 'app-side-nav-outer-toolbar',
  templateUrl: './side-nav-outer-toolbar.component.html',
  styleUrls: ['./side-nav-outer-toolbar.component.scss'],
  providers: [CustomReuseStrategy],
})
export class SideNavOuterToolbarComponent implements OnInit, OnDestroy {
  @ViewChild(DxScrollViewComponent, { static: true })
  scrollView!: DxScrollViewComponent;

  @Input() title!: string;

  selectedRoute = '';
  menuOpened!: boolean;
  temporaryMenuOpened = false;
  menuMode: DxDrawerTypes.OpenedStateMode = 'shrink';
  menuRevealMode: DxDrawerTypes.RevealMode = 'expand';
  minMenuSize = 0;
  shaderEnabled = false;
  routerSubscription: Subscription;
  screenSubscription!: Subscription;
  tabs: any[] = [];
  selectedIndex = 0;

  constructor(
    private screen: ScreenService,
    private router: Router,
    public appInfo: AppInfoService,
    private inactiveservice: InactivityService,
    private activityService: ActivityService,
    private customReuseStrategy: CustomReuseStrategy,
    private reuseStrategyService: ReuseStrategyService,
  ) {
    this.routerSubscription = this.router.events.subscribe((event: Event) => {
      if (event instanceof NavigationEnd) {
        const urlPath = event.urlAfterRedirects
          .split('?')[0]
          .replace(/^\/+/, '');
        const tabExists = this.tabs.some((tab) =>
          this.routeMatchesTab(tab.path, urlPath),
        );
        if (tabExists) {
          this.selectedRoute = event.urlAfterRedirects.split('?')[0];
        } else {
          this.selectedRoute = '';
        }
      }
    });
    inactiveservice.startTheInactiveService();
  }

  private routeMatchesTab(tabPath: string, routePath: string): boolean {
    const normalizedTabPath = String(tabPath)
      .split('?')[0]
      .replace(/^\/+/, '')
      .toLowerCase();
    const normalizedRoutePath = String(routePath)
      .split('?')[0]
      .replace(/^\/+/, '')
      .toLowerCase();

    return (
      normalizedRoutePath === normalizedTabPath ||
      normalizedRoutePath.endsWith(`/${normalizedTabPath}`)
    );
  }

  ngOnInit() {
    let path = 'home/Home';
    let title = '';
    this.tabs.push({
      title: title,
      path: path,
      visible: title && title.trim() !== '' ? true : false,
    });
    this.selectedIndex = this.tabs.findIndex((tab) => tab.path === path);

    // Do not overwrite the route selected by the router during startup.
    // Only use Home when this layout was opened without a child route.
    const currentUrl = this.router.url.split('?')[0].replace(/^\/+/, '');
    if (!currentUrl) {
      this.router.navigate([path], { replaceUrl: true });
    }

    this.menuOpened = this.screen.sizes['screen-large'];
    this.screenSubscription = this.screen.changed.subscribe(() =>
      this.updateDrawer(),
    );
    this.updateDrawer();
  }

  handleUnload = () => {
    localStorage.clear();
    sessionStorage.clear();
  };

  ngOnDestroy(): void {
    this.routerSubscription.unsubscribe();
    this.screenSubscription.unsubscribe();
    // localStorage.clear();
    // sessionStorage.clear();
    window.removeEventListener('beforeunload', this.handleUnload);
  }

  updateDrawer() {
    const isXSmall = this.screen.sizes['screen-x-small'];
    const isLarge = this.screen.sizes['screen-large'];

    this.menuMode = isLarge ? 'shrink' : 'overlap';
    this.menuRevealMode = isXSmall ? 'slide' : 'expand';
    this.minMenuSize = isXSmall ? 0 : 48;
    this.shaderEnabled = !isLarge;
  }

  get hideMenuAfterNavigation() {
    return this.menuMode === 'overlap' || this.temporaryMenuOpened;
  }

  get showMenuAfterClick() {
    return !this.menuOpened;
  }

  //===================================================================
  navigationChanged(event: any) {
    const itemPath = event.itemData?.path;
    const path = itemPath === 'Home' ? 'home/Home' : itemPath;
    const pointerEvent = event.event;

    if (path) {
      this.activityService.set_pageLoading_And_Closing_Log(0, path).subscribe();

      const tabExists = this.tabs.some((tab) => tab.path === path);
      if (!tabExists) {
        this.tabs.push({
          title: event.itemData.text,
          path: path,
          visible:
            event.itemData.text && event.itemData.text.trim() !== ''
              ? true
              : false,
        });
      }
      this.selectedIndex = this.tabs.findIndex((tab) => tab.path === path);
      this.selectedRoute = path;
      this.router.navigate([path]);

      // update reuse allowed tabs
      this.reuseStrategyService.updateReuseWhitelist(this.tabs);

      if (this.menuOpened) pointerEvent?.preventDefault();
      if (this.hideMenuAfterNavigation) {
        this.menuOpened = false;
        pointerEvent?.stopPropagation();
      }
    } else {
      pointerEvent?.preventDefault();
    }
  }

  navigationClick() {
    // this.menuOpened = !this.menuOpened;
    if (this.showMenuAfterClick) {
      this.temporaryMenuOpened = true;
      this.menuOpened = true;
    }
  }

  TabItemClick(tab: any) {
    const path = tab.path;
    this.selectedRoute = tab.path;
    this.selectedIndex = this.tabs.findIndex((tab) => tab.path === path);
    this.router.navigate([path]);
  }

  disableButton() {
    return false;
  }

  onTabDragStart(e: DxSortableTypes.DragStartEvent) {
    e.itemData = e.fromData[e.fromIndex];
  }

  showCloseButton(tab: any) {
    if (!tab || !tab.title || tab.title.trim() === '') {
      return false;
    }
    return true;
  }

  closeButtonHandler(tab: any) {
    if (tab.path === 'Home' || tab.path === 'home/Home') {
      return; // Don't allow deleting the home page
    }

    if (this.tabs.length > 1) {
      const index = this.tabs.indexOf(tab);
      if (index > -1) {
        const isCurrentRoute = this.routeMatchesTab(tab.path, this.router.url);
        this.tabs.splice(index, 1);
        // Remove from reuse cache
        this.customReuseStrategy.removeStoredComponent(tab.path);
        this.activityService
          .set_pageLoading_And_Closing_Log(10, tab.path)
          .subscribe();
        // Only update selected tab and navigation if current tab was closed
        if (isCurrentRoute) {
          // Always set selected index to the last tab
          this.selectedIndex = this.tabs.length - 1;

          if (this.selectedIndex >= 0) {
            const selectedTab = this.tabs[this.selectedIndex];
            this.selectedRoute = selectedTab.path;
            this.router.navigate([selectedTab.path]);
          } else {
            this.selectedRoute = 'home/Home';
            this.router.navigate(['home/Home']);
          }
        }
      }
    }

    // update reuse allowed tabs
    this.reuseStrategyService.updateReuseWhitelist(this.tabs);
  }
}

@NgModule({
  imports: [
    RouterModule,
    LibraryModule,
    DxDrawerModule,
    CommonModule,
    DxButtonModule,
    DxSortableModule,
    DxTabPanelModule,
    DxListModule,
    DxTemplateModule,
  ],
  exports: [SideNavOuterToolbarComponent],
  declarations: [SideNavOuterToolbarComponent],
})
export class SideNavOuterToolbarModule {}
