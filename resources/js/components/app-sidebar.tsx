import { Link, usePage } from '@inertiajs/react';
import {
    Boxes,
    CircleDollarSign,
    ClipboardList,
    Headphones,
    FileText,
    LayoutGrid,
    ShoppingBag,
    Users,
    Wrench,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import { index as repairsIndex } from '@/routes/repairs';
import { index as cashIndex } from '@/routes/cash';
import { index as customersIndex } from '@/routes/customers';
import { index as movementsIndex } from '@/routes/movements';
import { index as productsIndex } from '@/routes/products';
import { index as salesIndex } from '@/routes/sales';
import { index as serviceRequestsIndex } from '@/routes/service-requests';
import { index as reportsIndex } from '@/routes/reports';
import { index as usersIndex } from '@/routes/users';
import type { NavItem } from '@/types';

const attendantItems: NavItem[] = [
    { title: 'Assistências', href: repairsIndex(), icon: Wrench },
];

const storeItems: NavItem[] = [
    { title: 'Dashboard', href: dashboard(), icon: LayoutGrid },
    { title: 'Vendas', href: salesIndex(), icon: ShoppingBag },
    { title: 'Assistências', href: repairsIndex(), icon: Wrench },
    { title: 'Clientes', href: customersIndex(), icon: Users },
    { title: 'Produtos', href: productsIndex(), icon: Boxes },
    { title: 'Movimentações', href: movementsIndex(), icon: ClipboardList },
    { title: 'Fluxo de caixa', href: cashIndex(), icon: CircleDollarSign },
    { title: 'Solicitações', href: serviceRequestsIndex(), icon: Headphones },
    { title: 'Relatórios', href: reportsIndex(), icon: FileText },
];

const ownerItems: NavItem[] = [
    ...storeItems,
    { title: 'Usuários', href: usersIndex(), icon: Users },
];

export function AppSidebar() {
    const { auth } = usePage().props;
    const hasStoreAccess =
        auth.user?.role === 'proprietario' || auth.user?.role === 'gerente';

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link
                                href={
                                    hasStoreAccess
                                        ? dashboard()
                                        : repairsIndex()
                                }
                                prefetch
                            >
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain
                    items={
                        auth.user?.role === 'proprietario'
                            ? ownerItems
                            : hasStoreAccess
                              ? storeItems
                              : attendantItems
                    }
                />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={[]} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
