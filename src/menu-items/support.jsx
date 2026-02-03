// assets
import { ChromeOutlined, QuestionOutlined } from '@ant-design/icons';

// icons
const icons = {
  ChromeOutlined,
  QuestionOutlined
};

// ==============================|| MENU ITEMS - SAMPLE PAGE & DOCUMENTATION ||============================== //

const support = {
  id: 'support',
  title: 'Support',
  type: 'group',
  children: [
    {
      id: 'sample-page',
      title: 'Sample Page',
      type: 'item',
      url: '/sample-page',
      icon: icons.ChromeOutlined
    },
    {
      id: 'modals',
      title: 'Modals',
      type: 'item',
      url: '/modals',
      icon: icons.ChromeOutlined
    },
    {
      id: 'register-property',
      title: 'Register Property',
      type: 'item',
      url: '/register-property',
      icon: icons.ChromeOutlined
    },
    {
      id: 'properties',
      title: 'Properties',
      type: 'item',
      url: '/properties',
      icon: icons.ChromeOutlined
    },
    {
      id: 'plans',
      title: 'Plans',
      type: 'item',
      url: '/plans',
      icon: icons.ChromeOutlined
    },
    {
      id: 'documentation',
      title: 'Documentation',
      type: 'item',
      url: 'https://codedthemes.gitbook.io/mantis/',
      icon: icons.QuestionOutlined,
      external: true,
      target: true
    }
  ]
};

export default support;
