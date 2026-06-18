import { type LucideIcon } from 'lucide-react';
import { Card } from '@ds/components/card';
import { IconBox } from '@ds/components/icon-box';

type DashboardCardProps = {
    data: number;
    name: string;
    icon: LucideIcon;
    iconColor: string;
    iconBg: string;
};

export function DashboardCard({ data, name, icon, iconColor, iconBg }: DashboardCardProps) {
    return (
        <Card>
            <div className="flex items-center gap-4">
                <IconBox icon={icon} bg={iconBg} color={iconColor} size="lg" className="shrink-0" />
                <div className="flex flex-col gap-1">
                    <h3 className="text-sm font-medium text-slate-500">{name}</h3>
                    <p className="text-2xl font-bold text-slate-900">{data}</p>
                </div>
            </div>
        </Card>
    );
}