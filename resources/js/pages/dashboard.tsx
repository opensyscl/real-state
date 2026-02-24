import { Head } from "@inertiajs/react";

import { Header } from "#/components/page-header.tsx";
import * as Avatar from "#/components/ui/avatar.tsx";
import * as Divider from "#/components/ui/divider.tsx";
import { useTranslation } from "#/hooks/use-translation.ts";
import { AppLayout } from "#/layouts/app-layout.tsx";
import { type PageProps } from "#/types/globals.js";

export default function Dashboard(props: PageProps) {
    const { t } = useTranslation();

    return (
        <>
            <Header
                description="Panel principal del ERP Inmobiliaria"
                icon={
                    <Avatar.Root $color="blue" $size="48">
                        {props.auth?.user?.profilePhotoUrl ? (
                            <Avatar.Image alt="" src={props.auth?.user?.profilePhotoUrl ?? undefined} />
                        ) : (
                            props.auth?.user?.name?.slice(0, 2)
                        )}
                    </Avatar.Root>
                }
                title={props.auth?.user?.name}
            />

            <div className="px-4 lg:px-8">
                <Divider.Root />
            </div>

            <div className="flex flex-1 flex-col gap-6 px-4 py-6 lg:px-8">
                <div className="flex min-h-[400px] items-center justify-center rounded-xl border border-dashed border-(--stroke-soft-200) bg-(--bg-weak-50)">
                    <div className="text-center">
                        <p className="text-2xl font-semibold text-(--text-strong-950)">
                            🏠 ERP Inmobiliaria
                        </p>
                        <p className="mt-2 text-sm text-(--text-sub-600)">
                            Proyecto base listo. Los módulos se irán agregando aquí.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = (page: React.ReactNode & { props: PageProps }) => (
    <AppLayout {...page.props}>
        <Head title="Dashboard" />
        {page}
    </AppLayout>
);
