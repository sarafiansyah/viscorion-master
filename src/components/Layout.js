import { useEffect, useState } from "react";
import { Layout, Menu } from "antd";
import { HomeOutlined, SettingOutlined, MenuOutlined } from "@ant-design/icons";
import Image from "next/image";

const { Header, Sider, Content, Footer } = Layout;

export default function AppLayout({ children }) {
  const [showHeader, setShowHeader] = useState(false);
  const [collapsed, setCollapsed] = useState(true);

  useEffect(() => {
    setCollapsed(true);
    const target = document.getElementById("oil-record");
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setShowHeader(entry.isIntersecting);
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(target);
    return () => target && observer.unobserve(target);
  }, []);

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <Sider
        breakpoint="lg"
        collapsedWidth="0"
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        style={{
          position: "fixed",
          left: 0,
          top: showHeader ? 64 : 0,
          height: "100vh",
          zIndex: 999,
          background: "#fff", // light background for the Sider
        }}
      >
        <Menu
          theme="light"
          mode="inline"
          defaultSelectedKeys={["1"]}
          items={[
            { key: "1", icon: <HomeOutlined />, label: "Home" },
            { key: "2", icon: <SettingOutlined />, label: "Settings" },
          ]}
        />
      </Sider>

      {/* Main Layout */}
      <Layout>
        {/* Header */}
        <Header
          style={{
            background: "#fff",
            padding: "0 20px",
            display: "flex",
            justifyContent: "center", // logo left, icon right
            alignItems: "center",
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            width: "100%",
            zIndex: 1000,
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            transition: "all 0.4s ease",
            opacity: showHeader ? 1 : 0,
            transform: showHeader ? "translateY(0)" : "translateY(-100%)",
            pointerEvents: showHeader ? "auto" : "none",
            borderBottomLeftRadius: 16, // bottom-left radius
            borderBottomRightRadius: 16, // bottom-right radius
            overflow: "hidden", // ensures child content doesn't overflow rounded corners
          }}
        >
          {/* Left: Logo */}
          <Image
            src="/images/logo/viscorion-logo01.svg"
            alt="My Dashboard Logo"
            width={160}
            height={50}
            priority
          />

          {/* Right: Toggle Button
          <MenuOutlined
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: 22,
              cursor: "pointer",
              color: "#333",
            }}
          /> */}
        </Header>

        {/* Content */}
        <Content style={{ background: "#fff" }}>{children}</Content>

        {/* Footer */}
        <Footer style={{ textAlign: "center", fontSize: 11 }}>
          © {new Date().getFullYear()} Rafiansyah Viscorion. All Rights Reserved
        </Footer>
      </Layout>
    </Layout>
  );
}
