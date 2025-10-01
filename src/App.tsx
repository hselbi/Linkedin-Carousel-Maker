import { useLocalStorage } from "@uidotdev/usehooks";
import { Form } from "antd";
import { v4 } from "uuid";
import Editor from "./components/Editor";
import { FormStateProvider } from "./hooks/stateContext";
import { THEMES } from "./lib/patterns";
import { BACKGROUNDS, type State } from "./lib/types";
import Preview from "./components/Preview";

export default function App() {
  const [state, setState] = useLocalStorage<State>("licg", {
    selectedIdx: 0,
    user: {
      headshot: "",
      name: "",
      handle: "",
    },
    theme: {
      background: BACKGROUNDS[0],
      colors: THEMES[0],
    },
    slides: [
      {
        uid: v4(),
        title: "GROW YOUR LINKEDIN",
        text: "Create stunning carousels",
      },
    ],
  });

  const [form] = Form.useForm();

  return (
    <FormStateProvider value={[state, setState]}>
      <Form layout="vertical" form={form}>
        <main>
          <Editor />
          <Preview />
        </main>
        <div id="hidden-renderer"></div>
      </Form>
    </FormStateProvider>
  );
}
