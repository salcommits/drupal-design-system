import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'

const CKeditor = dynamic(() => import('./editor'), {
  ssr: false,
})

export const RichTextField = {
  type: 'custom' as const,
  render: ({ onChange, value }) => {
    const [editorLoaded, setEditorLoaded] = useState<boolean>(false)
    const [data, setData] = useState<string>(value)

    useEffect(() => {
      setEditorLoaded(true)
    }, [])

    useEffect(() => {
      onChange(data)
    }, [data])

    return (
      <div>
        <CKeditor
          name="description"
          onChange={(data: string) => {
            setData(data)
          }}
          editorLoaded={editorLoaded}
          value={data}
        />
      </div>
    )
  },
}

export default RichTextField
