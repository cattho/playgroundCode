import PropTypes from "prop-types";
import EditorPanel from "../editorSection/EditorPanel";

const HtmlSection = ({ htmlCode, setHtmlCode }) => {
  return (
    <EditorPanel
      title="HTML"
      language="html"
      accent="#e34c26"
      area="html"
      value={htmlCode}
      onChange={setHtmlCode}
    />
  );
};

HtmlSection.propTypes = {
  htmlCode: PropTypes.string.isRequired,
  setHtmlCode: PropTypes.func.isRequired,
};

export default HtmlSection;
