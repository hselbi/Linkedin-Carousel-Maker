import type { State } from "../../lib/types";
import { ReactPDFCardRenderer } from "../Renderer/ReactPDFCardRenderer";
import { Document } from "@react-pdf/renderer";

const Output = (form: State) => (
  <Document>
    {form.slides.map((slide) => (
      <ReactPDFCardRenderer slide={slide} theme={form.theme} user={form.user} />
    ))}
  </Document>
);

export default Output;
