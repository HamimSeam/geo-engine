import CodeMirror from '@uiw/react-codemirror';
import { StreamLanguage } from '@codemirror/language';
import { stex } from '@codemirror/legacy-modes/mode/stex';

const extensions = [StreamLanguage.define(stex)];
const basicSetup = {
  lineNumbers: true,
  highlightActiveLine: true,
  highlightActiveLineGutter: true,
};

export default function Editor({ value = '', onChange = undefined }) {
  return (
    <CodeMirror
      height="100%"
      value={value}
      onChange={onChange}
      extensions={extensions}
      basicSetup={basicSetup}
      aria-label="LaTeX editor"
    />
  );
}
