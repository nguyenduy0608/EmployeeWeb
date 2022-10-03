import IconAntd from '@/components/IconAntd';

export const items: any = [
    {
        label: 'Trang chủ',
        type: 'group',
        key: '/',
        children: [
            {
                label: 'Thành phần',
                key: 'dashboard',
                icon: <IconAntd icon="DashboardOutlined" />,
                children: [
                    {
                        label: 'Widget',
                        key: 'widget',
                        icon: <IconAntd icon="HomeOutlined" />,
                    },
                    {
                        label: 'CRM',
                        key: 'main/dashboard/crm',
                        icon: <IconAntd icon="HomeOutlined" />,
                    },
                    {
                        label: 'Listing',
                        key: 'main/dashboard/listing',
                        icon: <IconAntd icon="HomeOutlined" />,
                    },
                ],
            },
            {
                label: 'Component example',
                key: 'storybook',
                icon: <IconAntd icon="HomeOutlined" />,
            },
            {
                label: 'Ghi chú',
                key: 'main/notes',
                icon: <IconAntd icon="HomeOutlined" />,
            },
            {
                label: 'Mạng xã hội',
                key: 'main/personal',
                icon: <IconAntd icon="HomeOutlined" />,
            },
        ],
    },
];
