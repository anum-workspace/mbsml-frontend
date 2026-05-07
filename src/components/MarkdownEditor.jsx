import { useState } from 'react';
import MarkdownRenderer from './MarkdownRenderer';
import Button from './Button';
import ImageUpload from './ImageUpload';

const MarkdownEditor = ({ initialContent = '', onChange }) => {
  const [content, setContent] = useState(initialContent);
  const [preview, setPreview] = useState(false);

  const handleChange = (e) => {
    const newContent = e.target.value;
    setContent(newContent);
    if (onChange) onChange(newContent);
  };

  const insertImage = (url) => {
    const textarea = document.querySelector('textarea');
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const markdown = `\n![image](${url})\n`;
    const newContent = content.substring(0, start) + markdown + content.substring(end);
    setContent(newContent);
    if (onChange) onChange(newContent);
  };

  return (
    <div className='border rounded-lg overflow-hidden'>
      <div className='flex gap-2 border-b p-2 bg-gray-50 dark:bg-gray-800'>
        <Button variant={!preview ? 'primary' : 'secondary'} onClick={() => setPreview(false)}>
          Write
        </Button>
        <Button variant={preview ? 'primary' : 'secondary'} onClick={() => setPreview(true)}>
          Preview
        </Button>
        <ImageUpload onUpload={insertImage} folder='posts' buttonText='Add Image' />
      </div>
      {preview ? (
        <div className='p-4 min-h-100 prose dark:prose-invert max-w-none'>
          <MarkdownRenderer content={content} />
        </div>
      ) : (
        <textarea
          value={content}
          onChange={handleChange}
          className='w-full h-100 p-4 font-mono text-sm border-0 focus:ring-0 dark:bg-gray-900 dark:text-white resize-y'
        />
      )}
    </div>
  );
};

export default MarkdownEditor;
