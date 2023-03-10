import React, { useEffect, useRef, useState } from 'react';
import { Editor } from '@tinymce/tinymce-react';

type Props = {
    setValueEditor: Function;
    data: string;
};

export default function Editors(props: Props) {
    const { setValueEditor, data } = props;

    const [value, setValue] = useState<string>('');

    useEffect(() => {
        setValue(data || value);
    }, [data]);

    return (
        <>
            <Editor
                apiKey="hjuz02bsvcykwi6ruki9xpuarsd6l8txzaouzknog6xef2w5"
                onEditorChange={(ct) => {
                    setValue(ct || '');
                    setValueEditor(ct);
                }}
                value={value}
                init={{
                    height: screen.height - 250,
                    menubar: false,
                    plugins: [
                        'advlist autolink lists link image charmap print preview anchor',
                        'searchreplace visualblocks code fullscreen',
                        'insertdatetime media table paste code help wordcount',
                    ],
                    toolbar:
                        'undo redo | formatselect | ' +
                        'bold italic backcolor | alignleft aligncenter ' +
                        'alignright alignjustify | bullist numlist outdent indent | ' +
                        'removeformat | help',
                    content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }',
                }}
            />
        </>
    );
}
