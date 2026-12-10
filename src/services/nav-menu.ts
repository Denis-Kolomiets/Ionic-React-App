class NavMenu {
  navigator: HTMLIonNavElement | null = null;

  getNavigator = () => {
    return this.navigator;
  };

  popToRoot = () => {
    if (this.navigator) this.navigator.popToRoot();
  };

  changeNavigator = (nav: HTMLIonNavElement | null) => {
    this.navigator = nav;
  };
}

const NavMenuService = new NavMenu();
export default NavMenuService;
