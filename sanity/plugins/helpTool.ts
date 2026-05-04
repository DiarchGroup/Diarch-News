import { definePlugin } from 'sanity'
import { HelpCircleIcon } from '@sanity/icons'
import { HelpPage } from '../components/HelpPage'

export const helpTool = definePlugin({
  name: 'help-tool',
  tools: [
    {
      name: 'help',
      title: 'Help & Guide',
      icon: HelpCircleIcon,
      component: HelpPage,
    },
  ],
})
