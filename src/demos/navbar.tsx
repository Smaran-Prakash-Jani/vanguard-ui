import { Button } from '@/components/ui/button';
import { Navbar, NavbarActions, NavbarLink, NavbarLinks } from '@/components/ui/navbar';

export default function NavbarDemo() {
  return (
    <Navbar className="static w-full px-0 sm:px-0">
      <a href="#" className="flex items-center gap-2 rounded-control font-semibold text-ink focus-ring">
        <span aria-hidden className="size-5 rounded-[0.375rem] bg-gel/90 shadow-[inset_0_1px_0_rgb(255_255_255/0.5)]" />
        Nightjar
      </a>
      <NavbarLinks>
        <NavbarLink href="#" active>
          Product
        </NavbarLink>
        <NavbarLink href="#">Pricing</NavbarLink>
        <NavbarLink href="#">Docs</NavbarLink>
        <NavbarLink href="#">Changelog</NavbarLink>
      </NavbarLinks>
      <NavbarActions>
        <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
          Sign in
        </Button>
        <Button variant="primary" size="sm">
          Start free
        </Button>
      </NavbarActions>
    </Navbar>
  );
}
