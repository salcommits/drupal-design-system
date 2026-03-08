import { useEffect, useRef } from 'react'
import { Spinner } from 'theme-ui'
import { CKEditor } from '@ckeditor/ckeditor5-react'
import Editor from '@ckeditor/ckeditor5-build-classic'

interface CKeditorProps {
  onChange: (data: string) => void
  editorLoaded: boolean
  name: string
  value: string
}

export const CKeditor = ({ onChange, editorLoaded, value }: CKeditorProps) => {
  const editorRef = useRef<{
    CKEditor: typeof CKEditor
    Editor: typeof Editor
  }>()
  useEffect(() => {
    editorRef.current = {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      CKEditor: require('@ckeditor/ckeditor5-react').CKEditor,
      Editor: require('@ckeditor/ckeditor5-build-classic'),
    }
  }, [])

  return (
    <>
      {editorLoaded ? (
        <CKEditor
          editor={Editor}
          data={value}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          onChange={(event: any, editor: any) => {
            const data = editor.getData()
            onChange(data)
          }}
          config={{
            toolbar: ['bold', 'italic'],
          }}
        />
      ) : (
        <Spinner />
      )}
    </>
  )
}

export default CKeditor
