import { ThemeUIStyleObject } from 'theme-ui'

const navigationItemsBase = {
  display: 'inline-flex',
  textDecoration: 'none',
  py: 'small2',
  px: 'xsmall1',
}

const notColoredNavigationItems: Record<string, ThemeUIStyleObject> = {
  l: {
    fontWeight: 'semibold',
    fontSize: {
      min: '14px',
      max: '18px',
    },
    lineHeight: {
      min: '24px',
      max: '14px',
    },
    ...navigationItemsBase,
  },
  m: {
    fontWeight: 'medium',
    fontSize: {
      min: '12px',
      max: '16px',
    },
    lineHeight: {
      min: '24px',
      max: '12px',
    },
    ...navigationItemsBase,
  },
  s: {
    fontWeight: 'medium',
    fontSize: {
      min: '10px',
      max: '16px',
    },
    lineHeight: {
      min: '20px',
      max: '10px',
    },
    ...navigationItemsBase,
  },
}

const darkColor = {
  color: 'base.5',
  '&:hover': {
    color: 'base.3',
  },
  '&:focus': {
    color: 'base.3',
    border: '2px solid',
    borderColor: 'base.5',
    outline: 'none',
    margin: '-2px',
  },
  '&.active': {
    borderBottom: '2px solid',
    borderColor: 'base.5',
    outline: 'none',
    marginBottom: '-2px',
  },
}

const lightColor = {
  color: 'base.1',
  '&:hover': {
    color: 'base.2',
  },
  '&:focus': {
    color: 'base.1',
    border: '2px solid',
    borderColor: 'base.1',
    outline: 'none',
    margin: '-2px',
  },
  '&.active': {
    borderBottom: '2px solid',
    borderColor: 'base.1',
    outline: 'none',
    marginBottom: '-2px',
  },
}

export const navigationItems: Record<
  string,
  Record<string, ThemeUIStyleObject>
> = {}

for (const group in notColoredNavigationItems) {
  navigationItems[group] = {}

  navigationItems[group] = {}
  navigationItems[group]['light'] = {
    ...notColoredNavigationItems[group],
    ...lightColor,
  }
  navigationItems[group]['dark'] = {
    ...notColoredNavigationItems[group],
    ...darkColor,
  }
}
