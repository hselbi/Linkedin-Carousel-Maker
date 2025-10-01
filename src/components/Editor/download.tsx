import { pdf } from "@react-pdf/renderer";
import type { MessageInstance } from "antd/es/message/interface";
import downloadAPI from "downloadjs";
import type { State } from "../../lib/types";
import Output from "./outer";

export const download = async (api: MessageInstance, form: State) => {
  api.open({
    type: "loading",
    content: "PDF Generation has started.",
  });
  const blob = await pdf(Output(form)).toBlob();
  downloadAPI(blob, form.slides[0].title + ".pdf", "application/pdf");
  api.destroy();
};
