import { useFormState } from "../../hooks/stateContext";
import CardRenderer from "./CardRenderer";
//import { Document, PDFViewer } from "@react-pdf/renderer";
//import { ReactPDFCardRenderer } from "./ReactPDFCardRenderer";

function Renderer() {
  const [state] = useFormState()!;
  const { selectedIdx, slides, user, theme } = state;
  return (
    <div>
      <CardRenderer slide={slides[selectedIdx]} user={user} theme={theme} />
      {/*<PDFViewer>
        <Document>
          <ReactPDFCardRenderer
            slide={slides[selectedIdx]}
            user={user}
            theme={theme}
          />
        </Document>
      </PDFViewer>*/}
    </div>
  );
}

export default Renderer;
