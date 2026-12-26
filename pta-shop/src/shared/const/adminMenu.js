import { MailOutlined } from "@ant-design/icons";

export const ADMIN_MENU = [
 {
    key: '/',
    icon: <MailOutlined />,
    label: 'Dashboard',
    children: [
      { key: '/admin', label: 'Option 1' },
      { key: '/admin/1', label: 'Option 2' },
      { key: '/admin/2', label: 'Option 3' },
      { key: '/admin/3', label: 'Option 4' },
    ],
  },

  {
    key: '/doanh thu',
    icon: <MailOutlined />,
    label: 'Doanh thu',
    children: [
      { key: '/admin/doanhthu', label: 'Option 1' },
      
    ],
  },
];
