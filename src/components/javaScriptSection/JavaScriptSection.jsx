import PropTypes from "prop-types";
import EditorPanel from "../editorSection/EditorPanel";

const JavaScriptSection = ({ jsCode, setJsCode }) => {
  return (
    <EditorPanel
      title="JavaScript"
      language="javascript"
      accent="#f7df1e"
      area="js"
      value={jsCode}
      onChange={setJsCode}
    />
  );
};

JavaScriptSection.propTypes = {
  jsCode: PropTypes.string.isRequired,
  setJsCode: PropTypes.func.isRequired,
};

export default JavaScriptSection;
