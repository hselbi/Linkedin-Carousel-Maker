import {
  IconDownload,
  IconEdit,
  IconPalette,
  IconSettings,
} from "@tabler/icons-react";
import { Card, message, Tabs } from "antd";
import { useState } from "react";
import { useFormState } from "../../hooks/stateContext";
import Renderer from "../Renderer/Renderer";
import { download } from "./download";
import { ContentForm, SettingsForm, ThemeForm } from "./Forms";

const tabs = [
  {
    uid: "edit",
    Label: () => (
      <>
        <IconEdit />
      </>
    ),
    Component: () => <ContentForm />,
  },
  {
    uid: "setting",
    Label: () => (
      <>
        <IconSettings />
      </>
    ),
    Component: () => <SettingsForm />,
  },
  {
    uid: "theme",
    Label: () => (
      <>
        <IconPalette />
      </>
    ),
    Component: () => <ThemeForm />,
  },
  {
    uid: "download",
    Label: () => (
      <>
        <IconDownload />
      </>
    ),
    Component: () => <></>,
  },
];

function Editor() {
  const [form] = useFormState()!;
  const [activeKey, setActiveKey] = useState(tabs[0].uid);
  const [api, contextHolder] = message.useMessage();

  const handleTabClick = async (key: string) => {
    if (key !== "download") {
      return setActiveKey(key);
    }

    await download(api, form);
  };

  return (
    <section className="editor">
      {contextHolder}
      <Card className="canvas">
        <Renderer />
      </Card>
      <div className="form-container">
        <Tabs
          activeKey={activeKey}
          type="card"
          className="editor-tabs"
          onTabClick={handleTabClick}
          items={tabs.map(({ Label, Component, uid }) => ({
            label: <Label />,
            key: uid,
            children: <Component />,
          }))}
        />
      </div>
    </section>
  );
}

export default Editor;
