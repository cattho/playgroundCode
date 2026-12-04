import PropTypes from "prop-types";
import EditorPanel from "../editorSection/EditorPanel";

const CssSection = ({ cssCode, setCssCode }) => {
  return (
    <EditorPanel
      title="CSS"
      language="css"
      accent="#3b82f6"
      area="css"
      value={cssCode}
      onChange={setCssCode}
    />
  );
};

CssSection.propTypes = {
  cssCode: PropTypes.string.isRequired,
  setCssCode: PropTypes.func.isRequired,
};

export default CssSection;
