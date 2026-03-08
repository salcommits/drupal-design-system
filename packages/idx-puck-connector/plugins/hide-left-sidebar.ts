import { useEffect } from 'react'

export const hideLeftSidebar = {
  renderRootFields: ({ dispatch, children }) => {
    useEffect(() => {
      dispatch({
        type: 'setUi',
        ui: { leftSideBarVisible: false },
      })
    }, [])
    return children
  },
}
