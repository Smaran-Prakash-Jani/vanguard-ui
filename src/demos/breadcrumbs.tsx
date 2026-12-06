import { BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, Breadcrumbs, BreadcrumbSeparator } from '@/components/ui/breadcrumbs';

export default function BreadcrumbsDemo() {
  return (
    <Breadcrumbs className="glass rounded-panel px-5 py-3">
      <BreadcrumbItem>
        <BreadcrumbLink href="#">Monitors</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbLink href="#">Checkout API</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage>Incident #142</BreadcrumbPage>
      </BreadcrumbItem>
    </Breadcrumbs>
  );
}
